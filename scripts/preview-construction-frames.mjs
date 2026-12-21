import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const previewDir = path.join(root, "scripts", ".preview");
const frames = [1, 18, 45, 70, 95, 120, 144];

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      const safe = path.normalize(url.pathname).replace(/^(\.\.[/\\])+/, "");
      const filePath = path.join(root, safe);
      const data = await readFile(filePath);
      res.writeHead(200, { "content-type": mime[path.extname(filePath)] ?? "application/octet-stream" });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolve({ server, port: address.port });
    });
  });
}

const { server, port } = await startServer();
await mkdir(previewDir, { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/local/bin/google-chrome",
  args: ["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on("pageerror", (error) => console.error(error));
page.on("console", (msg) => {
  if (msg.type() === "error") console.error(msg.text());
});
await page.goto(`http://127.0.0.1:${port}/scripts/construction-scene.html`, { waitUntil: "networkidle" });
await page.waitForFunction(() => window.__HMZ_READY === true);
for (const i of frames) {
  const progress = (i - 1) / 143;
  await page.evaluate(({ p, frameIndex }) => window.renderConstruction(p, frameIndex), { p: progress, frameIndex: i });
  const png = await page.screenshot({ type: "png" });
  await writeFile(path.join(previewDir, `frame-${String(i).padStart(3, "0")}.png`), png);
  await sharp(png).webp({ quality: 78 }).toFile(path.join(previewDir, `frame-${String(i).padStart(3, "0")}.webp`));
  console.log("preview", i);
}
await browser.close();
server.close();
