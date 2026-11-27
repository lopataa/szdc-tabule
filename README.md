# SŽ Tabule – Fullpage

A small Chrome extension for the [Správa železnic departure boards](https://provoz.spravazeleznic.cz/Tabule/Pages/StationList.aspx). It hides the site header, footer, buttons and cookie bar, stretches the board to fill the window, and switches the browser to fullscreen. Useful on a wall screen or a spare monitor.

![Hradec Králové hl.n. departures, full window](docs/screenshot.png)

## Install

1. Download `szdc-tabule-vX.Y.Z.zip` from the [latest release](../../releases/latest) and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the unzipped `szdc-tabule` folder. Chrome can't load the `.zip` itself.
4. Open any station board, e.g. <https://provoz.spravazeleznic.cz/Tabule/Pages/StationTable.aspx?Key=1529>.

Keep the folder where it is. Chrome loads the extension from it every time it starts.

To update, replace the folder's contents with the new release and click the reload icon on the extension's card in `chrome://extensions`.

## Fullscreen

When a board page opens in the active tab, the browser window switches to fullscreen on its own. If the board opens in a background tab, the switch waits until you open that tab. Exit with <kbd>F11</kbd> on Windows/Linux or <kbd>⌃⌘F</kbd> on macOS.

On macOS, if the address bar stays visible in fullscreen, uncheck **View → Always Show Toolbar in Full Screen** in Chrome.

## How it works

- `tabule.css` restyles `StationTable.aspx` pages (departures and arrivals). The site refreshes the board every 60 seconds by re-rendering it, so the stylesheet only restyles the page and doesn't change its structure. Text scales with the window size, so the board stays readable on a large TV.
- `fullscreen.js` and `background.js` put the window into fullscreen with `chrome.windows.update`. A web page can't go fullscreen without a click, but an extension can.

The extension only runs on `provoz.spravazeleznic.cz` station board pages, and it requests no permissions.
