(() => {
  "use strict";
  window.__sclOrganizer = (fr, preset) => {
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
    // Presets only reference detected labels. Never create links from config.
    const defaults = new Map();
    try {
      const {primary = [], groups = {}} = JSON.parse(preset || "{}");
      if (Array.isArray(primary)) for (const label of primary)
        defaults.set(label, {primary:true, group:""});
      for (const [group, labels] of Object.entries(groups)) {
        if (!Array.isArray(labels)) continue;
        for (const label of labels)
          defaults.set(label, {primary:!!defaults.get(label)?.primary, group});
      }
    } catch { console.warn("Custom Links: invalid layout preset"); }
    const order = [...defaults.keys()];
    const panel = node("section", "scl-panel");
    const pins = node("div", "scl-pins");
    const native = new Set(["/", "/scenes", "/images", "/groups", "/scenes/markers", "/galleries",
      "/performers", "/studios", "/tags", "/stats", "/settings", "/login", "/logout", "/search"]);
    const control = "a[href],button,[role=button],[role=link]";
    function inspect(root) {
      if (root === pins || root === panel || root.matches(".scl-primary,.nav-menu-toggle,.navbar-toggler,.dropdown,form,[hidden]") ||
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
      const draft = items.map(({id,label,pin,group,primary}) => ({id,label,pin,group,primary}));
      const list = node("div", "scl-list");
      const head = node("div","scl-head");
      for (const label of [t("Shortcut","Raccourci"),t("Main","Principale"),t("Bar","Barre"),t("Category","Catégorie"),t("Order","Ordre")])
        head.append(node("span","",label));
      const choices = node("datalist", "");
      choices.id = "scl-groups";
      function suggest() {
        choices.replaceChildren(...Array.from(groups(draft).keys(), name => new Option(name, name)));
      }
      function draw() {
        list.replaceChildren(head);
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
          const main = node("input","scl-main-check");
          main.type = "checkbox";
          main.checked = input.disabled = x.primary;
          main.setAttribute("aria-label",t("Main menu · ","Principale · ") + x.label);
          main.onchange = () => x.primary = input.disabled = main.checked;
          const label = node("label", "", x.label);
          label.htmlFor = main.id = "scl-main-" + i;
          row.append(label, main, check, input);
          for (const d of [-1,1]) {
            const move = button(d < 0 ? "↑" : "↓", (d < 0 ? t("Up", "Monter") : t("Down", "Descendre")) + " · " + x.label, () => {
              draft.splice(i + d, 0, ...draft.splice(i, 1));
              draw();
              list.children[i+d+1].querySelector("input").focus();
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
          const next = draft.map(({id, group, pin, primary}) => ({id, group, pin, primary}))
            .concat(saved.filter(old => !draft.some(x => old.id === x.id)));
          try { localStorage.setItem(storage, JSON.stringify(next)); }
          catch { warning.textContent = t("Browser storage unavailable","Stockage du navigateur indisponible"); return; }
          saved = next;
          previous = null;
          refresh();
          dialog.close();
        }, "btn btn-primary"));
      dialog.append(node("h4","",title), node("p","",t(
        "Main places a shortcut beside Scenes and Images. Bar keeps it visible when the menu is closed. Choose either or both. Saved in this browser.",
        "Principale place le raccourci à côté de Scènes et Images. Barre le garde visible quand le menu est fermé. Les deux options sont cumulables et enregistrées dans ce navigateur.")),
        list, choices, warning, footer);
      dialog.onclose = () => dialog.remove();
      dialog.onkeydown = e => e.stopPropagation();
      document.body.append(dialog);
      dialog.showModal();
    }
    let host, tiles = [];
    function refresh() {
      const nav = document.querySelector(".top-nav");
      const collapse = nav?.querySelector(".navbar-collapse");
      const bar = nav?.querySelector(".navbar-buttons");
      const toggle = bar?.querySelector(".nav-menu-toggle");
      const library = collapse?.querySelector(":scope > .navbar-nav:first-child");
      if (!library || !toggle) return;
      if (host !== library || tiles.some(tile => tile.parentNode !== library)) previous = null;
      host = library;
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
        current.primary ??= old.primary;
        current.group ||= old.group;
        saved = saved.filter(s => s !== old);
      }
      items = [];
      const initial = x => defaults.get(x.label) || {group:"",primary:false};
      for (const s of saved) {
        const x = unique.get(s.id);
        if (x) items.push({...x, group:s.group, pin:!!s.pin, primary:s.primary ?? initial(x).primary});
        unique.delete(s.id);
      }
      const rank = x => defaults.has(x.label) ? order.indexOf(x.label) : order.length;
      for (const x of [...unique.values()].sort((a,b) => rank(a)-rank(b)))
        items.push({...x, ...initial(x), pin:false});
      // Older layouts have no explicit primary order. Respect the server preset until first save.
      if (!saved.some(x => typeof x.primary === "boolean")) {
        const main = items.filter(x => x.primary).sort((a,b) => rank(a)-rank(b));
        items = main.concat(items.filter(x => !x.primary));
      }
      tiles.forEach(tile => tile.remove());
      tiles = items.filter(x => x.primary).map(x => {
        const tile = node("div","scl-primary nav-link col-4 col-sm-3 col-md-2 col-lg-auto");
        const action = shortcut(x);
        action.firstElementChild.classList.add("nav-menu-icon");
        tile.append(action);
        return tile;
      });
      library.append(...tiles);
      const count = [...library.children].filter(x => !x.classList.contains("scl-source") && !x.hidden).length;
      library.style.setProperty("--scl-columns", Math.min(9,Math.max(1,count)));
      pins.replaceChildren(...items.filter(x => x.pin).map(shortcut));
      panel.replaceChildren();
      const sections = groups(items.filter(x => !x.primary));
      if (items.length && !sections.size) sections.set(t("Main menu","Catégories principales"),[]);
      for (const [name, members] of sections) {
        const header = node("div","scl-heading");
        header.append(node("strong","",name));
        if (!panel.childElementCount) header.append(button(t("Organize","Organiser"),title,edit,"btn minimal scl-edit"));
        const grid = node("div","scl-grid");
        grid.append(...members.map(shortcut));
        panel.append(header);
        if (members.length) panel.append(grid);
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
