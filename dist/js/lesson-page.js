import { LESSONS } from "./data/lessons.js";
const id = (location.hash || "#01").slice(1);
const L = LESSONS.find((l) => l.id === id);
window.addEventListener("hashchange", () => location.reload());
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);
if (!L) {
  document.title = "Coming soon · PyBlueprint";
  document.getElementById("ep-label").textContent = "LESSON " + id;
  document.getElementById("ep-title").textContent = "Coming soon";
  document.getElementById("ep-sub").textContent = "This lesson is still being written. The ink is not dry yet.";
  document.getElementById("ep-uses").textContent = "";
}
if (L) {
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
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function renderSection(sec) {
    const d = document.createElement("section"); d.className = "sec";
    let html = '<p class="sec-num">' + esc(sec.num) + '</p><h3>' + esc(sec.title) + '</h3><p>' + esc(sec.body) + '</p>';
    if (sec.code) html += '<div class="code-line"><span class="code-tag">INPUT</span>' + esc(sec.code) + '</div>';
    if (sec.out) html += '<div class="code-out"><span class="code-out-tag">OUTPUT</span>' + esc(sec.out) + '</div>';
    if (sec.tip) html += '<div class="tip"><span class="tip-tag">TIP</span>' + esc(sec.tip) + '</div>';
    if (sec.metaphor) html += '<div class="metaphor"><span class="metaphor-tag">METAPHOR</span>' + esc(sec.metaphor) + '</div>';
    if (sec.oldnew) html += '<div class="oldnew"><div class="old"><span class="tag">' + esc(sec.oldnew.oldLabel || "OLD HABIT") + '</span>' + esc(sec.oldnew.old) + '</div><div class="new"><span class="tag">' + esc(sec.oldnew.newLabel || "MODERN") + '</span>' + esc(sec.oldnew.new) + '</div></div>';
    d.innerHTML = html;
    return d;
  }
  function renderQuiz(quiz) {
    const d = document.createElement("section"); d.className = "sec";
    d.innerHTML = '<p class="sec-num">' + quiz.num + '</p><h3>' + quiz.title + '</h3><p>' + quiz.question + '</p>';
    const opts = document.createElement("div"); opts.className = "quiz-options";
    const msg = document.createElement("p"); msg.className = "quiz-msg"; msg.hidden = true;
    quiz.options.forEach((opt) => {
      const b = document.createElement("button");
      b.className = "quiz-opt";
      b.type = "button";
      b.textContent = opt.code;
      b.addEventListener("click", () => {
        msg.hidden = false;
        if (opt.correct) {
          msg.className = "quiz-msg quiz-right";
          msg.textContent = quiz.right;
          opts.querySelectorAll("button").forEach((x) => { x.disabled = true; });
        } else {
          msg.className = "quiz-msg quiz-wrong";
          msg.textContent = quiz.wrong;
        }
      });
      opts.appendChild(b);
    });
    d.appendChild(opts); d.appendChild(msg);
    return d;
  }
  function renderVarbox(vb) {
    const d = document.createElement("section"); d.className = "sec";
    const wrap = document.createElement("div"); wrap.className = "varbox";
    const label = document.createElement("span"); label.className = "varbox-label"; label.textContent = vb.label;
    const value = document.createElement("span"); value.className = "varbox-value"; value.textContent = "(empty box)";
    wrap.append(label, value);
    const codeEl = document.createElement("div"); codeEl.className = "code-line";
    const tag = document.createElement("span"); tag.className = "code-tag"; tag.textContent = "INPUT";
    const codeText = document.createElement("span"); codeText.textContent = "(nothing run yet)";
    codeEl.append(tag, codeText);
    const btn = document.createElement("button"); btn.className = "btn-run"; btn.type = "button"; btn.textContent = "Run next line";
    let i = 0;
    btn.addEventListener("click", () => {
      if (i >= vb.steps.length) { i = 0; value.textContent = "(empty box)"; codeText.textContent = "(nothing run yet)"; btn.textContent = "Run next line"; return; }
      const s = vb.steps[i];
      codeText.textContent = s.code;
      value.textContent = s.value;
      i += 1;
      btn.textContent = i >= vb.steps.length ? "Reset" : "Run next line";
    });
    d.append(wrap, codeEl, btn);
    return d;
  }
  function renderLetterrow(lr) {
    const d = document.createElement("section"); d.className = "sec";
    const tag = document.createElement("p"); tag.className = "bp-label"; tag.textContent = "EVERY CHARACTER HAS A POSITION";
    const row = document.createElement("div"); row.className = "letterrow";
    const word = lr.word;
    for (let i = 0; i < word.length; i++) {
      const cell = document.createElement("div"); cell.className = "lr-cell";
      const ch = document.createElement("span"); ch.className = "lr-ch"; ch.textContent = word[i];
      const pos = document.createElement("span"); pos.className = "lr-pos"; pos.textContent = String(i);
      const neg = document.createElement("span"); neg.className = "lr-neg"; neg.textContent = String(i - word.length);
      cell.append(ch, pos, neg);
      row.appendChild(cell);
    }
    d.appendChild(tag); d.appendChild(row);
    return d;
  }
  const flow = document.getElementById("sections-slot");
  const blocks = L.blocks || [];
  if (blocks.length) {
    blocks.forEach((b) => {
      if (b.type === "blueprint") flow.appendChild(renderBlueprint(b));
      else if (b.type === "quiz") flow.appendChild(renderQuiz(b));
      else if (b.type === "varbox") flow.appendChild(renderVarbox(b));
      else if (b.type === "letterrow") flow.appendChild(renderLetterrow(b));
      else flow.appendChild(renderSection(b));
    });
  } else {
    if (L.blueprint) flow.appendChild(renderBlueprint(L.blueprint));
    (L.sections || []).forEach((s) => flow.appendChild(renderSection(s)));
  }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
  document.querySelectorAll(".sec").forEach((s) => io.observe(s));
}
