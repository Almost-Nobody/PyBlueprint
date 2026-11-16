import { LESSONS } from "./data/lessons.js";
import { LESSON_URLS } from "./lesson-urls.js";
import { runPython } from "./runner.js";
const BASE = location.pathname.includes("/lessons/") ? "../" : "";
const lessonId = document.body.dataset.lesson || (location.hash || "#01").slice(1);
const L = LESSONS.find((l) => l.id === lessonId);
if (L) {
  const slot = document.getElementById("task-slot");
  function editor(value) {
    const ta = document.createElement("textarea"); ta.className = "editor"; ta.rows = 3; ta.spellcheck = false; ta.value = value;
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Tab") { e.preventDefault(); ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end"); }
      else if (e.key === "Enter") {
        const s = ta.selectionStart;
        const lineStart = ta.value.lastIndexOf("\n", s - 1) + 1;
        const line = ta.value.slice(lineStart, s);
        const indent = (line.match(/^\s*/)[0]) + (line.trimEnd().endsWith(":") ? "    " : "");
        if (indent) { e.preventDefault(); ta.setRangeText("\n" + indent, s, ta.selectionEnd, "end"); }
      }
    });
    ta.addEventListener("paste", (e) => {
      e.preventDefault();
      const text = ((e.clipboardData || window.clipboardData).getData("text") || "").replace(/\t/g, "    ");
      ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, "end");
    });
    return ta;
  }
  function runBtn(label) { const b = document.createElement("button"); b.className = "btn-run"; b.textContent = label || "Run"; return b; }
  function outBox() { const o = document.createElement("pre"); o.className = "out"; return o; }
  const t1 = document.createElement("div"); t1.className = "task-block";
  t1.innerHTML = '<p class="sec-num">TRY IT</p><p>' + L.tryIt.intro + '</p>';
  const ed1 = editor(L.tryIt.starter); const o1 = outBox(); const b1 = runBtn();
  b1.addEventListener("click", async () => { o1.textContent = "running…"; const r = await runPython(ed1.value); o1.textContent = r.out || "(no output)"; o1.classList.toggle("err", !r.ok); });
  t1.append(ed1, b1, o1); slot.appendChild(t1);
  const T = L.task;
  const t2 = document.createElement("div"); t2.className = "task-block";
  t2.innerHTML = '<p class="sec-num">FINAL TASK</p><p class="task-goal">' + T.prompt + '</p>';
  const ed2 = editor(""); const o2 = outBox(); const b2 = runBtn("Run it");
  const hint = document.createElement("p"); hint.className = "ladder"; hint.hidden = true; hint.textContent = "HINT: " + T.hint;
  const sol = document.createElement("p"); sol.className = "ladder"; sol.hidden = true; sol.textContent = "SOLUTION — type this exactly:\n" + T.solution;
  const cel = document.createElement("div"); cel.className = "celebration"; cel.hidden = true;
  const nextId = String(parseInt(L.id) + 1).padStart(2, "0");
  const nextHref = L.id === "07" ? BASE + "exam.html" : BASE + (LESSON_URLS[nextId] || "lesson.html#" + nextId);
  const nextLabel = L.id === "07" ? "Take Exam 1" : "Next lesson";
  cel.innerHTML = '<p class="cel-line">' + L.celebrate + '</p><div class="cel-btns"><a class="btn-run" href="' + nextHref + '">' + nextLabel + '</a><a class="btn-ghost" href="' + BASE + 'index.html#curriculum">Back to curriculum</a></div>';
  let fails = 0;
  function passed(code, r) {
    if (!r.ok) return false;
    const clean = r.out.replace(/\s+$/g, "");
    if (T.sourceMustInclude) { for (const n of T.sourceMustInclude) { if (!code.includes(n)) return false; } }
    if (T.sourceMustIncludeAny && !T.sourceMustIncludeAny.some((n) => code.includes(n))) return false;
    if (T.expected !== undefined) return clean === T.expected;
    if (T.expectedOutput !== undefined) return clean === T.expectedOutput;
    const lines = clean.split("\n").filter((l) => l.length > 0);
    if (T.minLines && lines.length < T.minLines) return false;
    return true;
  }
  function failReason(code, r) {
    const clean = r.out.replace(/\s+$/g, "");
    const lines = clean.split("\n").filter((l) => l.length > 0);
    if (T.sourceMustInclude) { for (const n of T.sourceMustInclude) { if (!code.includes(n)) return "your code is missing: " + n; } }
    if (T.sourceMustIncludeAny && !T.sourceMustIncludeAny.some((n) => code.includes(n))) return "your code is missing one of: " + T.sourceMustIncludeAny.join(" or ");
    if (T.minLines && lines.length < T.minLines) return "your program printed " + lines.length + " line(s), but the goal asks for " + T.minLines + ".";
    if (T.expected !== undefined || T.expectedOutput !== undefined) return "the output is not exactly right yet. Compare it with the goal, character by character.";
    return "check the goal again, line by line.";
  }
  b2.addEventListener("click", async () => {
    o2.textContent = "running…";
    const r = await runPython(ed2.value);
    if (r.ok && (T.isSelfVerified || passed(ed2.value, r))) {
      o2.textContent = r.out; o2.classList.remove("err"); o2.classList.add("win");
      cel.hidden = false; cel.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      fails += 1;
      o2.textContent = r.ok ? "Not yet — " + failReason(ed2.value, r) + "\nFix it and Run again. You are closer than you think.\n\nyour output:\n" + (r.out || "(no output)") : r.out;
      o2.classList.add("err"); o2.classList.remove("win");
      if (fails >= 1) hint.hidden = false;
      if (fails >= 3) sol.hidden = false;
    }
  });
  t2.append(ed2, b2, o2, hint, sol, cel); slot.appendChild(t2);
}
