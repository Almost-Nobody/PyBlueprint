import { runPython } from "./exam-runner.js";
import { LESSON_URLS } from "./lesson-urls.js";

const KEY = "pybp_exam1";
const BASE = location.pathname.includes("/lessons/") ? "../" : "";
const root = document.getElementById("exam-root");

const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function normalize(text) {
  const s = String(text == null ? "" : text).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const lines = s.split("\n").map((l) => l.replace(/\s+$/g, ""));
  while (lines.length && lines[0].trim() === "") lines.shift();
  while (lines.length && lines[lines.length - 1].trim() === "") lines.pop();
  return lines;
}
function outLines(text, words) {
  const lines = normalize(text);
  const list = (Array.isArray(words) && words.length ? words : ["error", "typeerror"]).map((w) => String(w).trim().toLowerCase());
  if (lines.length) {
    const last = lines[lines.length - 1].trim().toLowerCase();
    if (list.includes(last)) lines[lines.length - 1] = "error";
  }
  return lines;
}
function eqOut(a, b, words) {
  return JSON.stringify(outLines(a, words)) === JSON.stringify(outLines(b, words));
}

const S = { answers: {}, hearts: null, attempts: 0, projectLocked: false, projectMarks: 0, submitted: false };
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const o = JSON.parse(raw);
    if (!o || typeof o !== "object") return;
    if (o.answers && typeof o.answers === "object") S.answers = o.answers;
    if (typeof o.hearts === "number") S.hearts = o.hearts;
    if (typeof o.attempts === "number") S.attempts = o.attempts;
    if (typeof o.projectLocked === "boolean") S.projectLocked = o.projectLocked;
    if (typeof o.projectMarks === "number") S.projectMarks = o.projectMarks;
    if (typeof o.submitted === "boolean") S.submitted = o.submitted;
  } catch (e) {}
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}

let E, P, parts, TOTAL, DECLARED, projUI = null;

function optText(o) {
  if (typeof o === "string") return o;
  if (o && typeof o === "object") return o.code ?? o.text ?? o.label ?? String(o);
  return String(o);
}
function qMarks(q) { return typeof q.marks === "number" ? q.marks : 1; }
function qPrompt(q) { return q.prompt ?? q.question ?? ""; }
function qExplain(q) { return q.explain ?? q.explanation ?? q.why ?? ""; }
function bExpected(q) { return q.answer ?? q.expectedOutput ?? q.expected ?? ""; }
function testsOf(q) {
  if (Array.isArray(q.tests) && q.tests.length) return q.tests;
  if (q.expectedOutput !== undefined || q.expected !== undefined) return [{ inputs: q.inputs || [], expected: q.expectedOutput ?? q.expected }];
  return [];
}
function correctIndex(q) {
  if (typeof q.answer === "number") return q.answer;
  if (typeof q.answer === "string") {
    const opts = q.options || q.choices || [];
    const i = opts.findIndex((o) => optText(o) === q.answer);
    if (i >= 0) return i;
  }
  return -1;
}
function sourceOk(code, o) {
  if (!o) return true;
  if (Array.isArray(o.mustInclude)) for (const n of o.mustInclude) if (!code.includes(n)) return false;
  if (Array.isArray(o.mustNotInclude)) for (const n of o.mustNotInclude) if (code.includes(n)) return false;
  if (Array.isArray(o.mustMatch)) for (const re of o.mustMatch) { try { if (!new RegExp(re).test(code)) return false; } catch (e) { return false; } }
  return true;
}
function fillTemplate(s, map) {
  return String(s == null ? "" : s).replace(/\{(\w+)\}/g, (m, k) => (k in map ? String(map[k]) : m));
}
function marksSum() {
  let n = 0;
  for (const p of parts) for (const q of p.questions) n += qMarks(q);
  const arr = Array.isArray(P.marksByAttempt) && P.marksByAttempt.length ? P.marksByAttempt : [0];
  const maxP = Math.max(...arr);
  return n + (isFinite(maxP) ? maxP : 0);
}

function codeLine(text) {
  const d = el("div", "code-line");
  d.appendChild(el("span", "code-tag", "INPUT"));
  d.appendChild(document.createTextNode(String(text)));
  return d;
}
function qHead(q) {
  const head = el("div", "q-head");
  head.appendChild(el("span", "q-id", q.id || ""));
  head.appendChild(el("p", "q-prompt", qPrompt(q)));
  return head;
}
function partSection(part) {
  const sec = el("section", "exam-part");
  const head = el("div", "part-head");
  head.appendChild(el("p", "part-id", part.id || ""));
  head.appendChild(el("h2", "part-title", part.title || ""));
  const marks = part.questions ? part.questions.reduce((a, q) => a + qMarks(q), 0) : 0;
  head.appendChild(el("span", "part-marks", marks + " MARKS"));
  sec.appendChild(head);
  if (part.note) sec.appendChild(el("p", "part-note", part.note));
  return sec;
}

function renderIntro() {
  const sec = el("section", "exam-intro");
  sec.appendChild(el("p", "exam-label", E.label || "EXAM 01"));
  sec.appendChild(el("h1", "exam-title", E.title || "Exam 1"));
  if (typeof E.intro === "string" && E.intro) {
    sec.appendChild(el("p", "exam-lede", E.intro));
  } else if (E.intro && typeof E.intro === "object") {
    if (E.intro.heading) sec.appendChild(el("p", "exam-lede", E.intro.heading));
    if (E.intro.body) sec.appendChild(el("p", "exam-lede", E.intro.body));
  }
  if (E.instructions) {
    const items = Array.isArray(E.instructions) ? E.instructions : [E.instructions];
    const ol = el("ol", "exam-rules");
    for (const it of items) ol.appendChild(el("li", "", typeof it === "string" ? it : (it && (it.text || it.body)) || ""));
    sec.appendChild(ol);
  }
  return sec;
}

function renderMcq(part) {
  const sec = partSection(part);
  for (const q of part.questions) {
    const box = el("div", "q-block");
    box.appendChild(qHead(q));
    if (q.code) box.appendChild(codeLine(q.code));
    const list = el("div", "mcq-list");
    const opts = q.options || q.choices || [];
    opts.forEach((o, i) => {
      const label = el("label", "mcq-opt");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "q_" + q.id;
      input.value = String(i);
      input.checked = S.answers[q.id] === i;
      input.addEventListener("change", () => { S.answers[q.id] = i; save(); });
      label.append(input, el("code", "", optText(o)));
      list.appendChild(label);
    });
    box.appendChild(list);
    sec.appendChild(box);
  }
  return sec;
}

function renderPredict(part) {
  const sec = partSection(part);
  for (const q of part.questions) {
    const box = el("div", "q-block");
    box.appendChild(qHead(q));
    if (q.code) box.appendChild(codeLine(q.code));
    const ta = el("textarea", "editor predict-area");
    ta.rows = 4; ta.spellcheck = false;
    ta.value = typeof S.answers[q.id] === "string" ? S.answers[q.id] : "";
    ta.addEventListener("input", () => { S.answers[q.id] = ta.value; save(); });
    box.appendChild(ta);
    sec.appendChild(box);
  }
  return sec;
}

function renderFix(part) {
  const sec = partSection(part);
  for (const q of part.questions) {
    const box = el("div", "q-block");
    box.appendChild(qHead(q));
    if (q.code) box.appendChild(codeLine(q.code));
    const ta = el("textarea", "editor");
    ta.rows = 5; ta.spellcheck = false;
    ta.value = typeof S.answers[q.id] === "string" ? S.answers[q.id] : (q.starter || "");
    ta.addEventListener("input", () => { S.answers[q.id] = ta.value; save(); });
    const btn = el("button", "btn-run", "Run");
    btn.type = "button";
    const out = el("pre", "out", "");
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      out.textContent = "running…";
      out.classList.remove("err");
      const t = testsOf(q)[0];
      const r = await runPython(ta.value, (t && t.inputs) || q.inputs || []);
      out.textContent = r.error ? r.error : (r.stdout || "(no output)");
      out.classList.toggle("err", !!r.error);
      btn.disabled = false;
    });
    box.append(ta, btn);
    const first = testsOf(q)[0];
    if (first && Array.isArray(first.inputs) && first.inputs.length) {
      box.appendChild(el("p", "run-note", "Run types these answers for you: " + first.inputs.join(", ")));
    }
    box.appendChild(out);
    sec.appendChild(box);
  }
  return sec;
}

function renderGaps(part) {
  const sec = partSection(part);
  for (const q of part.questions) {
    const box = el("div", "q-block");
    box.appendChild(qHead(q));
    const pre = el("pre", "code-line gap-code");
    const segs = String(q.code || "").split("____");
    const saved = Array.isArray(S.answers[q.id]) ? S.answers[q.id] : [];
    segs.forEach((seg, i) => {
      pre.appendChild(document.createTextNode(seg));
      if (i < segs.length - 1) {
        const inp = document.createElement("input");
        inp.type = "text";
        inp.className = "gap-input";
        inp.autocomplete = "off";
        inp.value = typeof saved[i] === "string" ? saved[i] : "";
        inp.addEventListener("input", () => {
          const arr = Array.isArray(S.answers[q.id]) ? S.answers[q.id].slice() : [];
          arr[i] = inp.value;
          S.answers[q.id] = arr;
          save();
        });
        pre.appendChild(inp);
      }
    });
    box.appendChild(pre);
    sec.appendChild(box);
  }
  return sec;
}

function renderAttempts(el, left, total) {
  el.setAttribute("aria-label", left + " of " + total + " attempts left");
  el.querySelector(".attempts__pips").innerHTML = Array.from({ length: total }, (_, i) => '<i class="pip' + (i >= left ? " pip--used" : "") + '"></i>').join("");
  el.querySelector(".attempts__count").textContent = left + " / " + total;
}
function lockProject() {
  if (!projUI) return;
  projUI.ta.disabled = true;
  projUI.run.disabled = true;
  projUI.check.disabled = true;
}

function renderProject() {
  const sec = el("section", "exam-part");
  const head = el("div", "part-head");
  head.appendChild(el("p", "part-id", P.id || ""));
  head.appendChild(el("h2", "part-title", P.title || ""));
  const arr = Array.isArray(P.marksByAttempt) && P.marksByAttempt.length ? P.marksByAttempt : [0];
  head.appendChild(el("span", "part-marks", Math.max(...arr) + " MARKS"));
  sec.appendChild(head);
  if (P.prompt) sec.appendChild(el("p", "part-note", P.prompt));
  if (Array.isArray(P.exampleInputs) && P.exampleInputs.length) {
    sec.appendChild(el("p", "run-note", "Answers typed: " + P.exampleInputs.join(", ")));
  }
  if (P.exampleOutput) {
    const exOut = el("div", "code-line");
    exOut.appendChild(el("span", "code-tag", "OUTPUT"));
    exOut.appendChild(document.createTextNode(String(P.exampleOutput)));
    sec.appendChild(exOut);
  }

  const ta = el("textarea", "editor");
  ta.rows = 9; ta.spellcheck = false;
  ta.value = typeof S.answers.E === "string" ? S.answers.E : "";
  ta.addEventListener("input", () => { S.answers.E = ta.value; save(); });

  const run = el("button", "btn-run", "Run");
  run.type = "button";
  const check = el("button", "btn-run", "Check");
  check.type = "button";
  const out = el("pre", "out", "");
  const attemptsEl = document.createElement("div");
  attemptsEl.className = "attempts";
  attemptsEl.setAttribute("role", "img");
  attemptsEl.innerHTML = '<span class="attempts__label">Attempts left</span><span class="attempts__pips"></span><span class="attempts__count"></span>';
  const fb = el("pre", "out", "");

  run.addEventListener("click", async () => {
    run.disabled = true;
    out.textContent = "running…";
    out.classList.remove("err");
    const r = await runPython(ta.value, (P.visibleTest && P.visibleTest.inputs) || []);
    out.textContent = r.error ? r.error : (r.stdout || "(no output)");
    out.classList.toggle("err", !!r.error);
    run.disabled = false;
  });
  check.addEventListener("click", () => checkProject(ta, fb, attemptsEl));

  sec.append(ta, run, check);
  if (P.visibleTest && Array.isArray(P.visibleTest.inputs) && P.visibleTest.inputs.length) {
    sec.appendChild(el("p", "run-note", "Run types these answers for you: " + P.visibleTest.inputs.join(", ")));
    sec.appendChild(el("p", "run-note", "Check also tries other numbers, so your program must work for any values."));
  }
  sec.append(out, attemptsEl, fb);
  projUI = { ta, run, check, fb, hearts: attemptsEl };
  renderAttempts(attemptsEl, S.hearts, 3);
  if (S.projectLocked) lockProject();
  return sec;
}

async function checkProject(ta, fb, attemptsEl) {
  if (S.projectLocked) return;
  const code = ta.value;
  S.answers.E = code;
  S.attempts += 1;
  save();

  const fail = (msg) => {
    S.hearts -= 1;
    let text = msg;
    if (S.hearts <= 0) {
      S.hearts = 0;
      S.projectLocked = true;
      S.projectMarks = 0;
      text = (P.feedback && P.feedback.noHearts) || msg;
      lockProject();
    }
    renderAttempts(attemptsEl, S.hearts, 3);
    fb.textContent = text;
    fb.classList.add("err");
    fb.classList.remove("win");
    save();
  };

  const vis = P.visibleTest || { inputs: [], expected: "" };
  const r = await runPython(code, vis.inputs || []);
  if (r.error) { fail(r.error + "\n" + ((P.feedback && P.feedback.runtimeError) || "")); return; }
  if (!eqOut(r.stdout, vis.expected, P.errorWords)) {
    fail(fillTemplate((P.feedback && P.feedback.visibleMismatch) || "", {
      inputs: (vis.inputs || []).join(", "),
      expected: vis.expected,
      actual: r.stdout
    }));
    return;
  }
  for (const h of P.hiddenTests || []) {
    const hr = await runPython(code, h.inputs || []);
    if (hr.error || !eqOut(hr.stdout, h.expected, P.errorWords)) { fail((P.feedback && P.feedback.hiddenMismatch) || ""); return; }
  }
  if (!sourceOk(code, P)) { fail((P.feedback && P.feedback.sourceMissing) || ""); return; }

  S.projectLocked = true;
  const arr = Array.isArray(P.marksByAttempt) && P.marksByAttempt.length ? P.marksByAttempt : [0];
  S.projectMarks = arr[Math.min(S.attempts - 1, arr.length - 1)];
  lockProject();
  fb.textContent = (P.feedback && P.feedback.success) || "Passed.";
  fb.classList.remove("err");
  fb.classList.add("win");
  save();
}

async function markAll() {
  const rows = [];
  let total = 0;
  const A = parts[0], B = parts[1], C = parts[2], D = parts[3];

  for (const q of (A ? A.questions : [])) {
    const chosen = S.answers[q.id];
    const ci = correctIndex(q);
    const ok = typeof chosen === "number" && chosen === ci;
    if (ok) total += qMarks(q);
    const opts = q.options || q.choices || [];
    rows.push({ q, ok, your: typeof chosen === "number" && opts[chosen] !== undefined ? optText(opts[chosen]) : "(no answer)", correct: opts[ci] !== undefined ? optText(opts[ci]) : "", explain: qExplain(q), lesson: q.lesson });
  }
  for (const q of (B ? B.questions : [])) {
    const ans = typeof S.answers[q.id] === "string" ? S.answers[q.id] : "";
    const ok = eqOut(ans, bExpected(q), q.errorWords);
    if (ok) total += qMarks(q);
    rows.push({ q, ok, your: ans || "(no answer)", correct: bExpected(q), explain: qExplain(q), lesson: q.lesson });
  }
  for (const q of (C ? C.questions : [])) {
    const code = typeof S.answers[q.id] === "string" ? S.answers[q.id] : (q.starter || "");
    let ok = sourceOk(code, q);
    if (ok) {
      for (const t of testsOf(q)) {
        const r = await runPython(code, t.inputs || []);
        if (r.error || !eqOut(r.stdout, t.expected, q.errorWords)) { ok = false; break; }
      }
    }
    if (ok) total += qMarks(q);
    rows.push({ q, ok, your: code || "(no answer)", correct: q.solution || "", explain: qExplain(q), lesson: q.lesson });
  }
  for (const q of (D ? D.questions : [])) {
    const vals = Array.isArray(S.answers[q.id]) ? S.answers[q.id] : [];
    const blanks = q.blanks || [];
    let ok = blanks.length > 0;
    for (let i = 0; i < blanks.length; i++) {
      const v = String(vals[i] == null ? "" : vals[i]).trim();
      const acc = (blanks[i].accept || []).map((x) => String(x).trim());
      if (!acc.includes(v)) { ok = false; break; }
    }
    if (ok) total += qMarks(q);
    rows.push({ q, ok, your: vals.length ? vals.join(" | ") : "(no answer)", correct: blanks.map((b) => (b.accept || [])[0] || "").join(" | "), explain: qExplain(q), lesson: q.lesson });
  }
  total += S.projectMarks;
  return { total, rows };
}

function pickStamp(total) {
  const stamps = (E.scoring && E.scoring.stamps) || [];
  for (const s of stamps) {
    const min = typeof s.min === "number" ? s.min : -Infinity;
    const max = typeof s.max === "number" ? s.max : Infinity;
    if (total >= min && total <= max) return s;
  }
  return null;
}
function toneClass(s) {
  const t = String((s && s.tone) || "").toLowerCase();
  if (t.includes("fail") || t === "red") return "fail";
  return "pass";
}

function reviewItem(r) {
  const li = el("li", "review-item " + (r.ok ? "review-right" : "review-wrong"));
  const head = el("div", "review-head");
  head.appendChild(el("span", "review-mark", r.ok ? "✓" : "✗"));
  head.appendChild(el("span", "", r.q.id || ""));
  li.appendChild(head);
  li.appendChild(el("p", "review-q", qPrompt(r.q)));
  if (!r.ok) {
    li.appendChild(el("p", "review-line", "Your answer: " + (r.your || "(no answer)")));
    li.appendChild(el("p", "review-line", "Correct: " + (r.correct || "")));
  }
  if (r.explain) li.appendChild(el("p", "review-expl", r.explain));
  if (r.lesson) {
    const a = el("a", "review-link", "See Lesson " + r.lesson);
    a.href = "lesson.html#" + String(r.lesson).padStart(2, "0");
    li.appendChild(a);
  }
  return li;
}

function projectReview() {
  const box = el("div", "review-item " + (S.projectMarks > 0 ? "review-right" : "review-wrong"));
  const head = el("div", "review-head");
  head.appendChild(el("span", "review-mark", S.projectMarks > 0 ? "✓" : "✗"));
  head.appendChild(el("span", "", P.id || "E"));
  head.appendChild(el("span", "", "PART E"));
  box.appendChild(head);
  box.appendChild(el("p", "review-q", P.name || P.title || ""));
  box.appendChild(el("p", "review-line", "Attempts used: " + S.attempts));
  box.appendChild(el("p", "review-line", "Marks earned: " + S.projectMarks));
  if (P.solution) {
    box.appendChild(el("p", "review-line", "Solution:"));
    const pre = el("pre", "code-line");
    pre.textContent = P.solution;
    box.appendChild(pre);
  }
  if (S.projectMarks < 10) {
    const a = el("a", "review-link", "See Lesson 7");
    a.href = "lesson.html#07";
    box.appendChild(a);
  }
  return box;
}

async function showResult() {
  const res = await markAll();
  const total = res.total;
  const stamp = pickStamp(total);
  const block = el("section", "result-block");
  block.appendChild(el("p", "exam-label", "RESULT"));
  block.appendChild(el("div", "score-big", total + " / " + (DECLARED || TOTAL)));
  if (stamp) block.appendChild(el("div", "stamp " + toneClass(stamp), stamp.label || ""));
  if (Array.isArray(E.resultMessages) && E.resultMessages.length) {
    const msg = E.resultMessages.find((m) => {
      if (!m || typeof m !== "object") return false;
      const min = typeof m.min === "number" ? m.min : -Infinity;
      const max = typeof m.max === "number" ? m.max : Infinity;
      return total >= min && total <= max;
    });
    if (msg) {
      const text = msg.text || msg.message || "";
      if (text) block.appendChild(el("p", "result-msg", text));
    }
  }
  const list = el("ol", "review-list");
  for (const r of res.rows) list.appendChild(reviewItem(r));
  block.appendChild(list);
  block.appendChild(projectReview());

  const acts = el("div", "result-actions");
  const retake = el("button", "btn-run", "Retake");
  retake.type = "button";
  retake.addEventListener("click", () => { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); });
  const cont = el("a", "btn-ghost", "Continue to Lesson 8");
  cont.href = BASE + (LESSON_URLS["08"] || "index.html#curriculum");
  acts.append(retake, cont);
  block.appendChild(acts);

  root.insertBefore(block, root.firstChild);
  block.scrollIntoView({ behavior: "smooth", block: "start" });
}

function lockAll() {
  root.querySelectorAll("input, textarea, button").forEach((n) => { n.disabled = true; });
  root.classList.add("locked");
  if (projUI) { projUI.ta.disabled = true; projUI.run.disabled = true; projUI.check.disabled = true; }
}

function renderExam() {
  const report = root.querySelector("#report-slot");
  root.textContent = "";
  root.appendChild(renderIntro());
  root.appendChild(renderMcq(parts[0]));
  root.appendChild(renderPredict(parts[1]));
  root.appendChild(renderFix(parts[2]));
  root.appendChild(renderGaps(parts[3]));
  root.appendChild(renderProject());

  const row = el("div", "submit-row");
  const submit = el("button", "btn-run", "Submit exam");
  submit.type = "button";
  submit.addEventListener("click", async () => {
    if (S.submitted) return;
    S.submitted = true;
    save();
    lockAll();
    await showResult();
  });
  row.appendChild(submit);
  row.appendChild(el("p", "submit-note", "Submit once. Answers cannot be changed after this."));
  root.appendChild(row);
  if (report) root.appendChild(report);
}

function boot() {
  load();
  if (typeof S.hearts !== "number") S.hearts = typeof P.hearts === "number" ? P.hearts : 3;
  DECLARED = E.scoring && typeof E.scoring.total === "number" ? E.scoring.total : 0;
  TOTAL = marksSum();
  renderExam();
  if (S.submitted) {
    lockAll();
    showResult();
  }
}

try {
  const mod = await import("./data/exam1.js");
  E = mod.EXAM_1;
  P = E.project;
  parts = E.parts;
  boot();
} catch (err) {
  const card = el("section", "result-block");
  card.appendChild(el("p", "exam-label", "EXAM UNAVAILABLE"));
  card.appendChild(el("p", "review-expl", "The exam data could not be loaded. " + String((err && err.message) || err)));
  root.appendChild(card);
}
