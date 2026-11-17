/* scripts/make-dist.mjs — build the site, then assemble a clean deployable dist/.
   Run: node scripts/make-dist.mjs
*/
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildAll } from "./build-pages.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const DIST = path.join(ROOT, "dist");

const FILES = [
  "index.html",
  "exam.html",
  "about.html",
  "start.html",
  "lesson.html",
  "logo.svg",
  "og.png",
  "sitemap.xml",
  "robots.txt"
];
const DIRS = ["lessons", "css", "js"];

buildAll();

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const name of FILES) {
  const src = path.join(ROOT, name);
  if (!fs.existsSync(src)) throw new Error("Missing required file: " + name);
  fs.copyFileSync(src, path.join(DIST, name));
}

for (const name of DIRS) {
  const src = path.join(ROOT, name);
  if (!fs.existsSync(src)) throw new Error("Missing required folder: " + name);
  fs.cpSync(src, path.join(DIST, name), { recursive: true });
}

console.log("dist ok: " + DIST);
