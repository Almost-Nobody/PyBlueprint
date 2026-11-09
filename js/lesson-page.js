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
const bp = document.getElementById("blueprint-slot");
const bpBox = document.createElement("div"); bpBox.className = "bp-box";
const bpLine = document.createElement("div"); bpLine.className = "bp-line";
const note = document.createElement("p"); note.className = "bp-note";
note.textContent = "Tap or hover each piece to see what it does.";
L.blueprint.code.forEach((piece) => {
  const s = document.createElement("button");
  s.className = "bp-token bp-" + piece.kind;
  s.textContent = piece.t;
  s.addEventListener("mouseenter", () => { note.textContent = piece.note; s.classList.add("on"); });
  s.addEventListener("mouseleave", () => s.classList.remove("on"));
  s.addEventListener("click", () => { note.textContent = piece.note; });
  bpLine.appendChild(s);
});
bpBox.appendChild(bpLine); bpBox.appendChild(note); bp.appendChild(bpBox);
const slot = document.getElementById("sections-slot");
L.sections.forEach((sec) => {
  const d = document.createElement("section"); d.className = "sec";
  let html = '<p class="sec-num">' + sec.num + '</p><h3>' + sec.title + '</h3><p>' + sec.body + '</p>';
  if (sec.code) html += '<div class="code-line">' + sec.code + '</div>';
  if (sec.oldnew) html += '<div class="oldnew"><div class="old"><span class="tag">OLD HABIT</span>' + sec.oldnew.old + '</div><div class="new"><span class="tag">MODERN</span>' + sec.oldnew.new + '</div></div>';
  d.innerHTML = html;
  slot.appendChild(d);
});
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
document.querySelectorAll(".sec").forEach((s) => io.observe(s));
