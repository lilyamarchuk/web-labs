const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data.json");
const FRONTEND = path.join(__dirname, "../frontend");

const DEFAULT_PRINTERS = [
  { id: 1, name: "HP LaserJet Pro M404dn", pagesPerMinute: 38, price: 12500, image: "img/p1.jpg", updatedAgo: "2 mins ago" },
  { id: 2, name: "Canon PIXMA G3411", pagesPerMinute: 9, price: 7200, image: "img/p2.jpg", updatedAgo: "5 mins ago" },
  { id: 3, name: "Epson EcoTank L3250", pagesPerMinute: 10, price: 8900, image: "img/p3.jpg", updatedAgo: "1 min ago" },
  { id: 4, name: "Brother HL-L2350DW", pagesPerMinute: 30, price: 9800, image: "img/p4.jpg", updatedAgo: "8 mins ago" },
  { id: 5, name: "Samsung Xpress M2020", pagesPerMinute: 20, price: 5500, image: "img/p5.jpg", updatedAgo: "3 mins ago" },
  { id: 6, name: "Xerox Phaser 3020", pagesPerMinute: 20, price: 6100, image: "img/p6.jpg", updatedAgo: "12 mins ago" },
  { id: 7, name: "Kyocera ECOSYS P2040dn", pagesPerMinute: 40, price: 15200, image: "img/p7.jpg", updatedAgo: "4 mins ago" },
  { id: 8, name: "Lexmark B2236dw", pagesPerMinute: 34, price: 11000, image: "img/p8.jpg", updatedAgo: "6 mins ago" },
];

function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    }
  } catch (_) {}
  saveData(DEFAULT_PRINTERS);
  return DEFAULT_PRINTERS.map((p) => ({ ...p }));
}

function saveData(list) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), "utf8");
}

let printers = loadData();

function nextId() {
  if (!printers.length) return 1;
  return Math.max(...printers.map((p) => p.id)) + 1;
}

function sendJSON(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
      if (data.length > 1e6) {
        req.destroy();
        reject(new Error("Body too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".json": "application/json",
};

function serveStatic(req, res, urlPath) {
  let filePath = path.join(FRONTEND, urlPath === "/" ? "index.html" : urlPath);
  filePath = path.normalize(filePath);
  if (!filePath.startsWith(FRONTEND)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    return res.end("Not found");
  }
  const ext = path.extname(filePath).toLowerCase();
  const type = MIME[ext] || "application/octet-stream";
  res.writeHead(200, { "Content-Type": type });
  fs.createReadStream(filePath).pipe(res);
}

function filterAndSort(list, query, sort) {
  let result = list.slice();
  if (query) {
    const q = query.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        String(p.pagesPerMinute).includes(q) ||
        String(p.price).includes(q)
    );
  }
  if (sort === "price_desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === "price_asc") {
    result.sort((a, b) => a.price - b.price);
  }
  return result;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;
  const method = req.method;

  if (method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    return res.end();
  }

  if (pathname === "/api/printers" && method === "GET") {
    const q = url.searchParams.get("q") || "";
    const sort = url.searchParams.get("sort") || "";
    const result = filterAndSort(printers, q.trim(), sort);
    return sendJSON(res, 200, result);
  }

  const oneMatch = pathname.match(/^\/api\/printers\/(\d+)$/);

  if (pathname === "/api/printers" && method === "POST") {
    try {
      const body = await readBody(req);
      const name = body.name;
      const speed = Number(body.pagesPerMinute);
      const priceNum = Number(body.price);

      if (!name || typeof name !== "string" || name.trim().length < 2) {
        return sendJSON(res, 400, { error: "Name must be at least 2 characters" });
      }
      if (!Number.isFinite(speed) || speed < 1) {
        return sendJSON(res, 400, { error: "pagesPerMinute must be a positive number" });
      }
      if (!Number.isFinite(priceNum) || priceNum < 1) {
        return sendJSON(res, 400, { error: "price must be a positive number" });
      }

      const id = nextId();
      const imgIndex = ((id - 1) % 8) + 1;
      const printer = {
        id,
        name: name.trim(),
        pagesPerMinute: speed,
        price: priceNum,
        image: `img/p${imgIndex}.jpg`,
        updatedAgo: "just now",
      };
      printers.push(printer);
      saveData(printers);
      return sendJSON(res, 201, printer);
    } catch (e) {
      return sendJSON(res, 400, { error: e.message });
    }
  }

  if (oneMatch && method === "GET") {
    const id = Number(oneMatch[1]);
    const printer = printers.find((p) => p.id === id);
    if (!printer) return sendJSON(res, 404, { error: "Printer not found" });
    return sendJSON(res, 200, printer);
  }

  if (oneMatch && method === "PUT") {
    try {
      const id = Number(oneMatch[1]);
      const idx = printers.findIndex((p) => p.id === id);
      if (idx === -1) return sendJSON(res, 404, { error: "Printer not found" });

      const body = await readBody(req);
      const name = body.name;
      const speed = Number(body.pagesPerMinute);
      const priceNum = Number(body.price);

      if (!name || typeof name !== "string" || name.trim().length < 2) {
        return sendJSON(res, 400, { error: "Name must be at least 2 characters" });
      }
      if (!Number.isFinite(speed) || speed < 1) {
        return sendJSON(res, 400, { error: "pagesPerMinute must be a positive number" });
      }
      if (!Number.isFinite(priceNum) || priceNum < 1) {
        return sendJSON(res, 400, { error: "price must be a positive number" });
      }

      printers[idx] = {
        ...printers[idx],
        name: name.trim(),
        pagesPerMinute: speed,
        price: priceNum,
        updatedAgo: "just now",
      };
      saveData(printers);
      return sendJSON(res, 200, printers[idx]);
    } catch (e) {
      return sendJSON(res, 400, { error: e.message });
    }
  }

  if (oneMatch && method === "DELETE") {
    const id = Number(oneMatch[1]);
    const idx = printers.findIndex((p) => p.id === id);
    if (idx === -1) return sendJSON(res, 404, { error: "Printer not found" });
    const removed = printers.splice(idx, 1)[0];
    saveData(printers);
    return sendJSON(res, 200, removed);
  }

  serveStatic(req, res, pathname);
});

server.listen(PORT, () => {
  console.log("API + frontend: http://localhost:" + PORT);
});
