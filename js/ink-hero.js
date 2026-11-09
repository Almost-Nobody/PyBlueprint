// ink-hero.js — wires the hero: cycling serif word, buttons, faces, sculpture.
import { createSculpture } from "./ink-sculpture.js";

const WORDS = ["Modern Way", "Right Way", "Free Way"]; // edit freely; serif line cycles these
const CYCLE_MS = 3600, SWAP_MS = 420;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const wordEl = document.getElementById("ih-word");
if (wordEl && WORDS.length > 1 && !reduced) {
  let ix = 0;
  setInterval(() => {
    wordEl.classList.add("ih-word-out");
    setTimeout(() => {
      ix = (ix + 1) % WORDS.length;
      wordEl.textContent = WORDS[ix];
      wordEl.classList.remove("ih-word-out");
      wordEl.style.animation = "none"; void wordEl.offsetWidth; wordEl.style.animation = "";
    }, SWAP_MS);
  }, CYCLE_MS);
}

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
document.getElementById("ih-primary")?.addEventListener("click", () => { location.href = "lesson.html#01"; });
document.getElementById("ih-secondary")?.addEventListener("click", () => go("blueprint"));

// drawn greyscale faces (port of the template's Portrait SVGs)
const PORTRAITS = [
  {hair:"short",beard:true,glasses:false,skin:"#b9b4ae",hairC:"#2b2a29",shirt:"#3a3a3a",bg:"#d9d6d2"},
  {hair:"long",beard:false,glasses:false,skin:"#d6d0c9",hairC:"#8d7f6c",shirt:"#7b7b7b",bg:"#e6e3df"},
  {hair:"buzz",beard:false,glasses:true,skin:"#a7a19a",hairC:"#3d3c3a",shirt:"#1f1f1f",bg:"#cfcfcf"},
  {hair:"bun",beard:false,glasses:true,skin:"#9a8f84",hairC:"#1e1d1c",shirt:"#5a5a5a",bg:"#dedbd6"},
];
function portraitSVG(i, size) {
  const p = PORTRAITS[i % PORTRAITS.length], id = "ihpt" + i;
  let back = "", front = "";
  if (p.hair === "short") front = `<path d="M21 25c0-9 5-13 11-13s11 4 11 13c-2-4-6-6-11-6s-9 2-11 6z" fill="${p.hairC}"/>`;
  if (p.hair === "long") { back = `<path d="M18 30c0-12 6-19 14-19s14 7 14 19v20H18z" fill="${p.hairC}"/>`; front = `<path d="M21 27c0-10 5-15 11-15s11 5 11 15c-3-6-8-8-14-7-3 .5-6 3-8 7z" fill="${p.hairC}"/>`; }
  if (p.hair === "buzz") front = `<path d="M21.5 24c.5-8 5-11.5 10.5-11.5S42 16 42.5 24c-3-3-6.5-4-10.5-4s-7.5 1-10.5 4z" fill="${p.hairC}" opacity=".85"/>`;
  if (p.hair === "bun") front = `<circle cx="32" cy="11" r="6" fill="${p.hairC}"/><path d="M21 26c0-10 5-14 11-14s11 4 11 14c-2-5-6-7.5-11-7.5S23 21 21 26z" fill="${p.hairC}"/>`;
  const beard = p.beard ? `<path d="M21.5 30c1 9 5 12 10.5 12s9.5-3 10.5-12c-2 4-5 5-10.5 5s-8.5-1-10.5-5z" fill="${p.hairC}" opacity=".9"/>` : "";
  const glasses = p.glasses ? `<g fill="none" stroke="#1a1a1a" stroke-width="1.1"><circle cx="27.5" cy="28" r="3.6"/><circle cx="36.5" cy="28" r="3.6"/><path d="M31.1 28h1.8"/></g>` : "";
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.bg}"/><stop offset="1" stop-color="#9d9a96"/></linearGradient></defs><rect width="64" height="64" fill="url(#${id})"/>${back}<path d="M8 64c2-12 12-18 24-18s22 6 24 18z" fill="${p.shirt}"/><rect x="27.5" y="36" width="9" height="11" rx="3" fill="${p.skin}"/><path d="M27.5 44c3 2.5 6 2.5 9 0v3h-9z" fill="#000" opacity=".12"/><ellipse cx="32" cy="28" rx="11" ry="13" fill="${p.skin}"/>${front}${beard}<circle cx="27.5" cy="28" r="1.2" fill="#1a1a1a"/><circle cx="36.5" cy="28" r="1.2" fill="#1a1a1a"/>${glasses}<path d="M29 34.5c1.8 1.2 4.2 1.2 6 0" fill="none" stroke="#1a1a1a" stroke-width="1" stroke-linecap="round" opacity=".7"/></svg>`;
}
const facesEl = document.getElementById("ih-faces");
if (facesEl) facesEl.innerHTML = [0, 1, 2, 3].map(i => portraitSVG(i, 24)).join("");

createSculpture(document.getElementById("ih-canvas"), {
  ink: "#e8e8e8",
  background: "#0d0d0d",
  seed: 7,
  headingEl: document.getElementById("ih-heading"),
  seedEl: document.getElementById("ih-seed"),
});
