const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 4173;
const PUBLIC_DIR = path.join(__dirname, "xrarchitect.xyz");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".mp4": "video/mp4",
  ".webm": "video/webm"
};

function resolveFilePath(urlPath) {
  try {
    const decodedPath = decodeURIComponent(urlPath.split("?")[0]);
    const safePath = decodedPath === "/" ? "/index.html" : decodedPath;
    const fullPath = path.join(PUBLIC_DIR, safePath);
    if (!fullPath.startsWith(PUBLIC_DIR)) {
      return null;
    }
    return fullPath;
  } catch (err) {
    return null;
  }
}

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  fs.readFile(filePath, (err, data) => {
    if (err) {
      sendNotFound(res);
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
}

function sendNotFound(res) {
  const fallback = path.join(PUBLIC_DIR, "index.html");
  fs.access(fallback, fs.constants.F_OK, err => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }
    sendFile(res, fallback);
  });
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  const potentialPath = resolveFilePath(req.url);
  if (!potentialPath) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad Request");
    return;
  }

  fs.stat(potentialPath, (err, stats) => {
    if (err) {
      sendNotFound(res);
      return;
    }

    if (stats.isDirectory()) {
      const indexPath = path.join(potentialPath, "index.html");
      fs.access(indexPath, fs.constants.F_OK, indexErr => {
        if (indexErr) {
          sendNotFound(res);
          return;
        }
        sendFile(res, indexPath);
      });
      return;
    }

    sendFile(res, potentialPath);
  });
});

server.listen(PORT, () => {
  console.log(`Serving xrarchitect.xyz on http://localhost:${PORT}`);
});
