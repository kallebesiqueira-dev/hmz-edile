import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "public", "frames", "construction");
const FRAME_COUNT = 144;
const WIDTH = 1280;
const HEIGHT = 720;

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".css": "text/css; charset=utf-8",
  ".wasm": "application/wasm",
};

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      const safe = path.normalize(url.pathname).replace(/^(\.\.[/\\])+/, "");
      const filePath = path.join(root, safe === "/" ? "scripts/construction-scene.html" : safe);
      if (!filePath.startsWith(root)) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
      }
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
      if (!address || typeof address === "string") {
        throw new Error("Unable to bind frame renderer");
      }
      resolve({ server, port: address.port });
    });
  });
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const { server, port } = await startServer();
  const browser = await chromium.launch({
    executablePath: "/usr/local/bin/google-chrome",
    args: [
      "--use-gl=angle",
      "--enable-webgl",
      "--ignore-gpu-blocklist",
      "--disable-gpu-sandbox",
    ],
  });

  try {
    const page = await browser.newPage({
      viewport: { width: WIDTH, height: HEIGHT },
      deviceScaleFactor: 1,
    });
    page.on("pageerror", (error) => {
      console.error("Scene error:", error);
    });
    await page.goto(`http://127.0.0.1:${port}/scripts/construction-scene.html`, {
      waitUntil: "networkidle",
    });
    await page.waitForFunction(() => window.__HMZ_READY === true);

    for (let i = 1; i <= FRAME_COUNT; i += 1) {
      const progress = (i - 1) / (FRAME_COUNT - 1);
      await page.evaluate(
        ({ progress: p, frameIndex }) => {
          window.renderConstruction(p, frameIndex);
        },
        { progress, frameIndex: i },
      );
      const png = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT } });
      const webp = await sharp(png).webp({ quality: 78, effort: 5 }).toBuffer();
      const name = `frame-${String(i).padStart(3, "0")}.webp`;
      await writeFile(path.join(outDir, name), webp);
      if (i === 1 || i === 45 || i === 95 || i === 144 || i % 24 === 0) {
        console.log(`wrote ${name} (${webp.length} bytes) progress=${progress.toFixed(3)}`);
      }
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
