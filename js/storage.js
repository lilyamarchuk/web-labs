const STORAGE_KEY = "lab4_printers";

function loadPrinters() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      savePrinters(DEFAULT_PRINTERS);
      return DEFAULT_PRINTERS.map(
        (p) => new Printer(p.id, p.name, p.pagesPerMinute, p.price, p.image, p.updatedAgo)
      );
    }
    const arr = JSON.parse(raw);
    return arr.map(
      (p) => new Printer(p.id, p.name, p.pagesPerMinute, p.price, p.image, p.updatedAgo)
    );
  } catch {
    return DEFAULT_PRINTERS.map(
      (p) => new Printer(p.id, p.name, p.pagesPerMinute, p.price, p.image, p.updatedAgo)
    );
  }
}

function savePrinters(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function getNextId(list) {
  if (!list.length) return 1;
  return Math.max(...list.map((p) => p.id)) + 1;
}
