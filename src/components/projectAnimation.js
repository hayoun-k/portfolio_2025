import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
gsap.registerPlugin(Flip);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const panels = gsap.utils.toArray(".panel--project");

let active = null;   // { panel, dialog, shot, fade, tl }
let closing = false;

/* The stitch-in now runs as each panel lands: see sewIn.js. */

/* ---------- Panel → sheet unfold ---------- */
function fitVars(dialog, target) {
  return Flip.fit(dialog, target, { scale: true, getVars: true });
}

function openSheet(panel) {
  if (active) return;
  const dialog = panel.querySelector("dialog");
  const shot = panel.querySelector(".shot");
  const fade = dialog.querySelectorAll(".sheet-text, .sheet-close");
  active = { panel, dialog, shot, fade, tl: null };

  dialog.showModal();
  dialog.querySelector(".sheet-close").focus();

  if (reduceMotion.matches) {
    active.tl = gsap.fromTo(dialog, { opacity: 0 }, { opacity: 1, duration: 0.15 });
    return;
  }

  const from = fitVars(dialog, shot);
  // Opacity only: visibility:hidden would pull focus off the close button.
  gsap.set(fade, { opacity: 0, y: 12 });
  active.tl = gsap
    .timeline()
    .from(dialog, { ...from, duration: 0.45, ease: "power3.out" })
    .to(fade, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", stagger: 0.04 }, "-=0.08");
}

function resetSheet(dialog, fade) {
  gsap.killTweensOf([dialog, ...fade]);
  gsap.set([dialog, ...fade], { clearProps: "all" });
  active = null;
  closing = false;
}

// Closing may interrupt an unfold still in progress.
function closeSheet() {
  if (!active || closing) return;
  const { dialog, shot, fade, tl } = active;
  closing = true;
  tl?.kill();

  const finish = () => {
    dialog.close();
    resetSheet(dialog, fade);
  };

  if (reduceMotion.matches) {
    gsap.to(dialog, { opacity: 0, duration: 0.15, onComplete: finish });
    return;
  }

  gsap
    .timeline({ onComplete: finish })
    .to(fade, { opacity: 0, duration: 0.12 })
    .to(dialog, { ...fitVars(dialog, shot), duration: 0.35, ease: "power3.inOut" }, "<0.05")
    .to(dialog, { opacity: 0, duration: 0.1 }, "-=0.1");
}

panels.forEach((panel) => {
  const dialog = panel.querySelector("dialog");

  // The markup opens and closes sheets natively for when this script never runs.
  // Hand both over to the animated unfold here, so the two never fire together.
  panel.querySelectorAll("[commandfor]").forEach((el) => {
    el.removeAttribute("commandfor");
    el.removeAttribute("command");
  });
  dialog.removeAttribute("closedby");

  panel.querySelector(".panel-open").addEventListener("click", () => openSheet(panel));
  dialog.querySelector(".sheet-close").addEventListener("click", closeSheet);

  // A click whose target is the dialog itself landed on the backdrop.
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeSheet();
  });

  // Escape fires "cancel"; route it through the animated close.
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeSheet();
  });

  // The browser can still force-close a modal (e.g. a repeated Escape); keep state in sync.
  dialog.addEventListener("close", () => {
    if (active?.dialog === dialog) resetSheet(dialog, active.fade);
  });
});
