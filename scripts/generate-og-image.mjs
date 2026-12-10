/**
 * Generates public/og-image.png (1200x630) with no external dependencies.
 *
 * Why hand-rolled: social platforms need a raster image, and V1 must not pull in
 * a native image pipeline just for one brand card. The card is intentionally
 * typographic-free: an ink gradient, a thin sand frame and the FF monogram, so it
 * cannot imply product photography that does not exist yet.
 *
 * Run: node scripts/generate-og-image.mjs
 */
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "og-image.png");

const W = 1200;
const H = 630;

const INK_START = [20, 19, 15];
const INK_END = [59, 55, 48];
const SAND = [223, 201, 163];
const SAND_SOFT = [245, 239, 227];

const px = Buffer.alloc(W * H * 3);

function hexToRgb(hex) {
  const v = parseInt(hex, 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

const ACCENTS = ["dfc9a3", "c29557", "a7bfa9", "918b7d"].map(hexToRgb);

function set(x, y, rgb, alpha = 1) {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 3;
  px[i] = Math.round(px[i] * (1 - alpha) + rgb[0] * alpha);
  px[i + 1] = Math.round(px[i + 1] * (1 - alpha) + rgb[1] * alpha);
  px[i + 2] = Math.round(px[i + 2] * (1 - alpha) + rgb[2] * alpha);
}

// 1. Diagonal gradient base.
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const t = (x / W) * 0.55 + (y / H) * 0.45;
    const eased = t * t * (3 - 2 * t);
    const rgb = [
      Math.round(INK_START[0] + (INK_END[0] - INK_START[0]) * eased),
      Math.round(INK_START[1] + (INK_END[1] - INK_START[1]) * eased),
      Math.round(INK_START[2] + (INK_END[2] - INK_START[2]) * eased)
    ];
    set(x, y, rgb, 1);
  }
}

// 2. Soft radial glow behind the monogram.
const cx = 330;
const cy = 315;
const radius = 300;
for (let y = Math.max(0, cy - radius); y < Math.min(H, cy + radius); y++) {
  for (let x = Math.max(0, cx - radius); x < Math.min(W, cx + radius); x++) {
    const d = Math.hypot(x - cx, y - cy) / radius;
    if (d > 1) continue;
    set(x, y, SAND, 0.07 * (1 - d) ** 2);
  }
}

// 3. Thin frame, 40px inset.
const inset = 40;
const frameColor = SAND;
for (let t = 0; t < 2; t++) {
  for (let x = inset; x < W - inset; x++) {
    set(x, inset + t, frameColor, 0.35);
    set(x, H - inset - 1 - t, frameColor, 0.35);
  }
  for (let y = inset; y < H - inset; y++) {
    set(inset + t, y, frameColor, 0.35);
    set(W - inset - 1 - t, y, frameColor, 0.35);
  }
}

// 4. FF monogram as filled rectangles (no font dependency).
function rect(x0, y0, w, h, rgb, alpha = 1) {
  for (let y = y0; y < y0 + h; y++) {
    for (let x = x0; x < x0 + w; x++) {
      set(x, y, rgb, alpha);
    }
  }
}

const letterWidth = 34;
const letterHeight = 210;
const gap = 44;
const originX = 250;
const originY = 210;

for (let i = 0; i < 2; i++) {
  const x = originX + i * (letterWidth + gap);
  rect(x, originY, letterWidth, letterHeight, SAND_SOFT, 0.95); // stem
  rect(x, originY, letterWidth + 74, 30, SAND_SOFT, 0.95); // top arm
  rect(x, originY + 92, letterWidth + 56, 24, SAND_SOFT, 0.95); // middle arm
}

// 5. Hairline under the monogram plus four accent ticks (palette reference).
const ruleY = 470;
for (let x = originX; x < originX + 2 * letterWidth + gap + 74; x++) {
  set(x, ruleY, SAND, 0.45);
}
ACCENTS.forEach((rgb, index) => {
  rect(originX + index * 34, ruleY + 26, 22, 6, rgb, 0.9);
});

// 6. Right-hand "text block" as abstract rules - avoids fake copy in an image.
const blockX = 640;
const blockY = 214;
rect(blockX, blockY, 300, 10, SAND_SOFT, 0.5);
rect(blockX, blockY + 46, 416, 8, SAND_SOFT, 0.32);
rect(blockX, blockY + 76, 372, 8, SAND_SOFT, 0.32);
rect(blockX, blockY + 106, 404, 8, SAND_SOFT, 0.32);
rect(blockX, blockY + 168, 168, 44, SAND, 0.22);

// ---- PNG encoding -------------------------------------------------------
const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([length, typeBuf, data, crcBuf]);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 2; // truecolour
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

// Raw scanlines with filter byte 0.
const raw = Buffer.alloc((W * 3 + 1) * H);
for (let y = 0; y < H; y++) {
  const rowStart = y * (W * 3 + 1);
  raw[rowStart] = 0;
  px.copy(raw, rowStart + 1, y * W * 3, (y + 1) * W * 3);
}

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", ihdr),
  chunk("IDAT", deflateSync(raw, { level: 9 })),
  chunk("IEND", Buffer.alloc(0))
]);

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, png);
console.log(`Wrote ${OUT} (${W}x${H}, ${(png.length / 1024).toFixed(1)} kB)`);
