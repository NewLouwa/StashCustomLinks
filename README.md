# Stash Custom Links

[Français](fr/README.md) · [Install and update](#install-and-update) · [Try the layout](#try-the-layout) · [Troubleshooting](#troubleshooting)

**Put your favorite shortcuts beside Scenes and Images, or keep them one click away when the menu is closed.** Group existing plugin buttons and add up to three web links. Each browser can have its own layout.

![Expanded Stash menu with Cinema beside the library entries, Guide under Tools and VR headset under Players](images/menu.png)

*Cinema joins the main row. The other shortcuts stay grouped below, with Organize on the right.*

## Install and update

Tested with **Stash 0.32.1** and **Custom Links 1.2.0**. Runs in the browser with the stock Stash interface. No theme, custom CSS, additional container or runtime is required.

1. Go to **Settings → Plugins → Available Plugins → Add source**. Skip this step if you already use NewLouwa. Set the name to `NewLouwa`, the local path to `newlouwa` and paste this URL.

   ```text
   https://newlouwa.github.io/Stash-Plugins/index.yml
   ```

2. Expand **NewLouwa**, select **Stash Custom Links** and click **Install**. Refresh the page.
3. Open **☰ → Organize**. If no shortcuts are detected yet, add a link below first.

**Updates** · Under **Installed Plugins**, check for updates, select Custom Links, click **Update** and refresh. Keep your original source if already installed. Use one installation method per instance.

<details>
<summary>Manual ZIP installation and removal</summary>

Extract [stash_custom_links.zip](dist/stash_custom_links.zip) into a folder named `stash_custom_links` in the Stash plugins directory. The YAML file, both scripts and the stylesheet must sit directly inside that folder. Click **Reload plugins** and refresh. For manual updates, replace the files in that same folder.

To remove the plugin, use **Uninstall** for a managed package or remove just the manually installed folder. Reload plugins and refresh. Browser preferences may remain.

</details>

## Try the layout

In **Settings → Plugins → Stash Custom Links**, enter these examples in slots 1–3. Replace the sample addresses with pages your browser can reach. Each opens in a new tab.

| Slot | Name | Example URL | Icon |
| --- | --- | --- | --- |
| 1 | Guide | `https://example.org/guide` | `link` |
| 2 | Cinema | `https://example.org/cinema` | `play` |
| 3 | VR headset | `https://example.org/vr` | `vr` |

Save and refresh. Open **☰ → Organize**.

1. Move **Cinema** above **Guide** with ↑. Set Cinema and VR headset to **Players** and Guide to **Tools**.
2. Check **Main** for Cinema. Its category turns gray. Uncheck Main later to return it to Players.
3. Check **Bar** for Cinema and VR headset. Leave both boxes clear for Guide. Select **Save**.

![Organize dialog with Main and Bar enabled for Cinema, neither for Guide and Bar only for VR headset](images/organize.png)

*Main controls the expanded library row. Bar controls the closed menu. The arrows set shortcut order and the first visible entry in each group sets category order.*

![Closed navigation bar showing Cinema and VR headset alongside native actions](images/bar.png)

*Close the menu. Cinema and VR headset stay available, while Guide remains under Tools.*

## Settings and privacy

- **Links** · A blank URL removes that slot. A blank name uses the hostname. Icons are `link`, `play` and `vr`. An icon does not install or start a player.
- **Language** · Use `en` (default) or `fr`. **Links only** keeps the links and restores the original navigation. Refresh after changing plugin settings.
- **Scope** · Configured links are shared across the instance. Layout choices and link addresses are stored locally per site and browser profile, shared across accounts using that profile. Never put credentials or tokens in URLs.
- **Default layout** · Administrators can optionally paste the following JSON into this setting. Use exact shortcut labels. Saved choices take priority.

```json
{"primary":["Cinema"],"groups":{"Tools":["Guide"],"Players":["Cinema","VR headset"]}}
```

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Organize is missing | Turn off **Links only**, add a valid link, refresh and open ☰. The editor needs at least one detected shortcut. |
| A link is missing | Use a distinct HTTP or HTTPS address without embedded credentials. Malformed or duplicate destinations are skipped. |
| A plugin button stays in place | Discovery handles simple labeled navigation buttons and links, including late additions. Forms, complex menus and unnamed controls stay in place. Some extensions need a direct click on their original control. |
| A layout looks different elsewhere | Browser profiles and site addresses have separate storage. Allow local storage and save again. |

**Test scope** · The screenshots use an isolated Stash Docker instance with fictitious links and an empty library. The shared catalog installation, ordering, pins, reload and new-tab behavior were checked in Edge. Manual ZIP installation was also tested on a clean Windows instance of Stash 0.32.1 using **Reload plugins**. The example destinations are placeholders.

[Release notes](CHANGELOG.md) · [Report an issue privately](SECURITY.md) · [MIT license](LICENSE)
