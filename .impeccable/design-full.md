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
  service:
    fontFamily: "Hahmlet, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.75rem, 4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Hahmlet, Iowan Old Style, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  name:
    fontFamily: "Hahmlet, Iowan Old Style, Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 600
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
  sheet-body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  nav:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  meta:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
  knot:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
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
components:
  panel-greeting:
    backgroundColor: "{colors.soft-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel-lg}"
  pin-place:
    backgroundColor: "{colors.icy-pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "2px"
    size: "1.1rem"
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
  sheet-ask:
    backgroundColor: "{colors.icy-pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
  panel-about:
    backgroundColor: "{colors.soft-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(24px, 4vw, 56px)"
  chip-about:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "4px"
    size: "1.75rem"
  services-head:
    backgroundColor: "{colors.soft-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel-lg}"
  service-panel-mist:
    backgroundColor: "{colors.morning-mist}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(24px, 3vw, 40px)"
  service-panel-white:
    backgroundColor: "{colors.soft-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(24px, 3vw, 40px)"
  link-proof:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  link-proof-hover:
    backgroundColor: "{colors.wax-yellow}"
  button-home:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.1rem"
  button-home-hover:
    backgroundColor: "{colors.wax-yellow}"
  panel-lost:
    backgroundColor: "{colors.icy-pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(24px, 4vw, 56px)"
---

# Design System: Hayoun K. Portfolio

## Overview

**Creative North Star: "The Jogakbo"**

The page is a single Korean patchwork wrapping cloth hung in morning light. Every panel is a cut of cloth carrying real content: the greeting (with the tools and the time in Los Angeles stitched into its foot), a project, a service. Panels are square-cut and fitted edge to edge on one grid, and their borders are each panel's own hue pulled toward Ink, so wherever two panels meet the borders double into a darker seam, the way kkiugi seams read on a real bojagi. Nothing floats above the cloth except the one sheet a panel unfolds into.

The palette is pale and dyed rather than bright: a Soft White ground, Morning Mist, Skyway, Lilac and Icy Pink panels, with Ink for all type and structure. Wax Yellow is not a panel color; it is light coming through the fabric, and it appears only on hover, selection and the greeting's passing type-in highlight. A static ramie weave is woven into each panel itself, while screenshots sit above it untouched. The type pairs Hahmlet, a Korean-designed serif, for names and titles with Manrope for reading. The world is light only.

Density is moderate: the work cloth fills the first viewport so the work is visible at once, and the rest of the page keeps sewing the same cloth below it with no gaps between sections: an undyed About tab beside an Icy Pink text cut, a Lilac Services tab beside a 2 x 2 of services, then the contact row, with one hem at the very end. Section headings live in narrow two-column tabs, and every course below the work cloth is only as tall as its content.

**Key Characteristics:**
- One continuous patchwork grid; panels share seams rather than sitting apart with gaps.
- Seams are 2px, mixed from the panel's own color toward Ink; adjacent seams double.
- Square corners everywhere, with no exceptions.
- Color carries meaning (project category), always paired with a text label.
- Wax Yellow is light, never fill: hover glows, selection, and nothing else.
- Motion is sparse and authored: the cloth sewn in around the greeting on load (each cut dropping in toward the centre, its stitch drawing as it lands), a typed greeting, a hover glow, one unfold.

## Colors

A soft, dyed-cloth palette in pinned proportions: mostly ground, a few cool panels, warm accents used as small personal details.

### Primary
- **Skyway** (`skyway`, oklch(79.5% 0.035 254)): the brand cloth, about 10% of the page. Client project panels (the largest panel in the cloth is a client project), the Contact panel, and the tech-stack knots inside a project sheet.

### Secondary
- **Morning Mist** (`morning-mist`, oklch(89% 0.018 179)): supporting cloth, about 15%. Demo and web-build project panels, alternate service panels, the GitHub contact panel, the sheet's seam, image well and inline code.
- **Lilac** (`lilac`, oklch(77.8% 0.047 304)): about 6%, the personal cloth. Personal and community project panels, the LinkedIn contact panel, the Services heading tab (no category meaning there: it carries no project), and the small wave chip beside the About heading.

### Tertiary
- **Icy Pink** (`icy-pink`, oklch(90.2% 0.045 8)): about 4%, the place detail. The small square pin beside Los Angeles in the greeting's foot, the pin behind the footer location mark, the About text cut, the single cut of the 404 page, and the ask in a project sheet's hem (the place detail as Hayoun's own voice: "Ask me about a project like this").
- **Wax Yellow** (`wax-yellow`, oklch(92.3% 0.077 105)): about 3%, light through the cloth. Project and contact panel hover (mixed 38% into the panel's own cloth), the nav and proof-link underline band, contact button, home button and close button hover, the sheet hem's ask (mixed 38% into its Icy Pink), email hover, the greeting's type-in highlight, `::selection`.

### Neutral
- **Soft White** (`soft-white`, oklch(98.5% 0.003 106)): the ground, about half the page. Body background, the undyed panels (greeting, the services heading and alternate service panels), the sheet surface, image mats behind screenshots, pending badges.
- **Ink** (`ink`, oklch(30.1% 0.021 266)): about 12%. All text, focus rings, the greeting caret, the contact and home button outlines, the hem stitch, and the darkening agent mixed into every seam.
- **Ink Soft** (`ink-soft`): the footer sign-off only. Derived by mixing Ink 92% with Soft White, so it stays close to full Ink. Project and sheet meta use full Ink.

### Named Rules
**The Light-Through Rule.** Wax Yellow never fills a panel at rest. It only appears as a response (hover, focus glow, selection, the greeting's passing type-in highlight), and on panels it is mixed into the panel's own cloth, not laid over it.

**The Glow-Means-Click Rule.** Only a panel that is itself a control takes the light-through hover. Static panels (greeting, About, the services heading and service panels) never glow; inside them, only the links answer.

**The Seam-From-Cloth Rule.** A panel's border is never a fixed gray or black. It is `color-mix(in oklab, <panel cloth> 78%, Ink)` at 2px, so every seam belongs to its panel, and shared edges darken naturally by doubling.

**The Label-Travels-With-Color Rule.** Category color (Skyway client, Mist demo/build, Lilac personal/community) is always accompanied by the category label in text. Color is never the only signal.

**The Ink-Only Type Rule.** All type is Ink; Ink Soft is reserved for the footer sign-off. No colored text, no type in the panel hues.

## Typography

**Display Font:** Hahmlet (with Iowan Old Style, Georgia, serif)
**Body Font:** Manrope (with system-ui, sans-serif)

**Character:** Hahmlet is a contemporary Korean-designed serif with a calm, slightly calligraphic weight at 600; it names things (the greeting, project titles, services, the email). Manrope does the reading and the labeling, quiet and even.

### Hierarchy
- **Display** (Hahmlet 600, clamp(3rem, 7vw, 5.5rem), line-height 1, -0.025em): the greeting, and the 404 title (max 14ch) as the one page that has no greeting.
- **Headline** (Hahmlet 600, clamp(1.75rem, 4.5vw, 3.75rem), line-height 1.05): the contact email.
- **Service** (Hahmlet 600, clamp(1.75rem, 4vw, 3rem), line-height 1.1, -0.015em): the name in each service panel.
- **Title** (Hahmlet 600, 1.75rem, line-height 1.1, -0.01em): section titles (About, Services, Contact), sheet titles; project panel titles scale clamp(1.25rem, 1.6vw, 1.75rem).
- **Name** (Hahmlet 600, 1.375rem, -0.01em): the site name in the header and the profile contact links. The site name drops to 1.125rem under 420px.
- **Lead** (Manrope 400, clamp(1.25rem, 2vw, 1.5rem), line-height 1.35): the one line under the greeting (max 22ch) and the first paragraph of About (line-height 1.45).
- **Body** (Manrope 400, 1.125rem, line-height 1.6): default text, About paragraphs (line-height 1.65, max 62ch), service descriptions (max 44ch); proof links take it at 600.
- **Sheet body** (Manrope 400, 1.0625rem, line-height 1.65, max 62ch): the sheet description; it steps down to 1rem under 720px.
- **Nav** (Manrope 600, 1rem): header links and the contact button; 0.9375rem under 420px.
- **Meta** (Manrope 400, 0.9375rem, line-height 1.4): project meta lines, the sheet meta, the greeting's place line (at 600, with the time at 400 in tabular figures), the tools list, the footer sign-off.
- **Knot** (Manrope 600, 0.875rem): tech knots in a sheet and pending badges.
- **Label** (Manrope 600, 0.8125rem, 0.06em, uppercase, line-height 1.3): category labels, the role line, the "Tech stack" heading inside a sheet.

### Named Rules
**The Two-Voice Rule.** Hahmlet names, Manrope explains. Headings h1 to h4 are Hahmlet 600, line-height 1.1, balanced wrap, and break anywhere rather than spill when a word outgrows its panel; paragraphs wrap with `text-wrap: pretty` so none ends on a lone word. Nothing else in the system uses a third family.

**The Labels-Sit-With-Content Rule.** The uppercase label marks a fact about the content it sits beside (a category, a status, a role). It never floats above a heading as a decorative tag.

## Layout

The work cloth is a 12-column grid whose row "courses" are minmax(clamp(180px, 22vh, 240px), auto), so a course holds its height and grows only when content needs it, and nothing is clipped. Named areas tile panels of different sizes into one rectangle with no gutters: neighboring panels share their seams. On desktop the areas run `g g g g g a a a a a a a` for two courses (greeting 5 wide beside the lead client project), then `b b b b c c c h h h h h` for two courses, then `d d d d d e e e e f f f` for two. Every cut holds content; there are no empty decorative panels. Below 1100px the grid drops to 6 columns: the greeting takes a full-width course, then the projects pair or span (a; b c; h; d f; e); the full-width cuts (a, h, e) give their screenshot a fixed 2:1 window so it never crops to a strip. Below 720px it is 2 columns with auto rows, every panel full width, and screenshots take a 16:10 frame.

Screenshots are taken out of flow (absolutely positioned, cover, top-aligned) inside their mat, so a tall image can never stretch its course; the mat flexes to fill the panel above the caption.

The greeting's foot is a band set off by a 3px double rule: the role label and the Los Angeles pin with the live time share one line (wrapping when narrow), and the six tools sit below in a 3-column grid of two even rows. The foot is a size container measured in em, so enlarged text drops the tools to 2 columns (under 15em) and then 1 (under 12em) instead of spilling into the next panel.

The page wrapper is max 1440px with a fluid side gutter of clamp(16px, 3vw, 40px). Sections are not separated: Work, About, Services and Contact are courses of one continuous cloth, their outer seams doubling where they meet, and a single dashed Ink hem runs 10px under Contact. Panel interiors pad at three steps (small for project panels, medium for contact links, large for greeting, the services heading and contact), with the About text cut at clamp(24px, 4vw, 56px) and its heading cut at the large step and service panels at clamp(24px, 3vw, 40px).

A label column (columns 1–2) carries each section's heading as a narrow tab, so short headings never fill a wide empty block. About is one course: an undyed tab and an Icy Pink text cut (3–12) that sets the lead beside the two short notes. Services follows: a Lilac tab spanning both rows, its title sticky while the services scroll, beside a 2 x 2 of services (columns 3–7 and 8–12) checkered Soft White and Mist in CSS so no two touching cuts share a hue; courses take their content's height rather than the work cloth's course. Below 1100px the tabs become strips over their content and services are 2 x 2; below 720px everything stacks and the service cloths alternate down the column. Hues are chosen so no section join puts one cloth against itself: Lilac work row, then Soft White / Icy Pink, then Lilac / Soft White and Mist, then Skyway contact. The contact row reuses the patchwork at content height: a wide Skyway panel plus one panel per profile link, each naming its network and the handle taken from its URL.

Pages other than the home cloth use the same wrapper, header and footer around a single cut: the 404 is one Icy Pink panel (min-height clamp(320px, 52vh, 520px), content set at its foot) with its stitch, a display title, one lead line and a home button.

### Named Rules
**The No-Gap Rule.** Panels in a cloth touch. Separation comes from seams and hue changes, never from gaps or whitespace between cards.

## Elevation & Depth

The system is flat. Panels have no shadows; depth is conveyed by hue change between cloths, the doubled seams, the inner dashed stitch, and the ramie weave woven into each panel (a `::before` layer, multiply blend, 14% opacity) with screenshots sitting above it. The sheet carries the weave as its own background. The single exception is the project sheet, the one object lifted off the cloth: it carries a soft ambient shadow and an Ink-tinted backdrop.

### Shadow Vocabulary
- **Sheet lift** (`box-shadow: 0 24px 60px -20px rgb(41 46 57 / 0.35)`): the open project dialog only, over a backdrop of `rgb(41 46 57 / 0.4)`.

### Named Rules
**The One-Lift Rule.** Only an opened sheet leaves the plane of the cloth. Hover never lifts or shadows a panel; it lets light through instead.

## Shapes

Every cut is square (radius 0) with no exceptions: panels, buttons, screenshot mats, the sheet, badges, tech knots, the place pin and the About chip. Line work is textile: 2px solid seams on every panel; a 1px dashed inner stitch inset 7px inside every panel except the greeting (Ink at 30%; one global `.panel > .stitch` rule), and the same stitch 7px inside the project sheet (`.sheet-stitch`, drawn with the sheet's unfold, never sewn in); a 2px dashed Ink hem (55% opacity, 10px below) once, under the Contact row at the end of the cloth; 3px double rules at the greeting's foot (Soft White 55% toward Ink) and above the sheet's tech stack (Mist toward Ink); 1px seams around screenshots mixed 40% toward Ink.

## Components

### Panel (the cloth piece)
The unit of the whole system, defined once for every page in the layout. A square-cut block whose background is set by one variable (its cloth) and whose 2px border is that cloth mixed 22% toward Ink. Each panel carries the ramie weave in its own `::before` layer (multiply, 14%). Greeting, About and the services heading are Soft White; service panels alternate Mist and Soft White; projects take their category's cloth.

### Greeting Panel
- **Structure:** the display greeting, the lead line, then a foot band pushed to the bottom (margin-top auto) under a 3px double rule.
- **Foot band:** the "Frontend web developer" label and the place line (Icy Pink square pin, Los Angeles at 600, the live time at 400 in tabular figures, ticking on each minute boundary; the time stays hidden until the script fills it) on one line; below, the six tools (icon plus name, meta size) in a 3-column grid.
- **Type-in:** the h1 holds a visually hidden copy for screen readers and an aria-hidden typed copy. Every letter is laid out from the start and hidden, so line breaks never move; letters are revealed one every 0.08s (after 0.4s) on a Wax Yellow highlight with an Ink caret riding the newest letter. When the line completes, the highlight fades (0.6s) and the caret blinks three times and rests hidden. If the script arrives more than 300ms after first contentful paint (a slow load), the greeting has already been read, so it stays as it is and is never retyped.

### Project Panel (signature)
- **Structure:** dashed inner stitch, a screenshot in a 1px-seamed Soft White mat (image absolutely positioned, cover, top-aligned), then a Hahmlet title and a meta line (label and subject, both in Ink, set inline so a long subject wraps beside its label).
- **Interaction:** one transparent button covers the whole panel, so the cloth piece is the target. Focus ring is 2px Ink, inset 8px.
- **Hover / Focus:** light through the cloth. Background mixes to 62% cloth / 38% Wax Yellow, the seam deepens to 55% cloth, the screenshot scales to 1.02 over 0.6s; colors ease over 0.35s on the shared ease-out curve.
- **Pending state:** a square Soft White badge with a 1px Ink border, bottom-left over the screenshot.

### Project Sheet (dialog)
- **Shape:** square, 2px Mist-to-Ink seam, Soft White with the ramie weave, the sheet lift shadow. Up to 1200px wide, two columns (image well 1.6fr, text 1fr), each scrolling independently; single column under 720px.
- **Stitch:** the sheet is cloth too, so it carries the panels' 1px dashed inner stitch (Ink at 30%), 7px inside the dialog edge. It sits above the content (the phone's pinned hem included) and below the close button, and arrives with the unfold; it is never sewn in.
- **Close:** 44px square icon button top-right, 0.75rem in so the stitch frames it, Wax Yellow on hover. Bare on desktop; under 720px, where the text scrolls beneath it, it is pinned to the dialog and carries the sheet's own cloth (Soft White with a 1px seam, Soft White 70% toward Ink).
- **Hem:** the sheet's last word, under a 3px double rule (Mist toward Ink). The ask is always there: "Ask me about a project like this", a mailto whose subject names the project ("About <title>"), set as an Icy Pink scrap with a 2px seam (Icy Pink 72% toward Ink), envelope icon, Manrope 600, at least 48px tall, letting Wax light through on hover and focus. Beneath it, "Visit site" and "Code" text links (Manrope 600, 0.9375rem, arrow icon, new tab, announced as such) appear only when the project's optional `site` / `code` URL is set; a project without one shows the ask alone. On desktop the hem is pinned to the foot of the text column while the description scrolls above it; under 720px it is a sticky Soft White strip at the sheet's bottom edge, in thumb reach. No motion of its own.
- **Without script:** the panel button and close button open and close the dialog natively (`command` / `commandfor`, `closedby="any"`); the script removes those and takes over with the unfold.
- **Tech stack:** under a 3px double rule, square Skyway knots with a 1px seam (Skyway 70% toward Ink).

### Navigation
Hahmlet site name left; Manrope 600 links right in the order Work, About, Services, Contact. Text links reveal a Wax Yellow band from the baseline (0 to 40% height, 0.25s). Contact is the one bordered control in the header: 2px Ink square outline, padding 0.45rem 1rem, filling Wax Yellow on hover. Every link carries an invisible hit area (8px above and below, 4px each side) so it is at least 44px tall to a finger while drawn unchanged. Links point at `/#section`, so they work from every page. Under 420px the header tightens and the Work link hides, since the work starts right under the header.

### About Panel
One undyed Soft White panel with the standard seam and weave, padded clamp(24px, 4vw, 56px). Heading and text split 5:7: the Hahmlet "About" title with a square Lilac chip (1.75rem, 4px padding) holding a wave icon, and up to three paragraphs at max 62ch, the first set at lead size.

### Services Cloth
A second, smaller cloth: a Soft White heading panel and four service panels alternating Morning Mist and Soft White, each with the 7px dashed inner stitch. Each service carries its Hahmlet name, a one-line description, and, where a project proves it, a proof link at the panel foot (margin-top auto) so links align across a row. The proof link is Manrope 600 with a 1px underline; on hover a Wax Yellow band rises from the baseline and the arrow nudges 3px right (0.25s). The panels themselves take no hover glow; they are not controls. Clicking a proof link scrolls to its project panel and opens its sheet. It joins Contact directly; the hem sits under Contact, not here.

### Contact Row
A wide Skyway panel holding the Hahmlet title and the email as the page's largest link (2px underline, Wax Yellow on hover), followed by one cloth panel per profile (GitHub in Mist, LinkedIn in Lilac) with icon and Hahmlet name; they take the light-through hover. A footer sign-off in Ink Soft (the token's only use) carries a small Icy Pink square behind the location pin.

### Home Button
The bordered control outside the header, used on the 404 page to return to the work: Manrope 600, 2px Ink square outline, padding 0.6rem 1.1rem, no underline, filling Wax Yellow on hover (0.25s ease-out). It is the contact button's sibling, one step larger.

### Email Signature
The system carried into Outlook (`src/components/esig.astro`, previewed at `/sigPreview`): a 440px cloth of two courses cut at different lines, then the dashed hem. Course 1: the undyed name panel (no stitch, like the greeting; Hahmlet name, a 3px double rule, the role and an Icy Pink place patch) beside GitHub on Mist; course 2: contact on Skyway beside the site on Soft White. Email clients drop web fonts, stylesheets and `color-mix()`, so it is table layout with inline styles, fixed heights, and seams and stitches pre-mixed in OKLab to solid hex (seam = cloth 78% toward Ink, stitch = Ink 30% over the cloth). Labels are 11px uppercase Manrope 600; values are 16px Hahmlet 600, underlined. Its stitch sits 6px in rather than 7px.

### Motion
- **Sew-in:** the greeting is the only panel on screen at first paint. Every other panel is hidden before paint by a `sew` class on <html> (only on pages that pass `sew`; dropped after 3s if the script never runs). Waiting panels are hidden by opacity only, never visibility, so they stay in the tab order, the accessibility tree and find-in-page; a panel that takes focus before or during its drop settles in place at once. Each panel is laid onto the cloth like a cut of fabric: it starts up to 160px above (18% of the viewport height, at least 80px) and up to 180px out to its own side in proportion to its distance from the page's centre line, turned up to 3° away from the centre, at 1.06 scale and carrying the sheet's lift shadow, then settles flat, square and shadowless (1.05s expo.out; opacity arrives in its first 0.18s so the fall itself is seen). Panels drop one after another in reading order (stagger capped at 0.08s / 0.6s per batch); the first view starts 0.5s after load (0.1s after a slow load), the rest arrive section by section via ScrollTrigger.batch at 92% of the viewport. While the first view drops, `main` is clipped at the nav's lower edge so the top row slides out from under the nav. Centred cuts, and every cut in the one-column phone layout, drop straight down. `body` clips horizontal overflow. The shadow is the One-Lift Rule's sheet shadow, borrowed only while a panel is in the air; at rest the sheet is still the only lifted object.
- **Stitch-in (needle and thread):** every panel but the greeting is sewn on its own clock, 0.32s into its drop (once it reads as landed), never tied to the batch. A temporary SVG over the stitch traces it from the top-left corner clockwise (top, right, bottom, left) at about 1300px/s, clamped to 0.9–1.8s per panel, power1.inOut. The dashed thread appears one whole stitch at a time (6px pitch: 3px dash, 3px gap) behind a 4px square Ink needle; when the loop closes the real CSS stitch takes over, the needle lifts 6px and fades (0.25s) and the SVG is removed.
- **Greeting type-in:** the second load moment, described under Greeting Panel. Together with the sew-in, these are the only load animations.
- **Unfold:** a GSAP Flip fit scales the dialog from the clicked panel's screenshot to its full size (0.45s power3.out), then the text and close button fade up 12px (0.3s, 0.04s stagger). Closing reverses it (0.35s power3.inOut) and may interrupt an unfold.
- **State transitions:** the shared ease-out `cubic-bezier(0.16, 1, 0.3, 1)` at 0.2 to 0.35s.
- **Reduced motion:** panels fade in place without moving (0.35s); no stitch-in and no type-in (the full greeting shows at once); the sheet opens and closes with a 0.15s opacity fade; smooth scrolling is off.

## Do's and Don'ts

### Do:
- **Do** build new content as a panel in the cloth: square, 2px seam mixed from its own cloth toward Ink, touching its neighbors.
- **Do** pick a panel's cloth by role: Soft White for undyed content panels (greeting, About, the services heading), Skyway for client work and contact, Morning Mist for demos, supporting links and alternate service panels, Lilac for personal and community work and the About chip only, Icy Pink only for small place details and the sheet hem's ask.
- **Do** pair every category color with its text label.
- **Do** answer hover on a panel that is a control with light: mix Wax Yellow into the existing cloth (62/38) rather than lifting, shadowing or recoloring.
- **Do** set names and titles in Hahmlet 600 and everything read in Manrope, all in Ink, meta lines included.
- **Do** keep Soft White the dominant surface, roughly half of any view.
- **Do** provide a reduced-motion path (opacity only, or the final state) for any new motion.
- **Do** hide content waiting to animate in by opacity only, so it stays focusable and findable, and settle it at once when it takes focus.
- **Do** give every control a 44px target, with an invisible hit area where the drawn control is smaller.
- **Do** pre-mix seam and stitch colors to solid hex wherever `color-mix()` cannot run (email), using the same ratios as the site.

### Don't:
- **Don't** use Wax Yellow as a resting fill or panel color.
- **Don't** round corners on anything; radius is 0 throughout, chips included.
- **Don't** put gaps between panels in a cloth or float them as separate cards.
- **Don't** add empty decorative panels; every cut carries content.
- **Don't** add drop shadows to panels; the sheet is the only lifted object.
- **Don't** lay a texture over screenshots or the viewport; the weave lives inside the panels.
- **Don't** use gray or black seams; seams always derive from the panel's cloth.
- **Don't** set type in panel hues or add a dark theme; the world is light only.
- **Don't** add load animations beyond the sew-in (with its stitch-in) and the greeting type-in.
