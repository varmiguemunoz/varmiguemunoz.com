---
name: varmiguemunoz
description: Personal site and funnel of Miguel Angel Muñoz, AI Integration Engineer. Same family as AliMunozAdvisory, Pintoso and Sprintos.
colors:
  charcoal: "#171513"
  charcoal-raised: "#201d1a"
  charcoal-high: "#2b2723"
  line: "#3a352f"
  cream: "#f3e8c9"
  cream-dim: "#cfc4a6"
  sand: "#c9b99a"
  orange: "#e77b32"
  orange-lift: "#f08b45"
  orange-deep: "#c9621e"
  orange-ink: "#9c4512"
  sage: "#9cb778"
  mustard: "#ddb64f"
  coral: "#d96c5c"
  dusk: "#91b3c6"
typography:
  display:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "3.4375rem"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  heading:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "3.4375rem"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  display-close:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "4.8125rem"
    fontWeight: 400
    lineHeight: 1
  figure:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "5.25rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.04em"
  figure-tile:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "1.71875rem"
    fontWeight: 400
    lineHeight: 1.15
  quote:
    fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 500
    lineHeight: 1.3
  lead:
    fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lg:
    fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
  body:
    fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
  chat:
    fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.375
  small:
    fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  console:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
  micro:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0.06em"
  stamp:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    letterSpacing: "0.06em"
rounded:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "22px"
  pill: "999px"
spacing:
  gutter: "2rem"
  section: "7.5rem"
  wrap: "1200px"
  read: "44rem"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.charcoal}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.orange-lift}"
  button-ghost:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "56px"
  button-dark:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "56px"
  card:
    backgroundColor: "{colors.charcoal-raised}"
    textColor: "{colors.cream}"
    rounded: "{rounded.lg}"
    padding: "40px"
---

# Design System: varmiguemunoz

## Overview

**Creative North Star: "The working desk"**

A dark desk where the work is visible. The first viewport puts the contact form next to the offer, and the page reads like a funnel: proof, client reviews in motion, method, the companies and open source code, the two questions everyone asks, the guarantee, and one action repeated, book a free discovery call.

The site belongs to the same family as AliMunozAdvisory, Pintoso and Sprintos: charcoal ground, cream type, one orange for action, the cube isotipo and the Departure Mono display face. It drops mascots and playful voice for a direct, first person, B2B register.

## Colors

- **Orange** is action only: buttons, the highlight box behind the key phrase, the announcement bar, the closing band and the 3px top rule on working cards. Orange ink `#9c4512` replaces it on cream. Hover lifts to `#f08b45`.
- **Charcoal** is the ground. Raised surfaces step to `#201d1a` and `#2b2723`, separated by `#3a352f` hairlines.
- **Cream** is primary type and the ground of the process band. Cream dim for secondary copy, sand for fine print and labels.
- **Dusk** (dusty blue) is the agent's voice: its chat bubbles.
- **Sage** is a confirmed check and live status. **Coral** marks what is not included and form errors. **Mustard** marks prices, metrics on project rows and quote marks.

## Typography

Two faces, both self hosted as Latin subsets in `public/fonts`.

- **Departure Mono** carries headings, big figures, prices, the wordmark and small uppercase marks.
- **Montserrat** (variable, 100 to 900) carries every sentence people read: leads, body, lists, form labels and buttons at 600.

Hierarchy comes from Departure size steps and Montserrat weight steps.

### Named Rules

- **The No Eyebrow Rule.** No small labels above headings.
- **The Mono Is Display Rule.** Departure Mono never sets a paragraph.
- **The One Highlight Rule.** One orange highlight box per heading, on the phrase that carries the promise.

## Layout

The wrap is 1200px with a 2rem gutter, and sections are up to 7.5rem tall. Section heads use a 1.1fr/0.9fr split, with the heading on the left and the lead on the right.

- **Hero:** copy and trust row on the left, the contact form card on the right. It stacks under 1024px.
- **Cases and companies:** ruled ledgers, not card grids.
- **Process:** the single cream band.
- **Blog and legal pages:** a single 44rem reading column.

## Components

- **Lead form card (hero and contact):** a raised card with an orange top rule holding the dForms contact form (one page, Montserrat, brand colors, no header). The hero card adds a short title and note above the form.
- **Review rows:** full width rows of review cards (raised charcoal, quote, author, a mono platform chip with a colored dot) mixed with proof tiles. Cards keep a fixed width so each row reads at a steady pace.
- **Ledger rows:** big Departure figures with a label, the system name, a summary and stack chips.
- **Scope pair:** an orange bordered "You get" card next to a quiet "You don't get" card.
- **Stamp:** a dashed sage circle rotated -6deg for the free discovery call and the guarantee.
- **Mid CTA:** the primary button plus one line of fine print, after each proof section.
- **Sticky bar:** a fixed bottom bar with "Free discovery call" and a primary button on every marketing page.
- **Closing band:** a full orange section with the close headline and a dark button.

## Motion

Motion lives in a few authored moments:

- Hero words rise, then the highlight box sweeps.
- Sections reveal with CSS `animation-timeline: view()` where supported.
- Client reviews slide in two full width rows in opposite directions, mixed with proof tiles (a figure on orange or mustard, the cube logo). Hovering or touching a card stops only that row where it is; a pause button stops both, and the rows stop while offscreen. Reduced motion shows still rows that scroll by hand.

Content is visible by default without JS and under reduced motion. No GSAP.

## Do's and Don'ts

- **Do** label demonstration data as illustrative and keep client names private.
- **Do** keep every CTA pointing to the free discovery call or the contact form.
- **Do** keep a public rate off the site. Pricing is quoted after the discovery call.
- **Don't** add a mascot, emoji, countdowns or invented proof.
- **Don't** set paragraphs in Departure Mono.
- **Don't** use gradients, glass or glows as decoration.
