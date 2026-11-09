import { LESSONS } from "./data/lessons.js";
import { runPython } from "./runner.js";
const L = LESSONS.find((l) => l.id === (location.hash || "#01").slice(1)) || LESSONS[0];
const slot = document.getElementById("task-slot");
function editor(value) { const ta = document.createElement("textarea"); ta.className = "editor"; ta.rows = 3; ta.spellcheck = false; ta.value = value; return ta; }
function runBtn(label) { const b = document.createElement("button"); b.className = "btn-run"; b.textContent = label || "Run"; return b; }
function outBox() { const o = document.createElement("pre"); o.className = "out"; return o; }
const t1 = document.createElement("div"); t1.className = "task-block";
t1.innerHTML = '<p class="sec-num">TRY IT</p><p>' + L.tryIt.intro + '</p>';
const ed1 = editor(L.tryIt.starter); const o1 = outBox(); const b1 = runBtn();
b1.addEventListener("click", async () => { o1.textContent = "running…"; const r = await runPython(ed1.value); o1.textContent = r.out || "(no output)"; o1.classList.toggle("err", !r.ok); });
t1.append(ed1, b1, o1); slot.appendChild(t1);
const t2 = document.createElement("div"); t2.className = "task-block";
t2.innerHTML = '<p class="sec-num">FINAL TASK</p><p>' + L.task.prompt + '</p><div class="code-line">' + L.task.target + '</div>';
const ed2 = editor(""); const o2 = outBox(); const b2 = runBtn("Run it");
const hint = document.createElement("p"); hint.className = "ladder"; hint.hidden = true; hint.textContent = "HINT: " + L.task.hint;
const sol = document.createElement("p"); sol.className = "ladder"; sol.hidden = true; sol.textContent = "SOLUTION: " + L.task.solution;
const cel = document.createElement("div"); cel.className = "celebration"; cel.hidden = true;
cel.innerHTML = '<p class="cel-line">' + L.celebrate + '</p><div class="cel-btns"><a class="btn-run" href="lesson.html#02">Next episode</a><a class="btn-ghost" href="index.html#curriculum">Back to curriculum</a></div>';
let fails = 0;
b2.addEventListener("click", async () => {
  o2.textContent = "running…";
  const r = await runPython(ed2.value);
  const clean = r.out.replace(/\s+$/g, "");
  if (r.ok && clean === L.task.expected) {
    o2.textContent = r.out; o2.classList.remove("err"); o2.classList.add("win");
    cel.hidden = false; cel.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    fails += 1;
    o2.textContent = r.ok ? 'output was: "' + clean + '" — not exactly "' + L.task.expected + '"' : r.out;
    o2.classList.add("err"); o2.classList.remove("win");
    if (fails >= 2) hint.hidden = false;
    if (fails >= 4) sol.hidden = false;
  }
});
t2.append(ed2, b2, o2, hint, sol, cel); slot.appendChild(t2);
