import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ARRIVED_LATE } from "./firstView.js";
gsap.registerPlugin(ScrollTrigger);

/* ---------- Sewing the cloth together around the greeting ----------
   The greeting is the one cut already on the table. Every other panel is brought
   in from above and from its own side, moving toward the middle of the page.
   Panels in the first view arrive in reading order just after the greeting starts
   typing; the rest arrive section by section as they scroll into view.

   As each panel lands, a needle sews its dashed inner stitch: from the top-left
   corner, clockwise, one stitch at a time at a steady sewing speed. Every panel
   is sewn on its own clock, so stitching never waits on, or holds up, the panels
   still dropping around it.

   Layout.astro hides these panels before first paint only when JS runs (the
   `sew` class on <html>), and drops that class after 3s if this module never
   takes over, so a failed script can never leave the page blank. */

const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const panels = gsap.utils.toArray("main .panel:not(.panel--greeting), footer .panel");

// The drop: each cut is laid onto the table like cloth. It starts high, off to its own
// side, a little turned and a little nearer the viewer, carrying the sheet's lift shadow,
// and settles flat, square and shadowless into its place in the cloth.
const RISE_MAX = 160;     // px the panel drops from (less on short screens)
const SIDE = 180;         // px the outermost panel travels inward
const TURN = 3;           // deg the outermost panel starts turned, unwinding as it lands
const NEAR = 1.06;        // starting scale: held above the table, nearer the eye
const LIFT = "0 24px 60px -20px rgb(41 46 57 / 0.35)"; // the sheet lift, DESIGN.md's one shadow
const FLAT = "0 0px 0px 0px rgb(41 46 57 / 0)";
// The greeting has the page to itself this long; after a slow load it already has had.
const FIRST_DELAY = ARRIVED_LATE ? 0.1 : 0.5;
const DROP = 1.05;        // s per drop
const LAND = 0.32;        // s into a drop when the panel reads as landed (expo.out is ~93% there)

const PITCH = 6;          // px per stitch: one 3px dash + one 3px gap, like a 1px dashed border
const SPEED = 1300;       // px of thread per second
const SEW_MIN = 0.9;      // s, a small panel still gets a deliberate pass
const SEW_MAX = 1.8;      // s, a large one never drags
const THREAD = "color-mix(in oklab, var(--ink) 30%, transparent)";
const SVG_NS = "http://www.w3.org/2000/svg";

let maskId = 0;

// Where a panel sits across the page: -1 at the left edge, 0 on the centre line, 1 at the right.
// Left-of-centre panels start further left, right-of-centre further right, turned away from
// the centre in proportion; centred cuts come straight down, square.
function side(panel) {
  const box = panel.getBoundingClientRect();
  const half = innerWidth / 2;
  const t = gsap.utils.clamp(-1, 1, (box.left + box.width / 2 - half) / half);
  return Math.abs(t) < 0.12 ? 0 : t;
}

function svgEl(name, attrs) {
  const el = document.createElementNS(SVG_NS, name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

/* Sew one panel's stitch.
   A temporary SVG sits exactly over the CSS stitch. Its dashed thread is masked by a
   solid line whose visible length grows in whole stitches, so dashes appear one at a
   time; a small square ink needle runs just ahead along the same path. When the loop
   closes, the needle lifts away and the real CSS stitch takes over. */
function sew(panel) {
  const stitch = panel.querySelector(":scope > .stitch");
  if (!stitch) return;

  const w = stitch.offsetWidth;
  const h = stitch.offsetHeight;
  if (!w || !h) {
    gsap.set(stitch, { opacity: 1 });
    return;
  }

  // Top-left, then clockwise: along the top, down the right, back along the bottom, up the left.
  const x0 = 0.5, y0 = 0.5, x1 = w - 0.5, y1 = h - 0.5;
  const d = `M${x0} ${y0}H${x1}V${y1}H${x0}Z`;
  const length = 2 * (x1 - x0) + 2 * (y1 - y0);
  const id = `sew-mask-${++maskId}`;

  const svg = svgEl("svg", {
    class: "sew-thread",
    width: w,
    height: h,
    viewBox: `0 0 ${w} ${h}`,
    "aria-hidden": "true",
  });
  Object.assign(svg.style, {
    position: "absolute",
    left: `${stitch.offsetLeft}px`,
    top: `${stitch.offsetTop}px`,
    overflow: "visible",
    pointerEvents: "none",
  });

  const mask = svgEl("mask", { id, maskUnits: "userSpaceOnUse", x: -4, y: -4, width: w + 8, height: h + 8 });
  const reveal = svgEl("path", {
    d,
    fill: "none",
    stroke: "#fff",
    "stroke-width": 4,
    "stroke-dasharray": `0 ${length + PITCH}`,
  });
  mask.append(reveal);

  const thread = svgEl("path", {
    d,
    fill: "none",
    "stroke-width": 1,
    "stroke-dasharray": `${PITCH / 2} ${PITCH / 2}`,
    mask: `url(#${id})`,
  });
  thread.style.stroke = THREAD;

  // The needle: a square of ink (radius 0 like every cut), centred on the thread.
  const needle = svgEl("rect", { width: 4, height: 4, x: -2, y: -2 });
  needle.style.fill = "var(--ink)";

  svg.append(mask, thread, needle);
  panel.append(svg);

  const duration = gsap.utils.clamp(SEW_MIN, SEW_MAX, length / SPEED);
  const state = { p: 0 };

  const place = () => {
    const run = state.p * length;
    // Whole stitches only: the thread grows a dash at a time behind the needle.
    const sewn = Math.min(length, Math.floor(run / PITCH) * PITCH);
    reveal.setAttribute("stroke-dasharray", `${sewn} ${length + PITCH}`);
    const pt = thread.getPointAtLength(Math.min(run, length));
    needle.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
  };
  place();

  gsap
    .timeline({
      onComplete: () => svg.remove(),
    })
    .to(state, { p: 1, duration, ease: "power1.inOut", onUpdate: place })
    // The real stitch takes over under the finished thread, then the needle lifts off.
    .set(stitch, { opacity: 1 })
    .to(needle, { opacity: 0, y: -6, duration: 0.25, ease: "power2.in" })
    .to(thread, { opacity: 0, duration: 0.2 }, "<");
}

if (panels.length && root.classList.contains("sew")) {
  // Take over from the CSS hide before removing it, so nothing flashes.
  // Opacity only: hidden panels stay focusable and readable by assistive tech.
  gsap.set(panels, { opacity: 0 });
  // Stitches wait, hidden, for their needle.
  if (!reduceMotion) gsap.set(panels.map((p) => p.querySelector(":scope > .stitch")).filter(Boolean), { opacity: 0 });
  root.classList.add("sew-ready");
  root.classList.remove("sew");

  let first = true;
  const placed = new WeakSet(); // panels already dropped or shown

  // Keyboard or find-in-page can reach a panel before, or while, it drops. Settle it in
  // place straight away, so focus never sits on something invisible or still moving.
  document.addEventListener("focusin", (e) => {
    const panel = e.target.closest?.(".panel");
    if (!panel || !panels.includes(panel)) return;
    if (placed.has(panel)) {
      // Queued or mid-drop: finish the arrival now. Its stitch still sews on schedule.
      gsap.getTweensOf(panel).forEach((tween) => tween.progress(1));
      return;
    }
    placed.add(panel);
    gsap.set(panel, { opacity: 1 });
    gsap.set(panel.querySelector(":scope > .stitch"), { opacity: 1 });
  });

  ScrollTrigger.batch(panels, {
    start: "top 92%",
    once: true,
    onEnter: (entered) => {
      const batch = entered.filter((p) => !placed.has(p));
      if (!batch.length) return;
      batch.forEach((p) => placed.add(p));

      // Reading order: row by row, then left to right.
      batch.sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        return Math.abs(ra.top - rb.top) > 8 ? ra.top - rb.top : ra.left - rb.left;
      });

      const delay = first ? FIRST_DELAY : 0;
      first = false;

      if (reduceMotion) {
        gsap.to(batch, { opacity: 1, duration: 0.35, ease: "power1.out", stagger: 0.04, delay });
        return;
      }

      const step = Math.min(0.08, 0.6 / batch.length); // cap the whole stagger near 0.6s

      // Each panel drops on its own tween, and is sewn on its own clock once it lands.
      const rise = Math.round(gsap.utils.clamp(80, RISE_MAX, innerHeight * 0.18));

      // The top row would fall across the nav. While the first view drops, clip the page
      // body at the nav's lower edge, so those cuts slide out from under it instead.
      const main = document.querySelector("main");
      if (delay && main) {
        main.style.clipPath = "inset(0 -100vw -100vh -100vw)";
        gsap.delayedCall(delay + (batch.length - 1) * step + DROP, () => main.style.removeProperty("clip-path"));
      }

      batch.forEach((panel, i) => {
        const at = delay + i * step;
        const t = side(panel);
        gsap.fromTo(
          panel,
          {
            x: Math.round(t * SIDE),
            y: -rise,
            rotation: t * TURN,
            scale: NEAR,
            boxShadow: LIFT,
            zIndex: 2, // in the air, above the cloth it is falling onto
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            boxShadow: FLAT,
            duration: DROP,
            ease: "expo.out",
            delay: at,
            clearProps: "transform,opacity,visibility,boxShadow,zIndex",
          },
        );
        // The opacity arrives early so the turned, lifted cut is seen falling, not fading.
        gsap.fromTo(panel, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "power1.out", delay: at });
        gsap.delayedCall(at + LAND, () => sew(panel));
      });
    },
  });
}
