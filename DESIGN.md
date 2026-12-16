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

<!-- impeccable:design-map -->
Name: Hayoun K. Portfolio
Colors: primary: skyway #adbed3; secondary: morning-mist #cfdfdb; tertiary: icy-pink #fbd3d9; neutral: soft-white #fafaf8; secondary: lilac #bdb0d0; tertiary: wax-yellow #ede9ad; neutral: ink #292e39 (+1 more in the sidecar)
Fonts: Hahmlet (display, headline, service, title, name); Manrope (lead, body, sheet-body, nav, meta, knot, label)
Spacing: seam 2px, panel-sm clamp(14px, 1.6vw, 22px), panel-md clamp(16px, 2vw, 28px), panel-lg clamp(20px, 3vw, 44px), gutter clamp(16px, 3vw, 40px), course clamp(180px, 22vh, 240px)
Radius: none 0
North Star: "The Jogakbo"
Rules:
- The Light-Through Rule. Wax Yellow never fills a panel at rest.
- The Glow-Means-Click Rule. Only a panel that is itself a control takes the light-through hover.
- The Seam-From-Cloth Rule. A panel's border is never a fixed gray or black.
- The Label-Travels-With-Color Rule. Category color (Skyway client, Mist demo/build, Lilac personal/community) is always accompanied by the category label in text.
- The Ink-Only Type Rule. All type is Ink; Ink Soft is reserved for the footer sign-off.
- The Two-Voice Rule. Hahmlet names, Manrope explains.
- The Labels-Sit-With-Content Rule. The uppercase label marks a fact about the content it sits beside (a category, a status, a role).
- The No-Gap Rule. Panels in a cloth touch.
- The One-Lift Rule. Only an opened sheet leaves the plane of the cloth.
Elevation:
- Sheet lift: 0 24px 60px -20px rgb(41 46 57 / 0.35)
Don't:
- Don't use Wax Yellow as a resting fill or panel color.
- Don't round corners on anything; radius is 0 throughout, chips included.
- Don't put gaps between panels in a cloth or float them as separate cards.
- Don't add empty decorative panels; every cut carries content.
- Don't add drop shadows to panels; the sheet is the only lifted object.
- Don't lay a texture over screenshots or the viewport; the weave lives inside the panels.
- Don't use gray or black seams; seams always derive from the panel's cloth.
- Don't set type in panel hues or add a dark theme; the world is light only.
- Don't add load animations beyond the sew-in (with its stitch-in) and the greeting type-in.
Do:
- Do build new content as a panel in the cloth: square, 2px seam mixed from its own cloth toward Ink, touching its neighbors.
- (+9 more)
Map: src/components/esig.astro
Full: .impeccable/design-full.md (read a section when you need its detail)
