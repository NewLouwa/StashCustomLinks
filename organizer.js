(() => {
  "use strict";
  window.__sclOrganizer = fr => {
    if (window.__sclActive) return;
    window.__sclActive = true;
    const t = (en, french) => fr ? french : en;
    const storage = "stash_custom_links.layout.v1";
    const general = t("Plugins", "Extensions");
    const title = t("Organize shortcuts", "Organiser les raccourcis");
    const node = (tag, cls, text) => {
      const el = document.createElement(tag);
      el.className = cls;
      if (text) el.textContent = text;
      return el;
    };
    function button(text, label, action, cls = "btn minimal") {
      const b = node("button", cls, text);
      b.type = "button";
      b.title = label;
      b.setAttribute("aria-label", label);
      b.onclick = action;
      return b;
    }
    let saved = [], items = [], previous = [];
    try {
      const data = JSON.parse(localStorage.getItem(storage));
      if (Array.isArray(data)) saved = data.filter(x => typeof x?.id === "string" && typeof x.group === "string");
    } catch {}
    const panel = node("section", "scl-panel");
    const pins = node("div", "scl-pins");
    const native = new Set(["/", "/scenes", "/images", "/groups", "/scenes/markers", "/galleries",
      "/performers", "/studios", "/tags", "/stats", "/settings", "/login", "/logout", "/search"]);
    const control = "a[href],button,[role=button],[role=link]";
    function inspect(root) {
      if (root === pins || root === panel || root.matches(".nav-menu-toggle,.navbar-toggler,.dropdown,form,[hidden]") ||
          root.querySelector("input,select,[data-action=new],.donate,.dropdown-menu,.nav-menu-toggle")) return;
      let target = root.matches(control) ? root : root.querySelector(control);
      if (!target || target.matches("[data-action=new],[aria-haspopup]") ||
          [...root.querySelectorAll(control)].some(n => !target.contains(n))) return;
      // Some extensions wrap their button in a non-navigating anchor.
      if (/^javascript:\s*void\s*\(\s*0\s*\)\s*;?$/i.test(target.getAttribute("href") || "")) {
        const inner = target.querySelectorAll("button");
        if (inner.length !== 1) return;
        target = inner[0];
      }
      const href = target.getAttribute("href");
      let id;
      if (href && href !== "#") {
        let u;
        try { u = new URL(href, location.href); } catch { return; }
        if (!/^https?:$/.test(u.protocol) || u.username || u.password) return;
        if (u.origin === location.origin && (native.has(u.pathname) && !u.search && !u.hash ||
            /^(\/settings\/|.*\/new$)/.test(u.pathname))) return;
        if (u.hostname === "opencollective.com" && u.pathname === "/stashapp") return;
        id = u.href;
      }
      const svg = root.querySelector("svg");
      if (!id && ["circle-question","question-circle","right-from-bracket","sign-out-alt","gear","magnifying-glass"].includes(svg?.dataset.icon)) return;
      const label = (target.querySelector("span:not(svg span):not([aria-hidden=true])")?.textContent.trim() ||
        target.getAttribute("aria-label") || target.title || target.textContent.trim() ||
        root.title || root.querySelector("[title]")?.getAttribute("title") || root.getAttribute("aria-label") || "").trim();
      if (!label) return;
      return {id: id || "action:" + (target.id || root.id || label), label, target, root, svg,
        disabled: target.disabled || target.getAttribute("aria-disabled") === "true"};
    }
    function shortcut(item) {
      const b = button("", item.label, () => {
        if (panel.closest(".navbar-collapse")?.classList.contains("show"))
          panel.closest(".top-nav").querySelector(".nav-menu-toggle")?.click();
        item.target.click();
      }, "btn minimal scl-item");
      b.disabled = item.disabled;
      const icon = item.svg?.cloneNode(true) || node("span", "", "↗");
      icon.removeAttribute("id");
      icon.querySelectorAll("[id]").forEach(n => n.removeAttribute("id"));
      icon.setAttribute("aria-hidden", "true");
      b.append(icon, node("span", "scl-name", item.label));
      if (item.target.classList.contains("faceid-ext-nav-link")) {
        b.oncontextmenu = e => {
          e.preventDefault();
          item.target.dispatchEvent(new MouseEvent("contextmenu", {bubbles:true,cancelable:true,button:2}));
        };
      }
      return b;
    }
    function groups(list) {
      const map = new Map();
      for (const x of list) {
        const name = x.group || general;
        if (!map.has(name)) map.set(name, []);
        map.get(name).push(x);
      }
      return map;
    }
    function edit() {
      const dialog = node("dialog", "scl-dialog");
      dialog.setAttribute("aria-label", title);
      const draft = items.map(i => ({id:i.id, label:i.label, pin:i.pin, group:i.group}));
      const list = node("div", "scl-list");
      const choices = node("datalist", "");
      choices.id = "scl-groups";
      function suggest() {
        choices.replaceChildren(...Array.from(groups(draft).keys(), name => new Option(name, name)));
      }
      function draw() {
        list.replaceChildren();
        draft.forEach((x,i) => {
          const row = node("div", "scl-row");
          const check = node("input", "");
          check.type = "checkbox";
          check.checked = x.pin;
          check.setAttribute("aria-label", t("Pin ", "Épingler ") + x.label);
          check.onchange = () => x.pin = check.checked;
          const input = node("input", "form-control");
          input.value = x.group;
          input.placeholder = general;
          input.maxLength = 48;
          input.setAttribute("list", choices.id);
          input.setAttribute("aria-label", t("Category · ", "Catégorie · ") + x.label);
          input.oninput = () => x.group = input.value.trim();
          input.onchange = suggest;
          const label = node("label", "", x.label);
          label.prepend(check);
          row.append(label, input);
          for (const d of [-1,1]) {
            const move = button(d < 0 ? "↑" : "↓", (d < 0 ? t("Up", "Monter") : t("Down", "Descendre")) + " · " + x.label, () => {
              draft.splice(i + d, 0, ...draft.splice(i, 1));
              draw();
              list.children[i+d].querySelector("input").focus();
            });
            move.disabled = !draft[i+d];
            row.append(move);
          }
          list.append(row);
        });
      }
      suggest();
      draw();
      const footer = node("div", "scl-footer");
      const warning = node("small", "");
      footer.append(button(t("Cancel","Annuler"), t("Cancel","Annuler"), () => dialog.close()),
        button(t("Save","Enregistrer"), t("Save","Enregistrer"), () => {
          const next = draft.map(({id, group, pin}) => ({id, group, pin}))
            .concat(saved.filter(old => !draft.some(x => old.id === x.id)));
          try { localStorage.setItem(storage, JSON.stringify(next)); }
          catch { warning.textContent = t("Browser storage unavailable","Stockage du navigateur indisponible"); return; }
          saved = next;
          previous = null;
          refresh();
          dialog.close();
        }, "btn btn-primary"));
      dialog.append(node("h4","",title), node("p","",t(
        "Check shortcuts for the closed bar. Type a category or pick one. The first entry sets each category’s order. Saved in this browser.",
        "Cochez les raccourcis à afficher dans la barre fermée. Saisissez ou choisissez une catégorie. Sa première entrée détermine son ordre. Enregistré dans ce navigateur.")),
        node("div","scl-head",t("Pin and sort  ·  Category","Épingler et trier  ·  Catégorie")), list, choices, warning, footer);
      dialog.onclose = () => dialog.remove();
      dialog.onkeydown = e => e.stopPropagation();
      document.body.append(dialog);
      dialog.showModal();
    }
    function refresh() {
      const nav = document.querySelector(".top-nav");
      const collapse = nav?.querySelector(".navbar-collapse");
      const bar = nav?.querySelector(".navbar-buttons");
      const toggle = bar?.querySelector(".nav-menu-toggle");
      if (!collapse || !toggle) return;
      if (panel.parentNode !== collapse) collapse.append(panel);
      if (pins.parentNode !== bar) bar.append(pins);
      pins.hidden = !toggle.classList.contains("collapsed");
      const roots = [...collapse.querySelectorAll(":scope > .navbar-nav > *"), ...bar.children];
      const found = roots.map(inspect).filter(Boolean);
      nav.classList.toggle("scl-nav", found.length > 0);
      const managed = new Set(found.map(x => x.root));
      for (const root of roots) root.classList.toggle("scl-source", managed.has(root));
      if (previous && previous.length === found.length && found.every((x,i) =>
          ["id","target","label","svg","disabled"].every(k => x[k] === previous[i][k]))) return;
      previous = found;
      const unique = new Map();
      // Stash repeats UtilityItems at two breakpoints. A tile may use a
      // short label while both its title and the utility title match.
      const titles = new Map();
      for (const x of found) {
        const title = x.target.title || x.root.title;
        if (title && !x.root.matches(".nav-utility") && x.id.startsWith("action:")) titles.set(title,x);
      }
      const aliases = new Map();
      for (const x of found) {
        const tile = x.root.matches(".nav-utility") && x.id.startsWith("action:") && titles.get(x.target.title);
        if (tile && tile.id !== x.id) aliases.set(x.id,tile.id);
        else if (!unique.has(x.id)) unique.set(x.id,x);
      }
      for (const [alias,id] of aliases) {
        const old = saved.find(s => s.id === alias);
        const current = saved.find(s => s.id === id);
        if (!old || !current) {
          if (old) old.id = id;
          continue;
        }
        current.pin ||= old.pin;
        current.group ||= old.group;
        saved = saved.filter(s => s !== old);
      }
      items = [];
      for (const s of saved) {
        if (unique.has(s.id)) items.push({...unique.get(s.id), group:s.group, pin:!!s.pin});
        unique.delete(s.id);
      }
      for (const x of unique.values()) items.push({...x, group:"", pin:false});
      pins.replaceChildren(...items.filter(x => x.pin).map(shortcut));
      panel.replaceChildren();
      for (const [name, members] of groups(items)) {
        const header = node("div","scl-heading");
        header.append(node("strong","",name));
        if (!panel.childElementCount) header.append(button(t("Organize","Organiser"),title,edit,"btn minimal scl-edit"));
        const grid = node("div","scl-grid");
        grid.append(...members.map(shortcut));
        panel.append(header,grid);
      }
    }
    let queued = false;
    new MutationObserver(records => {
      if (queued) return;
      if (panel.isConnected && !records.some(r => r.target.closest?.(".top-nav") ||
          r.target.parentElement?.closest(".top-nav"))) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; refresh(); });
    }).observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true,
      attributeFilter:["title","aria-label","class","href","disabled","aria-disabled","hidden"]});
    refresh();
  };
})();
