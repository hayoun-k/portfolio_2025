import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

/* ---------- Sewing the cloth together around the greeting ----------
   The greeting is the one cut already on the table. Every other panel is brought
   in from above and from its own side, moving toward the middle of the page, and
   its inner stitch draws in as it lands. Panels in the first view arrive in
   reading order just after the greeting starts typing; the rest arrive section by
   section as they scroll into view.

   Layout.astro hides these panels before first paint only when JS runs (the
   `sew` class on <html>), and drops that class after 3s if this module never
   takes over, so a failed script can never leave the page blank. */

const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const panels = gsap.utils.toArray("main .panel:not(.panel--greeting), footer .panel");

const RISE = 56;        // px the panel drops from
const SIDE = 88;        // px the outermost panel travels inward
const FIRST_DELAY = 0.5; // the greeting has the page to itself this long

// Outward offset: left-of-centre panels start further left, right-of-centre further right,
// scaled by how far from the page's centre line they sit. Centred cuts come straight down.
function startX(panel) {
  const box = panel.getBoundingClientRect();
  const half = innerWidth / 2;
  const t = gsap.utils.clamp(-1, 1, (box.left + box.width / 2 - half) / half);
  return Math.abs(t) < 0.12 ? 0 : Math.round(t * SIDE);
}

if (panels.length && root.classList.contains("sew")) {
  // Take over from the CSS hide before removing it, so nothing flashes.
  gsap.set(panels, { autoAlpha: 0 });
  root.classList.add("sew-ready");
  root.classList.remove("sew");

  let first = true;

  ScrollTrigger.batch(panels, {
    start: "top 92%",
    once: true,
    onEnter: (batch) => {
      // Reading order: row by row, then left to right.
      batch.sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        return Math.abs(ra.top - rb.top) > 8 ? ra.top - rb.top : ra.left - rb.left;
      });

      const delay = first ? FIRST_DELAY : 0;
      first = false;

      if (reduceMotion) {
        gsap.to(batch, { autoAlpha: 1, duration: 0.35, ease: "power1.out", stagger: 0.04, delay });
        return;
      }

      const step = Math.min(0.08, 0.6 / batch.length); // cap the whole stagger near 0.6s
      const tl = gsap.timeline({ delay });

      tl.fromTo(
        batch,
        { autoAlpha: 0, x: (i, el) => startX(el), y: -RISE },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: 0.85,
          ease: "expo.out",
          stagger: step,
          clearProps: "transform,opacity,visibility",
        },
      );

      // Each landing panel's seam stitches in from its top-left corner.
      batch.forEach((panel, i) => {
        const stitch = panel.querySelector(":scope > .stitch");
        if (!stitch) return;
        tl.fromTo(
          stitch,
          { clipPath: "inset(0 100% 100% 0)" },
          { clipPath: "inset(0 0% 0% 0)", duration: 0.7, ease: "expo.out", clearProps: "clipPath" },
          i * step + 0.3,
        );
      });

    },
  });
}
