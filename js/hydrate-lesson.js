import { LESSONS } from "./data/lessons.js";

const id = document.body.dataset.lesson;
const L = LESSONS.find((l) => l.id === id);

if (L) {
  const blocks = L.blocks || [];

  document.querySelectorAll(".bp-box").forEach((box) => {
    const block = blocks.length ? blocks[Number(box.dataset.bi)] : (Number(box.dataset.bi) === 0 ? L.blueprint : null);
    if (!block || !Array.isArray(block.code)) return;
    const note = box.querySelector(".bp-note");
    box.querySelectorAll(".bp-token").forEach((token) => {
      const piece = block.code[Number(token.dataset.ti)];
      if (!piece) return;
      token.addEventListener("mouseenter", () => {
        if (note) note.textContent = piece.note;
        token.classList.add("on");
      });
      token.addEventListener("mouseleave", () => token.classList.remove("on"));
      token.addEventListener("click", () => {
        if (note) note.textContent = piece.note;
        token.classList.add("on");
      });
    });
  });

  document.querySelectorAll(".quiz-box").forEach((box) => {
    const quiz = blocks[Number(box.dataset.bi)];
    if (!quiz || !Array.isArray(quiz.options)) return;
    const msg = box.querySelector(".quiz-msg");
    const options = Array.from(box.querySelectorAll(".quiz-opt"));
    options.forEach((button) => {
      button.addEventListener("click", () => {
        const opt = quiz.options[Number(button.dataset.oi)];
        if (!opt || !msg) return;
        msg.hidden = false;
        if (opt.correct) {
          msg.className = "quiz-msg quiz-right";
          msg.textContent = quiz.right;
          options.forEach((x) => { x.disabled = true; });
        } else {
          msg.className = "quiz-msg quiz-wrong";
          msg.textContent = quiz.wrong;
        }
      });
    });
  });

  document.querySelectorAll(".varbox[data-bi]").forEach((wrap) => {
    const vb = blocks[Number(wrap.dataset.bi)];
    if (!vb || !Array.isArray(vb.steps)) return;
    const section = wrap.closest("section") || wrap.parentElement;
    const value = wrap.querySelector(".varbox-value");
    const codeText = section.querySelector(".varbox-code");
    const button = section.querySelector(".btn-run");
    if (!value || !codeText || !button) return;
    let i = 0;
    button.addEventListener("click", () => {
      if (i >= vb.steps.length) {
        i = 0;
        value.textContent = "(empty box)";
        codeText.textContent = "(nothing run yet)";
        button.textContent = "Run next line";
        return;
      }
      const step = vb.steps[i];
      codeText.textContent = step.code;
      value.textContent = step.value;
      i += 1;
      button.textContent = i >= vb.steps.length ? "Reset" : "Run next line";
    });
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    }), { threshold: 0.15 });
    document.querySelectorAll(".sec").forEach((s) => io.observe(s));
  } else {
    document.querySelectorAll(".sec").forEach((s) => s.classList.add("in"));
  }
}
