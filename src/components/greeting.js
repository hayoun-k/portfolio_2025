import { gsap } from "gsap";
import { ARRIVED_LATE } from "./firstView.js";

// The greeting types in under a Wax Yellow selection, which lifts once the line is done.
// Every letter is laid out from the start (hidden, not absent), so line breaks never move.
// Without JS, with reduced motion, or when the script arrives after the greeting has
// already been on screen (a slow connection), the full greeting simply stays.
const typed = document.querySelector(".typed");
if (typed && !ARRIVED_LATE && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const chars = [];
  const makeChar = (c) => {
    const span = document.createElement("span");
    span.className = "ch";
    span.textContent = c;
    chars.push(span);
    return span;
  };

  const words = typed.textContent.trim().split(" ");
  typed.textContent = "";
  words.forEach((word, i) => {
    if (i > 0) typed.append(makeChar(" "));
    const wrap = document.createElement("span");
    wrap.className = "word";
    [...word].forEach((c) => wrap.append(makeChar(c)));
    typed.append(wrap);
  });

  typed.classList.add("is-typing");
  const tl = gsap.timeline({ delay: 0.4 });
  chars.forEach((ch, i) => {
    tl.call(() => {
      chars[i - 1]?.classList.remove("is-cursor");
      ch.classList.add("is-shown", "is-cursor");
    }, undefined, i * 0.08);
  });
  tl.call(() => {
    typed.classList.remove("is-typing");
    typed.classList.add("is-done");
  }, undefined, chars.length * 0.08);
}
