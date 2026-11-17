/* scripts/build-pages.mjs — static SEO page generator.
   Run directly: node scripts/build-pages.mjs
   Also called by server.js on boot.
*/
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath, pathToFileURL } from "node:url";
import { LESSONS } from "../js/data/lessons.js";
import { SITE_NAME, SITE_URL, CF_ANALYTICS_TOKEN, REPORT_EMAIL } from "../js/site-config.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const LESSONS_DIR = path.join(ROOT, "lessons");

let EXAM_1 = null;
try {
  const mod = await import("../js/data/exam1.js");
  EXAM_1 = mod.EXAM_1 || null;
} catch {
  EXAM_1 = null;
}

export function slug(text) {
  return String(text == null ? "" : text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function lessonUrl(L) {
  return "lessons/" + L.id + "-" + slug(L.title) + ".html";
}

const FAQ = [
  { q: "Is PyBlueprint really free?", a: "Yes. Completely free, forever. No account, no ads, no credit card, no premium tier. The whole course — ten lessons and a 30-mark exam — is open to anyone with a browser." },
  { q: "Do I need any prior knowledge or coding experience?", a: "None. PyBlueprint is written for absolute beginners and complete beginners. Lesson 1 assumes you have never written a single line of code in your life." },
  { q: "Do I need to install Python or create an account?", a: "No installs and no account needed. Real Python runs inside the web page itself, so a browser is the only requirement. Works on phones and laptops." },
  { q: "What will I learn, exactly?", a: "Python for beginners, step by step: print, variables, maths, strings, f-strings, user input, type conversion, booleans, comparisons, if/else decisions and logical operators. By Lesson 10 you write programs that ask questions and make decisions." },
  { q: "How long does the course take?", a: "Ten short lessons plus one 30-mark exam. Most people finish a single lesson in one sitting, and every lesson ends with a small task you can run and pass." },
  { q: "What comes after Chapter 1?", a: "Part 2: lists, loops and functions, plus Exam 2 for Lessons 8 to 10. New lessons arrive as updates, shaped by what real learners struggle with." }
];

function faqHtml() {
  return '<section class="faq">\n' +
    '  <h2>Questions, answered.</h2>\n' +
    FAQ.map((item) =>
      "  <details><summary>" + esc(item.q) + "</summary><p>" + esc(item.a) + "</p></details>"
    ).join("\n") +
    "\n</section>";
}

function replaceFaq(html) {
  const start = "<!-- FAQ:START -->";
  const end = "<!-- FAQ:END -->";
  const wrapped = start + "\n" + faqHtml() + "\n" + end;
  if (html.includes(start) && html.includes(end)) {
    return html.replace(new RegExp(start + "[\\s\\S]*?" + end), () => wrapped);
  }
  return html;
}

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function metaBlock(urlPath, title, desc, prefix) {
  const rel = String(urlPath == null ? "" : urlPath).replace(/^\/+/, "");
  const url = SITE_URL + "/" + rel;
  const image = SITE_URL + "/og.png";
  const tags = [
    "<title>" + esc(title) + "</title>",
    '<meta name="description" content="' + esc(desc) + '">',
    '<link rel="icon" type="image/svg+xml" href="' + esc(prefix + "logo.svg") + '">',
    '<link rel="canonical" href="' + esc(url) + '">',
    '<meta property="og:site_name" content="' + esc(SITE_NAME) + '">',
    '<meta property="og:title" content="' + esc(title) + '">',
    '<meta property="og:description" content="' + esc(desc) + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:url" content="' + esc(url) + '">',
    '<meta property="og:image" content="' + esc(image) + '">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + esc(title) + '">',
    '<meta name="twitter:description" content="' + esc(desc) + '">',
    '<meta name="twitter:image" content="' + esc(image) + '">'
  ];
  if (typeof CF_ANALYTICS_TOKEN === "string" && CF_ANALYTICS_TOKEN.trim() !== "") {
    tags.push('<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token": "' + esc(CF_ANALYTICS_TOKEN) + '"}\'></script>');
  }
  return tags.join("\n");
}

function courseJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: SITE_NAME + " — Python for absolute beginners",
    description: "A free, interactive Python course for absolute beginners. Ten lessons and a 30-mark exam. Every bracket, quote and comma explained. No accounts, no ads, no cost.",
    provider: { "@type": "Organization", name: SITE_NAME, sameAs: SITE_URL },
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    educationalLevel: "Beginner",
    teaches: "Python programming basics: print, variables, maths, strings, f-strings, input, type conversion, booleans, decisions, logical operators",
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
    hasPart: LESSONS.map((L) => ({
      "@type": "Course",
      name: L.title,
      url: SITE_URL + "/" + lessonUrl(L)
    }))
  };
  return '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, "\\u003c") + "</script>";
}

function faqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a }
    }))
  };
  return '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, "\\u003c") + "</script>";
}

const REPORT_HTML =
  '<div id="report-slot"><a class="report-link" href="mailto:' + esc(REPORT_EMAIL) +
  '?subject=PyBlueprint%20feedback">Report a mistake or suggest a lesson</a></div>';

function renderSection(b) {
  let h = '<section class="sec"><p class="sec-num">' + esc(b.num) + "</p><h3>" + esc(b.title) + "</h3><p>" + esc(b.body) + "</p>";
  if (b.code) h += '<div class="code-line"><span class="code-tag">INPUT</span>' + esc(b.code) + "</div>";
  if (b.out) h += '<div class="code-out"><span class="code-out-tag">OUTPUT</span>' + esc(b.out) + "</div>";
  if (b.tip) h += '<div class="tip"><span class="tip-tag">TIP</span>' + esc(b.tip) + "</div>";
  if (b.metaphor) h += '<div class="metaphor"><span class="metaphor-tag">METAPHOR</span>' + esc(b.metaphor) + "</div>";
  if (b.oldnew) {
    h += '<div class="oldnew"><div class="old"><span class="tag">' + esc(b.oldnew.oldLabel || "OLD HABIT") + "</span>" + esc(b.oldnew.old) +
      '</div><div class="new"><span class="tag">' + esc(b.oldnew.newLabel || "MODERN") + "</span>" + esc(b.oldnew.new) + "</div></div>";
  }
  return h + "</section>";
}

function renderBlueprint(b, bi) {
  const rows = [];
  let cells = [];
  (b.code || []).forEach((piece, ti) => {
    if (piece.kind === "break") { rows.push(cells); cells = []; return; }
    cells.push('<button class="bp-token bp-' + esc(piece.kind) + '" data-ti="' + ti + '">' + esc(piece.t) + "</button>");
  });
  rows.push(cells);
  const container = rows.map((r) => '<div class="bp-line">' + r.join("") + "</div>").join("");
  return '<div class="bp-box" data-bi="' + bi + '">' +
    '<p class="bp-label">BLUEPRINT · TAP OR HOVER EACH PIECE</p>' +
    '<div class="bp-container">' + container + "</div>" +
    '<p class="bp-note">' + esc(b.intro || "Tap or hover each piece to see what it does.") + "</p></div>";
}

function renderQuiz(b, bi) {
  const opts = (b.options || []).map((o, oi) =>
    '<button class="quiz-opt" type="button" data-oi="' + oi + '">' + esc(o.code) + "</button>").join("");
  return '<section class="sec"><p class="sec-num">' + esc(b.num) + "</p><h3>" + esc(b.title) + "</h3><p>" + esc(b.question) + "</p>" +
    '<div class="quiz-box" data-bi="' + bi + '"><div class="quiz-options">' + opts + "</div>" +
    '<p class="quiz-msg" hidden></p></div></section>';
}

function renderVarbox(b, bi) {
  return '<section class="sec"><div class="varbox" data-bi="' + bi + '">' +
    '<span class="varbox-label">' + esc(b.label) + '</span>' +
    '<span class="varbox-value">(empty box)</span></div>' +
    '<div class="code-line"><span class="code-tag">INPUT</span><span class="varbox-code">(nothing run yet)</span></div>' +
    '<button class="btn-run" type="button">Run next line</button></section>';
}

function renderLetterrow(b) {
  const word = String(b.word == null ? "" : b.word);
  let cells = "";
  for (let i = 0; i < word.length; i++) {
    cells += '<div class="lr-cell"><span class="lr-ch">' + esc(word[i]) + "</span>" +
      '<span class="lr-pos">' + i + "</span>" +
      '<span class="lr-neg">' + (i - word.length) + "</span></div>";
  }
  return '<section class="sec"><p class="bp-label">EVERY CHARACTER HAS A POSITION</p>' +
    '<div class="letterrow">' + cells + "</div></section>";
}

function renderBlocks(L) {
  const blocks = L.blocks || [];
  if (!blocks.length) {
    const legacy = [];
    if (L.blueprint) legacy.push(renderBlueprint(L.blueprint, 0));
    (L.sections || []).forEach((s) => legacy.push(renderSection(s)));
    return legacy.join("\n");
  }
  return blocks.map((b, bi) => {
    if (b.type === "blueprint") return renderBlueprint(b, bi);
    if (b.type === "quiz") return renderQuiz(b, bi);
    if (b.type === "varbox") return renderVarbox(b, bi);
    if (b.type === "letterrow") return renderLetterrow(b);
    return renderSection(b);
  }).join("\n");
}

function nextNavHtml(L) {
  const i = LESSONS.findIndex((x) => x.id === L.id);
  const next = LESSONS[i + 1];
  let href, label;
  if (L.id === "07" && EXAM_1) { href = "../exam.html"; label = "Take Exam 1"; }
  else if (next) { href = "../" + lessonUrl(next); label = "Next lesson: " + next.title; }
  else { href = "../index.html#curriculum"; label = "Back to curriculum"; }
  return '<a class="btn-ghost" href="../index.html#curriculum">All lessons</a><a class="btn-run" href="' + esc(href) + '">' + esc(label) + " →</a>";
}

function lessonPage(L) {
  const url = lessonUrl(L);
  const prefix = "../";
  const number = String(parseInt(L.id, 10));
  const title = L.titleIsCode ? "<code>" + esc(L.title) + "</code>" : esc(L.title);
  return "<!DOCTYPE html>\n" +
    '<html lang="en">\n<head>\n' +
    '<meta charset="UTF-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    metaBlock(url, L.title + " — Lesson " + number + " for beginners | " + SITE_NAME, L.sub, prefix) + "\n" +
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
    '<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600&family=Fraunces:ital@1&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">\n' +
    '<link rel="stylesheet" href="' + prefix + 'css/site-header.css">\n' +
    '<link rel="stylesheet" href="' + prefix + 'css/lesson.css">\n' +
    "</head>\n" +
    '<body data-lesson="' + esc(L.id) + '">\n' +
    '<header class="site-header">\n' +
    '  <a class="wordmark" href="' + prefix + 'index.html"><img class="logo-mark" src="' + prefix + 'logo.svg" alt="">PyBlueprint</a>\n' +
    '  <nav class="header-nav">\n' +
    '    <a class="nav-link" href="' + prefix + 'index.html#curriculum">Lessons</a>\n' +
    '    <a class="nav-link" href="' + prefix + 'start.html">Start</a>\n' +
    '    <a class="nav-link" href="' + prefix + 'about.html">About</a>\n' +
    "  </nav>\n" +
    "</header>\n" +
    '<main class="lesson-page" id="lesson-page">\n' +
    '  <p class="ep-label" id="ep-label">' + esc(L.label) + "</p>\n" +
    '  <h1 class="ep-title" id="ep-title">' + title + "</h1>\n" +
    '  <p class="ep-sub" id="ep-sub">' + esc(L.sub) + "</p>\n" +
    '  <p class="ep-uses" id="ep-uses">' + esc(L.uses) + "</p>\n" +
    renderBlocks(L) + "\n" +
    '  <div id="task-slot"></div>\n' +
    '  <nav class="lesson-next">\n' + nextNavHtml(L) + '\n  </nav>\n' +
    "  " + REPORT_HTML + "\n" +
    "</main>\n" +
    '<script type="module" src="' + prefix + 'js/site-header.js"></script>\n' +
    '<script type="module" src="' + prefix + 'js/hydrate-lesson.js"></script>\n' +
    '<script type="module" src="' + prefix + 'js/task.js"></script>\n' +
    '<div id="py-input-overlay">\n' +
    '  <span id="py-input-label"></span>\n' +
    '  <input type="text" id="py-input-field" autocomplete="off">\n' +
    '  <button id="py-input-submit" onclick="window.submitInput()">Enter</button>\n' +
    "</div>\n" +
    "</body>\n</html>\n";
}

function startPage() {
  return "<!DOCTYPE html>\n" +
    '<html lang="en">\n<head>\n' +
    '<meta charset="UTF-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    metaBlock("start.html", "Start here — Python for absolute beginners | " + SITE_NAME,
      "Who PyBlueprint is for, what it costs (nothing), and the questions people ask before starting. A free interactive Python course for absolute beginners.", "") + "\n" +
    courseJsonLd() + "\n" + faqJsonLd() + "\n" +
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
    '<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600&family=Fraunces:ital@1&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">\n' +
    '<link rel="stylesheet" href="css/site-header.css">\n' +
    '<link rel="stylesheet" href="css/lesson.css">\n' +
    '<link rel="stylesheet" href="css/curriculum.css">\n' +
    "</head>\n" +
    '<body>\n' +
    '<header class="site-header">\n' +
    '  <a class="wordmark" href="index.html"><img class="logo-mark" src="logo.svg" alt="">PyBlueprint</a>\n' +
    '  <nav class="header-nav">\n' +
    '    <a class="nav-link" href="index.html#curriculum">Lessons</a>\n' +
    '    <a class="nav-link" href="start.html">Start</a>\n' +
    '    <a class="nav-link" href="about.html">About</a>\n' +
    "  </nav>\n" +
    "</header>\n" +
    '<main class="lesson-page">\n' +
    '  <p class="ep-label">START HERE</p>\n' +
    '  <h1 class="ep-title">Python for absolute beginners. Completely free.</h1>\n' +
    '  <section class="who-for">\n' +
    "    <p>If you have never written a line of code, this is the course for you. No prior knowledge, no account, no ads, no credit card — just a browser. You will learn Python the modern way: by typing real code and running it in the page, one small idea at a time.</p>\n" +
    "    <p>By the end of the ten lessons you can write programs that ask questions, do maths, make decisions and format text — and you will sit a real 30-mark exam to prove it.</p>\n" +
    "  </section>\n" +
    faqHtml() + "\n" +
    "  " + REPORT_HTML + "\n" +
    "</main>\n" +
    '<script type="module" src="js/site-header.js"></script>\n' +
    "</body>\n</html>\n";
}

function curriculumHtml() {
  const rows = [];
  let examPlaced = false;
  for (const L of LESSONS) {
    rows.push('  <li><a class="ep-row available" href="' + esc(lessonUrl(L)) + '">\n' +
      '    <span class="ep-num">' + esc(L.label) + "</span>\n" +
      '    <span class="ep-title">' + esc(L.title) + '<span class="ep-desc">' + esc(L.sub) + "</span></span>\n" +
      '    <span class="ep-status">Start</span>\n' +
      "  </a></li>");
    if (L.id === "07" && EXAM_1) {
      rows.push('  <li><a class="ep-row available" href="exam.html"><span class="ep-num">EXAM 01</span><span class="ep-title">Exam 1<span class="ep-desc">Lessons 1 to 7. 30 marks.</span></span><span class="ep-status">Start</span></a></li>');
      examPlaced = true;
    }
  }
  if (!examPlaced && EXAM_1) {
    rows.push('  <li><a class="ep-row available" href="exam.html"><span class="ep-num">EXAM 01</span><span class="ep-title">Exam 1<span class="ep-desc">Lessons 1 to 7. 30 marks.</span></span><span class="ep-status">Start</span></a></li>');
  }
  rows.push('  <li><span class="ep-row locked">\n' +
    '    <span class="ep-num">SOON</span>\n' +
    '    <span class="ep-title">Lists, loops and functions<span class="ep-desc">Part 2. Coming after launch.</span></span>\n' +
    '    <span class="ep-status">Soon</span>\n' +
    "  </span></li>");
  return '<ul class="ep-list">\n' + rows.join("\n") + "\n</ul>";
}

function replaceMeta(html, block) {
  const start = "<!-- META:START -->";
  const end = "<!-- META:END -->";
  const wrapped = start + "\n" + block + "\n" + end;
  if (html.includes(start) && html.includes(end)) {
    return html.replace(new RegExp(start + "[\\s\\S]*?" + end), wrapped);
  }
  let out = html.replace(/[ \t]*<meta name="description"[^>]*>\r?\n?/i, "");
  return out.replace(/[ \t]*<title>[\s\S]*?<\/title>/i, wrapped);
}

function replaceCurriculum(html) {
  const start = "<!-- CURRICULUM:START -->";
  const end = "<!-- CURRICULUM:END -->";
  const wrapped = start + "\n" + curriculumHtml() + "\n" + end;
  if (html.includes(start) && html.includes(end)) {
    return html.replace(new RegExp(start + "[\\s\\S]*?" + end), wrapped);
  }
  return html.replace(/<ul class="ep-list">[\s\S]*?<\/ul>/, wrapped);
}

function ensureReport(html, mode) {
  if (html.includes('<div id="report-slot"></div>')) {
    return html.replace('<div id="report-slot"></div>', REPORT_HTML);
  }
  if (html.includes('id="report-slot"')) return html;
  if (mode === "index") {
    const end = "<!-- CURRICULUM:END -->";
    const i = html.indexOf(end);
    if (i < 0) return html;
    const close = html.indexOf("</section>", i);
    if (close < 0) return html;
    const at = close + "</section>".length;
    return html.slice(0, at) + "\n" + REPORT_HTML + html.slice(at);
  }
  const i = html.lastIndexOf("</main>");
  if (i < 0) return html;
  return html.slice(0, i) + REPORT_HTML + "\n" + html.slice(i);
}

function crcTable() {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
}
const CRC_TABLE = crcTable();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

function makeOgPng() {
  const width = 1200;
  const height = 630;
  const rowBytes = width * 3 + 1;
  const raw = Buffer.alloc(rowBytes * height);
  const bg = [0x0a, 0x0e, 0x14];
  const bar = [0x3d, 0xff, 0x9a];
  const frame = [0x2f, 0x6b, 0xff];
  for (let y = 0; y < height; y++) {
    const rowStart = y * rowBytes;
    raw[rowStart] = 0;
    for (let x = 0; x < width; x++) {
      let c = bg;
      if (x < 2 || x >= width - 2 || y < 2 || y >= height - 2) c = frame;
      if (x < 24) c = bar;
      const p = rowStart + 1 + x * 3;
      raw[p] = c[0];
      raw[p + 1] = c[1];
      raw[p + 2] = c[2];
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  return Buffer.concat([
    signature,
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0))
  ]);
}

export function buildAll() {
  fs.mkdirSync(LESSONS_DIR, { recursive: true });

  const urls = {};
  for (const L of LESSONS) {
    urls[L.id] = lessonUrl(L);
    fs.writeFileSync(path.join(LESSONS_DIR, L.id + "-" + slug(L.title) + ".html"), lessonPage(L), "utf8");
  }

  fs.writeFileSync(path.join(ROOT, "js", "lesson-urls.js"),
    "export const LESSON_URLS = {\n" +
    LESSONS.map((L) => "  " + JSON.stringify(L.id) + ": " + JSON.stringify(urls[L.id])).join(",\n") +
    "\n};\n", "utf8");

  const today = new Date().toISOString().slice(0, 10);
  const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    "  <url><loc>" + esc(SITE_URL + "/") + "</loc><lastmod>" + today + "</lastmod></url>"];
  if (EXAM_1) sitemap.push("  <url><loc>" + esc(SITE_URL + "/exam.html") + "</loc><lastmod>" + today + "</lastmod></url>");
  sitemap.push("  <url><loc>" + esc(SITE_URL + "/about.html") + "</loc><lastmod>" + today + "</lastmod></url>");
  sitemap.push("  <url><loc>" + esc(SITE_URL + "/start.html") + "</loc><lastmod>" + today + "</lastmod></url>");
  for (const L of LESSONS) {
    sitemap.push("  <url><loc>" + esc(SITE_URL + "/" + lessonUrl(L)) + "</loc><lastmod>" + today + "</lastmod></url>");
  }
  sitemap.push("</urlset>", "");
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap.join("\n"), "utf8");

  fs.writeFileSync(path.join(ROOT, "robots.txt"),
    "User-agent: *\nAllow: /\nSitemap: " + SITE_URL + "/sitemap.xml\n", "utf8");

  fs.writeFileSync(path.join(ROOT, "og.png"), makeOgPng());

  const indexPath = path.join(ROOT, "index.html");
  let index = fs.readFileSync(indexPath, "utf8");
  index = replaceMeta(index, metaBlock("", "PyBlueprint — Learn modern Python from zero",
    "A free, visual Python course for absolute beginners. Every bracket, quote and comma explained. No accounts, no ads.", ""));
  index = replaceCurriculum(index);
  index = ensureReport(index, "index");
  fs.writeFileSync(indexPath, index, "utf8");

  fs.writeFileSync(path.join(ROOT, "start.html"), startPage(), "utf8");

  const examPath = path.join(ROOT, "exam.html");
  let exam = fs.readFileSync(examPath, "utf8");
  exam = replaceMeta(exam, metaBlock("exam.html", "Exam 1 — Lessons 1 to 7 | PyBlueprint",
    EXAM_1 && EXAM_1.sub ? EXAM_1.sub : "Test what you learned in Lessons 1 to 7.", ""));
  exam = ensureReport(exam, "exam");
  fs.writeFileSync(examPath, exam, "utf8");

  const aboutPath = path.join(ROOT, "about.html");
  let about = fs.readFileSync(aboutPath, "utf8");
  about = replaceMeta(about, metaBlock("about.html", "About — Almost Nobody | " + SITE_NAME,
    "Why this free Python course exists, who makes it, and what is coming next.", ""));
  about = ensureReport(about, "exam");
  fs.writeFileSync(aboutPath, about, "utf8");

  const firstUrl = LESSONS.length ? lessonUrl(LESSONS[0]) : "";
  fs.writeFileSync(path.join(ROOT, "lesson.html"),
    "<!DOCTYPE html>\n" +
    '<html lang="en">\n<head>\n' +
    '<meta charset="UTF-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    "<title>PyBlueprint — Lessons</title>\n" +
    '<link rel="icon" type="image/svg+xml" href="logo.svg">\n' +
    '<meta http-equiv="refresh" content="3; url=' + esc(firstUrl || "index.html#curriculum") + '">\n' +
    "</head>\n" +
    "<body>\n" +
    "<p>Redirecting…</p>\n" +
    '<script type="module">\n' +
    'import { LESSON_URLS } from "./js/lesson-urls.js";\n' +
    'const id = (location.hash || "").slice(1);\n' +
    'location.replace(LESSON_URLS[id] || ' + JSON.stringify(firstUrl || "index.html#curriculum") + ");\n" +
    "</script>\n" +
    "</body>\n</html>\n", "utf8");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  buildAll();
  console.log("build ok");
}
