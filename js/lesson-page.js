import { LESSONS } from "./data/lessons.js";
const id = (location.hash || "#01").slice(1);
const L = LESSONS.find((l) => l.id === id) || LESSONS[0];
document.title = L.label + " — " + L.title + " · PyBlueprint";
document.getElementById("ep-label").textContent = L.label;
const titleEl = document.getElementById("ep-title");
if (L.titleIsCode) { const c = document.createElement("code"); c.textContent = L.title; titleEl.appendChild(c); }
else { titleEl.textContent = L.title; }
document.getElementById("ep-sub").textContent = L.sub;
document.getElementById("ep-uses").textContent = L.uses;
function renderBlueprint(bp) {
  const box = document.createElement("div"); box.className = "bp-box";
  const label = document.createElement("p"); label.className = "bp-label";
  label.textContent = "BLUEPRINT · TAP OR HOVER EACH PIECE";
  const container = document.createElement("div"); container.className = "bp-container";
  const note = document.createElement("p"); note.className = "bp-note";
  note.textContent = bp.intro || "Tap or hover each piece to see what it does.";
  let line = document.createElement("div"); line.className = "bp-line";
  bp.code.forEach((piece) => {
    if (piece.kind === "break") { container.appendChild(line); line = document.createElement("div"); line.className = "bp-line"; return; }
    const s = document.createElement("button");
    s.className = "bp-token bp-" + piece.kind;
    s.textContent = piece.t;
    s.addEventListener("mouseenter", () => { note.textContent = piece.note; s.classList.add("on"); });
    s.addEventListener("mouseleave", () => s.classList.remove("on"));
    s.addEventListener("click", () => { note.textContent = piece.note; });
    line.appendChild(s);
  });
  container.appendChild(line);
  box.appendChild(label); box.appendChild(container); box.appendChild(note);
  return box;
}
function renderSection(sec) {
  const d = document.createElement("section"); d.className = "sec";
  let html = '<p class="sec-num">' + sec.num + '</p><h3>' + sec.title + '</h3><p>' + sec.body + '</p>';
  if (sec.code) html += '<div class="code-line">' + sec.code + '</div>';
  if (sec.oldnew) html += '<div class="oldnew"><div class="old"><span class="tag">OLD HABIT</span>' + sec.oldnew.old + '</div><div class="new"><span class="tag">MODERN</span>' + sec.oldnew.new + '</div></div>';
  d.innerHTML = html;
  return d;
}
const flow = document.getElementById("sections-slot");
const blocks = L.blocks || [];
if (blocks.length) {
  blocks.forEach((b) => flow.appendChild(b.type === "blueprint" ? renderBlueprint(b) : renderSection(b)));
} else {
  if (L.blueprint) flow.appendChild(renderBlueprint(L.blueprint));
  (L.sections || []).forEach((s) => flow.appendChild(renderSection(s)));
}
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
document.querySelectorAll(".sec").forEach((s) => io.observe(s));
