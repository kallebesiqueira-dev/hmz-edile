import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "public", "images");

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

const shots = [
  { file: "residenza-alpina-bianca.webp", variant: "alpine", width: 1600, height: 1100 },
  { file: "polo-direzionale-azzurro.webp", variant: "office", width: 1600, height: 1100 },
  { file: "palazzo-nord.webp", variant: "palazzo", width: 1600, height: 1100 },
];

const { server, port } = await startServer();
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/local/bin/google-chrome",
  args: ["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"],
});

for (const shot of shots) {
  const page = await browser.newPage({
    viewport: { width: shot.width, height: shot.height },
    deviceScaleFactor: 1,
  });
  page.on("pageerror", (error) => console.error(error));
  await page.goto(`http://127.0.0.1:${port}/scripts/project-scene.html?variant=${shot.variant}`, {
    waitUntil: "networkidle",
  });
  await page.waitForFunction(() => window.__HMZ_READY === true);
  const png = await page.screenshot({ type: "png" });
  const webp = await sharp(png).webp({ quality: 82, effort: 5 }).toBuffer();
  await writeFile(path.join(outDir, shot.file), webp);
  console.log(shot.file, webp.length);
  await page.close();
}

await browser.close();
server.close();
