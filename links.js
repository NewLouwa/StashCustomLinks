(() => {
  "use strict";
  const api = window.PluginApi;
  const key = "stash_custom_links";
  if (!api || window.__stashCustomLinksLoaded) return;
  const React = api.React;
  const h = React.createElement;
  const icons = {
    vr: "M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5l-4-4-4 4H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM5 11h4m-2-2v4m10-2h.1m2 2h.1",
    link: "M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2",
    play: "M6 3l15 9-15 9Z"
  };
  function parse(settings) {
    const seen = new Set();
    const links = [];
    for (const i of [1, 2, 3]) {
      const raw = String(settings["url" + i] || "").trim();
      if (!/^https?:\/\//i.test(raw)) continue;
      let url;
      try { url = new URL(raw); } catch { continue; }
      if (url.username || url.password || seen.has(url.href)) continue;
      seen.add(url.href);
      const name = String(settings["name" + i] || "").trim() || url.hostname;
      const icon = String(settings["icon" + i] || "").trim().toLowerCase();
      const fr = String(settings.language || "").trim().toLowerCase() === "fr";
      const title = name + (fr ? " (nouvel onglet)" : " (opens in a new tab)");
      links.push({ name, title, href: url.href, path: Object.hasOwn(icons, icon) ? icons[icon] : icons.link });
    }
    return links;
  }
  let request;
  function load() {
    return request ||= window.fetch("/graphql", {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: "{ configuration { plugins } }" })
    }).then(response => {
      if (!response.ok) throw Error();
      return response.json();
    }).then(result => {
      if (result.errors || !result.data?.configuration) throw Error();
      const settings = result.data.configuration.plugins?.[key] || {};
      if (!settings.disableOrganizer) window.__sclOrganizer?.(String(settings.language || "").trim().toLowerCase() === "fr", settings.defaultLayout);
      return parse(settings);
    }).catch(() => {
      console.warn("Stash Custom Links — Settings unavailable / Paramètres indisponibles");
      return [];
    });
  }
  function Links() {
    const [links, setLinks] = React.useState([]);
    React.useEffect(() => {
      let active = true;
      load().then(items => { if (active) setLinks(items); });
      return () => { active = false; };
    }, []);
    return links.map(({ name, title, href, path }) =>
      h("a", { key: href, href, title, "aria-label": title, target: "_blank",
        rel: "noopener noreferrer", className: "nav-link col-4 col-sm-3 col-md-2 col-lg-auto" },
        h("span", { className: "btn minimal p-4 p-xl-2 d-flex d-xl-inline-block flex-column justify-content-between align-items-center" },
          h("svg", { viewBox: "0 0 24 24", width: "1.2em", height: "1em", fill: "none",
            stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round",
            "aria-hidden": true, className: "nav-menu-icon d-block d-xl-inline mr-xl-1" },
            h("path", { d: path })), name)));
  }
  api.patch.before("MainNavBar.MenuItems", props =>
    [{ ...props, children: h(React.Fragment, null, props.children, h(Links, null)) }]);
  window.__stashCustomLinksLoaded = true;
})();
