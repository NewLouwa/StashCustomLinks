const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const source = require("node:fs").readFileSync(__dirname + "/links.js", "utf8");
async function simulate(config, fail = false) {
  let patch, calls = 0, registrations = 0, state = [], query;
  const React = {
    createElement: (type, props, ...children) => ({type,props,children}),
    useState: () => [state, value => { state = value; }],
    useEffect: fn => fn()
  };
  const context = vm.createContext({ URL, console: {warn() {}}, window: {
    PluginApi: { React, patch: { before(name, fn) {
      assert.equal(name, "MainNavBar.MenuItems"); patch = fn; registrations++;
    }}},
    async fetch(url, opts) {
      calls++;
      query = [url,JSON.parse(opts.body).query];
      return {ok: !fail, json: async () => ({data:{configuration:{plugins:{stash_custom_links:config}}}})};
    }
  }});
  vm.runInContext(source,context);
  vm.runInContext(source,context);
  assert.equal(registrations,1);
  const children = patch({children:"existing"})[0].children.children;
  assert.equal(children[0],"existing");
  const render = children[1].type;
  render();
  await new Promise(resolve => setImmediate(resolve));
  const result = render();
  assert.deepEqual(query, ["/graphql","{ configuration { plugins } }"]);
  assert.equal(calls,1);
  return result;
}
test("empty settings", async () => assert.equal((await simulate({})).length,0));
test("network error", async () => assert.equal((await simulate({},true)).length,0));
test("unsafe destinations", async () => assert.equal((await simulate({
  url1:"javascript:alert(1)",url2:"https://user:pass@example.org",url3:"//example.org"
})).length,0));
test("duplicate links and fallback", async () => {
  const a = await simulate({url1:"https://example.org",url2:"https://example.org/",url3:"http://"});
  assert.equal(a.length,1);
  assert.equal(a[0].props.title,"example.org (opens in a new tab)");
});
test("French, three links, safe rendering", async () => {
  const a = await simulate({url1:"http://example.org:9666",name1:"<b>VR</b>",icon1:"vr",
    url2:"https://example.org/b",icon2:"play",url3:"https://example.org/c",language:"fr"});
  assert.equal(a.length,3);
  assert.equal(a[0].props.title,"<b>VR</b> (nouvel onglet)");
  assert.equal(a[0].children[0].children[1],"<b>VR</b>");
  assert.equal(new Set(a.map(x=>x.children[0].children[0].children[0].props.d)).size,3);
  assert.ok(a.every(x=>x.props.target==="_blank" && x.props.rel==="noopener noreferrer"));
});
