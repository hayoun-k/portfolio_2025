---
name: Hayoun K. Portfolio
description: One Korean patchwork cloth hung in morning light; every panel is real work, every seam shows design and build joined by one hand.
colors:
  soft-white: "#fafaf8"
  morning-mist: "#cfdfdb"
  ink: "#292e39"
  ink-soft: "color-mix(in oklab, #292e39 92%, #fafaf8)"
  skyway: "#adbed3"
  lilac: "#bdb0d0"
  icy-pink: "#fbd3d9"
  wax-yellow: "#ede9ad"
typography:
  display:
    fontFamily: "Hahmlet, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(3rem, 7vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Hahmlet, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.75rem, 4.5vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Hahmlet, Iowan Old Style, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.35
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.06em"
rounded:
  none: "0"
spacing:
  seam: "2px"
  panel-sm: "clamp(14px, 1.6vw, 22px)"
  panel-md: "clamp(16px, 2vw, 28px)"
  panel-lg: "clamp(20px, 3vw, 44px)"
  gutter: "clamp(16px, 3vw, 40px)"
  course: "clamp(180px, 22vh, 240px)"
  section: "clamp(4rem, 9vw, 8rem)"
components:
  panel-greeting:
    backgroundColor: "{colors.soft-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel-lg}"
  panel-project-client:
    backgroundColor: "{colors.skyway}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel-sm}"
  panel-project-demo:
    backgroundColor: "{colors.morning-mist}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel-sm}"
  panel-project-personal:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel-sm}"
  panel-project-hover:
    backgroundColor: "color-mix(in oklab, var(--cloth) 62%, #ede9ad)"
  panel-place:
    backgroundColor: "{colors.icy-pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel-sm}"
  button-contact:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.45rem 1rem"
  button-contact-hover:
    backgroundColor: "{colors.wax-yellow}"
  chip-tech:
    backgroundColor: "{colors.skyway}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.3rem 0.8rem"
  sheet:
    backgroundColor: "{colors.soft-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(1.25rem, 3vw, 2.5rem)"
  panel-tools:
    backgroundColor: "{colors.soft-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel-md}"
  services-panel:
    backgroundColor: "{colors.soft-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(24px, 4vw, 56px)"
  services-row-hover:
    backgroundColor: "{colors.wax-yellow}"
---

# Design System: Hayoun K. Portfolio

## Overview

**Creative North Star: "The Jogakbo"**

The page is a single Korean patchwork wrapping cloth hung in morning light. Every panel is a cut of cloth carrying real content: the greeting, a project, the tech stack, the time in Los Angeles, the services list. Panels are square-cut and fitted edge to edge on one grid, and their borders are each panel's own hue pulled toward Ink, so wherever two panels meet the borders double into a darker seam, the way kkiugi seams read on a real bojagi. Nothing floats above the cloth except the one sheet a panel unfolds into.

The palette is pale and dyed rather than bright: a Soft White ground, Morning Mist, Skyway, Lilac and Icy Pink panels, with Ink for all type and structure. Wax Yellow is not a panel color; it is light coming through the fabric, and it appears only on hover and selection. A static ramie weave is woven into each panel itself, while screenshots sit above it untouched. The type pairs Hahmlet, a Korean-designed serif, for names and titles with Manrope for reading. The world is light only.

Density is moderate: the cloth fills the first viewport so the work is visible at once, and the rest of the page (services, contact) continues the same panels, seams and hems below it.

**Key Characteristics:**
- One continuous patchwork grid; panels share seams rather than sitting apart with gaps.
- Seams are 2px, mixed from the panel's own color toward Ink; adjacent seams double.
- Square corners everywhere, with no exceptions.
- Color carries meaning (project category), always paired with a text label.
- Wax Yellow is light, never fill: hover glows, selection, and nothing else.
- Motion is sparse and authored: one stitch-in on load, a hover glow, one unfold.

## Colors

A soft, dyed-cloth palette in pinned proportions: mostly ground, a few cool panels, warm accents used as small personal details.

### Primary
- **Skyway** (`skyway`, oklch(79.5% 0.035 254)): the brand cloth, about 10% of the page. Client project panels (the largest panel in the cloth is a client project), the Contact panel, and the tech-stack knots inside a project sheet.

### Secondary
- **Morning Mist** (`morning-mist`, oklch(89% 0.018 179)): supporting cloth, about 15%. Demo and web-build project panels, the GitHub contact panel, the sheet's seam, image well and inline code.
- **Lilac** (`lilac`, oklch(77.8% 0.047 304)): about 6%. Personal and community project panels and the LinkedIn contact panel only.

### Tertiary
- **Icy Pink** (`icy-pink`, oklch(90.2% 0.045 8)): about 4%, the personal detail. The Los Angeles place-and-time panel and the small pin behind the footer location mark.
- **Wax Yellow** (`wax-yellow`, oklch(92.3% 0.077 105)): about 3%, light through the cloth. Project and contact panel hover (mixed 38% into the panel's own cloth), services row hover, nav underline sweep, contact button and close button hover, email hover, `::selection`.

### Neutral
- **Soft White** (`soft-white`, oklch(98.5% 0.003 106)): the ground, about half the page. Body background, the undyed panels (greeting, tech stack, services), the sheet surface, image mats behind screenshots, pending badges.
- **Ink** (`ink`, oklch(30.1% 0.021 266)): about 12%. All text, focus rings, the contact button outline, the hem stitch, and the darkening agent mixed into every seam.
- **Ink Soft** (`ink-soft`): the footer sign-off only. Derived by mixing Ink 92% with Soft White, so it stays close to full Ink. Project and sheet meta use full Ink.

### Named Rules
**The Light-Through Rule.** Wax Yellow never fills a panel at rest. It only appears as a response (hover, focus glow, selection), and on panels it is mixed into the panel's own cloth, not laid over it.

**The Seam-From-Cloth Rule.** A panel's border is never a fixed gray or black. It is `color-mix(in oklab, <panel cloth> 78%, Ink)` at 2px, so every seam belongs to its panel, and shared edges darken naturally by doubling.

**The Label-Travels-With-Color Rule.** Category color (Skyway client, Mist demo/build, Lilac personal/community) is always accompanied by the category label in text. Color is never the only signal.

**The Ink-Only Type Rule.** All type is Ink; Ink Soft is reserved for the footer sign-off. No colored text, no type in the panel hues.

## Typography

**Display Font:** Hahmlet (with Iowan Old Style, Georgia, serif)
**Body Font:** Manrope (with system-ui, sans-serif)

**Character:** Hahmlet is a contemporary Korean-designed serif with a calm, slightly calligraphic weight at 600; it names things (the greeting, project titles, places, the email). Manrope does the reading and the labeling, quiet and even.

### Hierarchy
- **Display** (Hahmlet 600, clamp(3rem, 7vw, 5.5rem), line-height 1, -0.025em): the greeting only.
- **Headline** (Hahmlet 600, clamp(1.75rem, 4.5vw, 3.75rem), line-height 1.05): the contact email. The services list uses the same face and weight at clamp(1.75rem, 4vw, 3rem), between double rules.
- **Title** (Hahmlet 600, 1.75rem, line-height 1.1, -0.01em): section titles (Services, Contact), sheet titles; project panel titles scale clamp(1.25rem, 1.6vw, 1.75rem). Small Hahmlet names (site name 1.375rem, place 1.25rem, contact links 1.375rem) sit at this weight.
- **Lead** (Manrope 400, clamp(1.25rem, 2vw, 1.5rem), line-height 1.35, max 22ch): the one line under the greeting.
- **Body** (Manrope 400, 1.125rem, line-height 1.6): default text; sheet descriptions run 1.0625rem at line-height 1.65, max 62ch. Meta and small text at 0.9375rem.
- **Label** (Manrope 600, 0.8125rem, 0.06em, uppercase, line-height 1.3): category labels, the role line, pending badges, the "Tech stack" heading inside a sheet.

### Named Rules
**The Two-Voice Rule.** Hahmlet names, Manrope explains. Headings h1 to h4 are Hahmlet 600, line-height 1.1, balanced wrap; nothing else in the system uses a third family.

**The Labels-Sit-With-Content Rule.** The uppercase label marks a fact about the content it sits beside (a category, a status, a role). It never floats above a heading as a decorative tag.

## Layout

The cloth is a 12-column grid with fixed row "courses" (clamp(180px, 22vh, 240px)) and named areas, so panels of different sizes tile into one rectangle with no gutters: neighboring panels share their seams. The greeting takes the top-left 5 by 2 block and the lead client project the 7 by 2 block beside it; the tech panel (3 by 2) and the LA place panel (2 by 2) fill the next two courses beside two more projects; a final course of three projects closes the cloth. Every cut holds content; there are no empty decorative panels. Below 1100px the grid drops to 6 columns (tech and place stack beside the greeting); below 720px to 2 columns with auto row heights, place and tech panels side by side.

The page wrapper is max 1440px with a fluid side gutter of clamp(16px, 3vw, 40px). A dashed Ink hem runs 10px under the cloth. Sections are separated by clamp(4rem, 9vw, 8rem). Panel interiors pad at three steps (small for project and place panels, medium for tools and contact links, large for greeting and contact). Services is a single undyed Soft White panel inside the same wrapper, padded clamp(24px, 4vw, 56px), title in a 1:3 two-column grid, hemmed with the same dashed Ink stitch as the cloth. The Contact row reuses the patchwork: a wide Skyway panel plus one panel per profile link.

### Named Rules
**The No-Gap Rule.** Panels in a cloth touch. Separation comes from seams and hue changes, never from gaps or whitespace between cards.

## Elevation & Depth

The system is flat. Panels have no shadows; depth is conveyed by hue change between cloths, the doubled seams, the inner dashed stitch, and the ramie weave woven into each panel (a `::before` layer, multiply blend, 14% opacity) with screenshots sitting above it. The sheet carries the weave as its own background. The single exception is the project sheet, the one object lifted off the cloth: it carries a soft ambient shadow and an Ink-tinted backdrop.

### Shadow Vocabulary
- **Sheet lift** (`box-shadow: 0 24px 60px -20px rgb(41 46 57 / 0.35)`): the open project dialog only, over a backdrop of `rgb(41 46 57 / 0.4)`.

### Named Rules
**The One-Lift Rule.** Only an opened sheet leaves the plane of the cloth. Hover never lifts or shadows a panel; it lets light through instead.

## Shapes

Every cut is square (radius 0) with no exceptions: panels, buttons, screenshot mats, the sheet, badges, tech knots. Line work is textile: 2px solid seams on every panel; a 1px dashed inner stitch inset 7px inside each project panel (Ink at 30%); a 2px dashed Ink hem (55% opacity, 10px below) under the cloth and under the services panel; 3px double rules between service rows (Soft White 55% toward Ink) and above the sheet's tech stack (Mist toward Ink); 1px seams around screenshots mixed 40% toward Ink.

## Components

### Panel (the cloth piece)
The unit of the whole system. A square-cut block whose background is set by one variable (its cloth) and whose 2px border is that cloth mixed 22% toward Ink. Each panel carries the ramie weave in its own `::before` layer (multiply, 14%). Greeting, tech and services are Soft White; place is Icy Pink; projects take their category's cloth.

### Project Panel (signature)
- **Structure:** dashed inner stitch, a screenshot in a 1px-seamed Soft White mat (cover, top-aligned), then a Hahmlet title and a meta line (label and subject, both in Ink).
- **Interaction:** one transparent button covers the whole panel, so the cloth piece is the target. Focus ring is 2px Ink, inset 8px.
- **Hover / Focus:** light through the cloth. Background mixes to 62% cloth / 38% Wax Yellow, the seam deepens to 55% cloth, the screenshot scales to 1.02 over 0.6s; colors ease over 0.35s on the shared ease-out curve.
- **Pending state:** a square Soft White label badge with a 1px Ink border, bottom-left over the screenshot.

### Project Sheet (dialog)
- **Shape:** square, 2px Mist-to-Ink seam, Soft White with the ramie weave, the sheet lift shadow. Up to 1200px wide, two columns (image well 1.6fr, text 1fr), each scrolling independently; single column under 720px.
- **Close:** 44px square icon button top-right, Wax Yellow on hover.
- **Tech stack:** under a 3px double rule, square Skyway knots with a 1px seam (Skyway 70% toward Ink), Manrope 600 0.875rem.

### Navigation
Hahmlet site name left; Manrope 600 links right. Text links reveal a Wax Yellow band from the baseline (0 to 40% height, 0.25s). Contact is the one bordered control: 2px Ink square outline, filling Wax Yellow on hover.

### Services Panel
An undyed Soft White panel inside the wrapper, with the standard seam and weave and a dashed hem beneath. Large Hahmlet 600 rows sit between 3px double rules (Soft White 55% toward Ink); hovering a row fills it with Wax Yellow.

### Contact Row
A wide Skyway panel holding the Hahmlet title and the email as the page's largest link (2px underline, Wax Yellow on hover), followed by one cloth panel per profile (GitHub in Mist, LinkedIn in Lilac) with icon and Hahmlet name; they take the light-through hover. A footer sign-off in Ink Soft (the token's only use) carries a small Icy Pink square behind the location pin.

### Motion
- **Stitch-in:** on load, each project panel's inner stitch draws in from its top-left corner (clip-path, 0.7s expo.out, 0.06s stagger in reading order). This is the only load animation.
- **Unfold:** a GSAP Flip fit scales the dialog from the clicked panel's screenshot to its full size (0.45s power3.out), then the text and close button fade up 12px (0.3s, 0.04s stagger). Closing reverses it (0.35s power3.inOut) and may interrupt an unfold.
- **State transitions:** the shared ease-out `cubic-bezier(0.16, 1, 0.3, 1)` at 0.2 to 0.35s.
- **Reduced motion:** no stitch-in; the sheet opens and closes with a 0.15s opacity fade; smooth scrolling is off.

## Do's and Don'ts

### Do:
- **Do** build new content as a panel in the cloth: square, 2px seam mixed from its own cloth toward Ink, touching its neighbors.
- **Do** pick a panel's cloth by role: Soft White for undyed content panels (greeting, tools, services), Skyway for client work and contact, Morning Mist for demos and supporting links, Lilac for personal and community work only, Icy Pink only for small personal details.
- **Do** pair every category color with its text label.
- **Do** answer hover with light: mix Wax Yellow into the existing cloth (62/38) rather than lifting, shadowing or recoloring.
- **Do** set names and titles in Hahmlet 600 and everything read in Manrope, all in Ink, meta lines included.
- **Do** keep Soft White the dominant surface, roughly half of any view.
- **Do** provide a reduced-motion path (opacity only) for any new motion.

### Don't:
- **Don't** use Wax Yellow as a resting fill or panel color.
- **Don't** round corners on anything; radius is 0 throughout, chips included.
- **Don't** put gaps between panels in a cloth or float them as separate cards.
- **Don't** add empty decorative panels; every cut carries content.
- **Don't** add drop shadows to panels; the sheet is the only lifted object.
- **Don't** lay a texture over screenshots or the viewport; the weave lives inside the panels.
- **Don't** use gray or black seams; seams always derive from the panel's cloth.
- **Don't** set type in panel hues or add a dark theme; the world is light only.
- **Don't** add load animations beyond the one stitch-in.
