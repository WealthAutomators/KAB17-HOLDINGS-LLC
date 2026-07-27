/**
 * Downloads Unsplash images for NEW KAB17 products + hero/lifestyle/instagram banners.
 * Reads UNSPLASH_ACCESS_KEY from env, .env.unsplash, or .env.local — never hardcodes the key.
 *
 * Usage: node scripts/download-kab17-new-images.mjs
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

function loadEnvLocal() {
  if (process.env.UNSPLASH_ACCESS_KEY) return;
  for (const name of [".env.unsplash", ".env.local"]) {
    const envPath = path.join(ROOT, name);
    if (!fs.existsSync(envPath)) continue;
    for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
      const match = line.match(/^UNSPLASH_ACCESS_KEY=(.+)$/);
      if (match) {
        process.env.UNSPLASH_ACCESS_KEY = match[1].trim();
        return;
      }
    }
  }
}

const NEW_PRODUCTS = [
  { slug: "sculptural-table-lamp", query: "ceramic table lamp linen shade interior" },
  { slug: "marble-serving-board", query: "marble serving board cheese platter" },
  { slug: "cashmere-throw-blanket", query: "cashmere throw blanket sofa beige" },
  { slug: "ceramic-dinnerware-set", query: "stoneware dinnerware plates sage ceramic" },
  { slug: "brass-wall-mirror", query: "brass arched wall mirror interior" },
  { slug: "linen-apron-set", query: "linen kitchen apron natural" },
  { slug: "wireless-charging-tray", query: "walnut wood wireless charger tray desk" },
  { slug: "scented-candle-trio", query: "ceramic scented candles lifestyle" },
  { slug: "canvas-tote-organizer", query: "structured canvas tote bag leather" },
  { slug: "rosewood-cutting-board", query: "end grain wooden cutting board kitchen" },
  { slug: "softshell-travel-pillow", query: "memory foam travel neck pillow" },
  { slug: "sage-plant-pot-set", query: "sage green ceramic plant pots" },
];

const BANNER_TARGETS = [
  { file: "hero/hero-1.jpg", query: "modern boutique living room interior warm natural light", width: 2200, ratio: 0.55 },
  { file: "banners/lifestyle.jpg", query: "contemporary home lifestyle interior morning light", width: 2000, ratio: 0.75 },
  { file: "banners/about.jpg", query: "modern home office desk lifestyle elegant", width: 1800, ratio: 0.75 },
  { file: "banners/featured.jpg", query: "styled kitchen countertop ceramic cookware", width: 1600, ratio: 0.75 },
  { file: "instagram/1.jpg", query: "curated living room vignette interior design", width: 1200, ratio: 1 },
  { file: "instagram/2.jpg", query: "morning kitchen coffee lifestyle photography", width: 1200, ratio: 1 },
  { file: "instagram/3.jpg", query: "minimal workspace desk soft natural light", width: 1200, ratio: 1 },
  { file: "instagram/4.jpg", query: "beauty skincare flatlay lifestyle", width: 1200, ratio: 1 },
  { file: "instagram/5.jpg", query: "dining table setting ceramic plates", width: 1200, ratio: 1 },
  { file: "instagram/6.jpg", query: "weekend lifestyle home interior plants", width: 1200, ratio: 1 },
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function searchPhotos(accessKey, query, perPage = 3) {
  const params = new URLSearchParams({
    query,
    per_page: String(perPage),
    orientation: "squarish",
    content_filter: "high",
  });
  const res = await fetch(`https://api.unsplash.com/search/photos?${params}`, {
    headers: {
      Authorization: `Client-ID ${accessKey}`,
      "Accept-Version": "v1",
    },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Search failed (${res.status}): ${body}`);
  }
  const data = await res.json();
  return data.results || [];
}

async function downloadImage(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "KAB17HoldingsLLC/1.0 (image-setup)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`Download HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8000) throw new Error("File too small");
  return buf;
}

async function saveFromPhoto(photo, dest, width, ratio = 1.25) {
  const url = `${photo.urls.regular}&w=${width}&h=${Math.round(width * ratio)}&fit=crop&q=80`;
  const buf = await downloadImage(url);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
  return crypto.createHash("sha256").update(buf).digest("hex");
}

async function main() {
  loadEnvLocal();
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    console.error("Missing UNSPLASH_ACCESS_KEY. Set it in .env.unsplash (gitignored).");
    process.exit(1);
  }

  const usedPhotoIds = new Set();
  let success = 0;
  let failed = 0;

  console.log("=== New KAB17 product images ===\n");
  for (let i = 0; i < NEW_PRODUCTS.length; i++) {
    const product = NEW_PRODUCTS[i];
    process.stdout.write(`[${i + 1}/${NEW_PRODUCTS.length}] ${product.slug}... `);
    try {
      const results = await searchPhotos(accessKey, product.query, 4);
      const fresh = results.filter((r) => r?.id && !usedPhotoIds.has(r.id));
      if (fresh.length < 2) throw new Error(`Only ${fresh.length} fresh photos`);

      for (let j = 0; j < 2; j++) {
        const photo = fresh[j];
        const dest = path.join(PUBLIC, "products", `${product.slug}-${j + 1}.jpg`);
        await saveFromPhoto(photo, dest, 900);
        usedPhotoIds.add(photo.id);
      }
      success++;
      console.log("✓");
    } catch (err) {
      failed++;
      console.log(`✗ ${err.message}`);
    }
    await sleep(1200);
  }

  console.log("\n=== Hero / lifestyle / Instagram ===\n");
  for (const target of BANNER_TARGETS) {
    process.stdout.write(`${target.file}... `);
    try {
      const results = await searchPhotos(accessKey, target.query, 4);
      const fresh = results.filter((r) => r?.id && !usedPhotoIds.has(r.id));
      if (!fresh.length) throw new Error("No photos");
      const photo = fresh[0];
      const dest = path.join(PUBLIC, target.file);
      await saveFromPhoto(photo, dest, target.width, target.ratio);
      usedPhotoIds.add(photo.id);
      success++;
      console.log("✓");
    } catch (err) {
      failed++;
      console.log(`✗ ${err.message}`);
    }
    await sleep(1200);
  }

  console.log(`\nDone: ${success} ok, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
