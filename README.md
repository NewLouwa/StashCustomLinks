# Stash Custom Links

[Français](fr/README.md) · Version 1.2.0

Add up to three shortcuts to the Stash navigation menu. Each opens in a new tab. The plugin runs in the browser and needs no server process, Python or Node.js at runtime.

## Organize the menu

Open the **☰** menu and select **Organize** next to the first category. This feature requires version 1.1.0 or later. If the button is missing, check that **Links only** is off and reload the page.

![Expanded menu with the Organize button next to Players and two categories](images/menu.png)

1. **Create a category** by typing its name in the field beside a shortcut. Enter `Players` for Stash-VR and select the same name for Audio. Enter `Tools` for Stats.
2. **Move a shortcut** with **↑** and **↓**. Move Stash-VR above Audio to put it first. To show Tools first, move Stats above both players. The first occurrence of each category determines its position.
3. Check **Main** to display a shortcut after the native library entries. Clear it to return to its previous category. **Bar** independently pins the shortcut when the menu is closed. Select **Save**. Both choices are local to this browser.

Administrators can optionally set **Default layout** to a JSON preset such as `{"primary":["Audio","GIFs"],"groups":{"Players":["Audio","GIFs","TV"]}}`. Names must match detected labels exactly. Existing browser choices take priority. No custom CSS or JavaScript is needed.

![Shortcut editor with Stash-VR and Audio checked, Stats unchecked and arrows to reorder each item](images/organize.png)

Close the menu. Stash-VR and Audio stay on the bar in that order. Stats remains available in the expanded menu.

![Closed navigation bar with Stash-VR followed by Audio](images/bar.png)

Preferences (including organized link URLs) use browser local storage for this origin, shared by accounts in the same browser profile. Avoid URLs containing secrets. Missing buttons retain their preferences. Enable **Links only** and reload to restore the original layout. Works with stock Stash. Ember is optional.

Discovery targets simple labeled links and buttons in Stash 0.32.1 navigation groups. Complex menus, forms and unnamed controls stay in place. Entries are matched by URL or, for actions, ID or label. Extensions requiring a trusted click on their original control or a visible anchor may be incompatible.

## Install and update

Use **one source only**. If Custom Links is already installed from a source, keep it and check for updates. The [direct plugin source](https://raw.githubusercontent.com/NewLouwa/StashCustomLinks/main/dist/index.yml) also works for users who only want this plugin.

1. In **Settings → Plugins → Available Plugins**, add the [shared NewLouwa source](https://raw.githubusercontent.com/NewLouwa/Stash-Plugins/main/index.yml) once. Use `NewLouwa` as the name and `newlouwa` as the local path. Existing GitHub Pages sources work too.
2. Select **Stash Custom Links**, install it and refresh the browser. No extra service or theme is required.
3. Use **Installed Plugins** for future updates. If you already use a different source, update from that source when available. Avoid installing a second copy.

### Manual fallback

**From a ZIP** — Extract [stash_custom_links.zip](dist/stash_custom_links.zip) to a new folder named `stash_custom_links` under the Stash plugins directory. The manifest, CSS and JavaScript files belong directly in that folder. Reload plugins in Stash and refresh your browser. Use only one installation method.

## Add a shortcut

Open Settings → Plugins → Stash Custom Links. Save your settings and reload the page.

| Setting | Example | Behavior |
| --- | --- | --- |
| 1 · URL | `http://example.org:9666/` | Replace the example with the actual address reachable from the browser. A blank URL hides the entry. |
| 1 · Name | Stash-VR | Defaults to the hostname. |
| 1 · Icon | `vr` | Choose `link`, `vr` or `play`. |
| Language | `en` | English by default. Use `fr` for French tooltips and accessible labels. Settings labels show both languages. |

Repeat for slots 2 and 3 if needed. The menu can appear in the top bar on wide screens. Stash-VR is a separate service. This plugin does not start or install it.

## Privacy and troubleshooting

Only use URLs suitable for everyone with access to this Stash instance. Never include tokens or passwords. The plugin reads Stash plugin settings once per page load. It does not contact linked services until a link is opened. Only HTTP and HTTPS links are accepted. Malformed URLs, embedded credentials and duplicate destinations are skipped.

If a link is missing, check the URL, reload the page and verify that Stash exposes the MainNavBar.MenuItems plugin hook. If the service is unreachable, test the address in the same browser. Remove any earlier manual shortcut to the same destination separately.

To uninstall, remove the plugin using Stash or remove the manually extracted folder, reload plugins and refresh the page.

## Development

Run `node --test links.test.cjs` with Node.js 20+ and `python build.py` with Python 3.10+. Commit the generated ZIP and index together. Update the release date in the builder and the version in the manifest for each release. The automated checks mock the navigation API. Verify installation on an isolated Stash instance before release.

[Release notes](CHANGELOG.md) · [Reporting issues](SECURITY.md)

[MIT License](LICENSE)
