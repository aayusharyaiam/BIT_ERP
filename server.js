const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const types = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

http
  .createServer((req, res) => {
    let pathname = decodeURIComponent(req.url.split("?")[0]);
    if (pathname === "/") pathname = "/index.html";
    const file = path.join(root, pathname);
    fs.readFile(file, (error, bytes) => {
      if (error) {
        res.statusCode = 404;
        res.end("not found");
        return;
      }
      res.setHeader("Content-Type", types[path.extname(file)] || "application/octet-stream");
      res.end(bytes);
    });
  })
  .listen(4173, "127.0.0.1", () => {
    console.log("BIT ERP clone running at http://127.0.0.1:4173/");
  });
