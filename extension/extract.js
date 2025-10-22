(async () => {
  const SYMBOL_SELECTOR = ".symbol-row-clickable[id*='/']";
  const MAX_ROWS = 15;
  const TIMEOUT_MS = 7000;

  const waitForRows = () =>
    new Promise(resolve => {
      const deadline = Date.now() + TIMEOUT_MS;

      const check = () => {
        const nodes = Array.from(document.querySelectorAll(SYMBOL_SELECTOR));
        if (nodes.length) {
          resolve(nodes);
          return;
        }

        if (Date.now() > deadline) {
          resolve([]);
          return;
        }

        requestAnimationFrame(check);
      };

      check();
    });

  const rows = (await waitForRows()).slice(0, MAX_ROWS);
  if (!rows.length) {
    return [];
  }

  const extractSymbol = node => {
    const fromId = node.id?.split("-")[0] ?? "";
    const matchFromId = fromId.includes("/") ? fromId : null;
    const fallbackTextMatch = node.textContent.match(/[A-Z0-9]+\/[A-Z0-9]+/i);
    const pair = matchFromId ?? fallbackTextMatch?.[0];

    if (!pair) return null;

    const normalized = pair.replace("/", "").replace(/\s+/g, "");
    return normalized.toUpperCase();
  };

  return rows.map(extractSymbol).filter(Boolean);
})();
