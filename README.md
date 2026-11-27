# SŽ Tabule – Fullpage

A small Chrome extension for the [Správa železnic departure boards](https://provoz.spravazeleznic.cz/Tabule/Pages/StationList.aspx). It hides the site header, footer, buttons and cookie bar, and stretches the board to fill the whole window. Useful on a wall screen or a spare monitor.

![Hradec Králové hl.n. departures, full window](docs/screenshot.png)

## Install

1. Download `szdc-tabule-vX.Y.Z.zip` from the [latest release](../../releases/latest) and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick the unzipped folder.
4. Open any station board, e.g. <https://provoz.spravazeleznic.cz/Tabule/Pages/StationTable.aspx?Key=1529>.

Press <kbd>F11</kbd> (<kbd>⌃⌘F</kbd> on macOS) to also hide the browser's own UI.

## How it works

It's a single stylesheet (`tabule.css`) injected on `StationTable.aspx` pages, both departures and arrivals. There's no JavaScript. The site refreshes the board every 60 seconds by re-rendering it, so the extension leaves the page's DOM alone and restyles it instead. The text scales with the window size, so the board stays readable on a large TV.

The extension only runs on `provoz.spravazeleznic.cz` station board pages, and it requests no permissions.
