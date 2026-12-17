# Stash Custom Links

[Français](fr/README.md) · Version 1.0.0

Add up to three shortcuts to the Stash navigation menu. Each opens in a new tab. The plugin runs in the browser and needs no server process, Python or Node.js at runtime.

## Install

**From a published source** — Open Settings → Plugins → Available Plugins → Add Source. Paste the raw URL of [dist/index.yml](dist/index.yml) from the publisher's repository. Install **Stash Custom Links** and refresh the page.

https://raw.githubusercontent.com/NewLouwa/StashCustomLinks/main/dist/index.yml

**From a ZIP** — Extract [stash_custom_links.zip](dist/stash_custom_links.zip) to a new folder named `stash_custom_links` under the Stash plugins directory. The manifest and JavaScript file belong directly in that folder. Reload plugins in Stash and refresh your browser. Use only one installation method.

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
