const FILE_NAME = "orion-binance-perps.txt";

chrome.action.onClicked.addListener(async tab => {
  if (!tab.id) return;

  try {
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["extract.js"]
    });

    if (!result || !result.length) {
      throw new Error("No symbols were detected on this page.");
    }

    const payload = result
      .map(symbol => `BINANCE:${symbol}PERP`)
      .join("\n");

    const dataUrl =
      "data:text/plain;charset=utf-8," + encodeURIComponent(payload);

    await chrome.downloads.download({
      url: dataUrl,
      filename: FILE_NAME,
      saveAs: false
    });

  } catch (err) {
    console.error("Orion extension error:", err);
  }
});
