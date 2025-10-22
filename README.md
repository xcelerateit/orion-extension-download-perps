# Orion Screener → TradingView Extension

Browser extension that scrapes the top 15 symbols from the Orion Terminal screener and downloads them as a TradingView-compatible watchlist file (e.g., `BINANCE:AIAUSDTPERP`).

## Features

- Manifest V3 Chrome extension.
- Action button injects a lightweight extractor into the active Orion tab.
- Handles dynamic table refreshes by waiting for screener rows to render.
- Generates `orion-binance-perps.txt` in the TradingView import format.

## Prerequisites

- Google Chrome (or Chromium-based browser that supports MV3).
- Orion Terminal screener open at `https://orionterminal.com/screener`.

## Installation

1. Clone or download this repo.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (toggle in the top-right).
4. Click **Load unpacked** and select the `extension/` directory from this project.

## Usage

1. Open the Orion Terminal screener page and wait for the table to load.
2. Click the extension action icon labeled **Download Top 15**.
3. A file named `orion-binance-perps.txt` downloads automatically.
4. Import the file into TradingView via **Watchlist & Details → Import Watchlist**.

## Customization

- To change how many symbols are captured, adjust `MAX_ROWS` inside `extension/extract.js`.
- Update the exchange prefix or suffix formatting inside `extension/service-worker.js` if you need a different TradingView import format.

## Troubleshooting

- If you see "No symbols were detected", ensure the screener table finished rendering.
- Reload the extension after modifying files (toggle it off and on in `chrome://extensions/`).
- Use the Chrome DevTools console to inspect errors logged by the extension (look for messages prefixed with `Orion extension error`).

## License

This project inherits the license defined in `LICENSE`.
