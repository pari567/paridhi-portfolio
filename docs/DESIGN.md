# Design

An editorial magazine with a few collage details. Not a scrapbook.
Think a well-made print feature about one person: big confident type, generous space, thin rules,
real charts and screenshots, and one tactile paper object per section at most.

Revision (December 2026): bring back more of v1's personality in a refined way: soft colour
bands, a small script accent in every section title, an "At a glance" ticket row, and an
Experience section that closely follows v1.

## Keep from the v1 prototype
- The palette and typefaces below
- The dark opening section (hero)
- The photo stamp (perforated edge) in the hero
- The experience stamps and postmark
- The experience role card (cocoa border, offset shadow), the "What I took away" note on sage,
  and tools as chips
- Ticket stubs, but only for the one "At a glance" row after the hero

## Remove from the v1 prototype
Tape, starbursts, sticker piles, the marquee, the mood grid, the ID card, illustrated project
covers, the skill sticker sheet, ticket stubs anywhere except "At a glance", and most tilting.

## Page order
1. Hero (dark): role, best-work link and resume visible within seconds
2. At a glance: one row of 4 ticket stubs (see Components)
3. Experience
4. Projects: Online Shoppers Purchase Prediction, Heartstrings Against Headlines, Bank Marketing Dashboards
5. Things I've built: Thread, Blush, Personal dashboard, AI workflows, plus a "This website" line
6. About: about text, what I'm looking for, facts list, leadership and volunteering
7. Skills: grouped list + certifications and awards
8. Your visit, analyzed
9. Contact + footer

No "Coming next" section: nothing planned or unfinished is shown, except SQL (currently
learning, under Skills) and Blush (marked In progress).

Nav, in page order: Experience · Projects · Built · About · Skills · Contact · Resume (Resume
hidden until the link exists in `site.js`). On phones, the nav collapses to the name + Resume + a menu button.

## Colour
Mostly cream and dark brown. Red is the one accent. Sage and butter appear as two softened
section bands (see Layout); at full strength, pink, sage and yellow stay small (a chart highlight,
a status tag, a ticket, the takeaway note, the pen-mark highlight).

| Token | Hex | Use |
|---|---|---|
| `--cocoa` | `#3a2118` | Hero and contact background, dark text on light |
| `--cocoa-2` | `#4a2c20` | Secondary dark surface |
| `--ink` | `#2a1711` | Body text on cream |
| `--paper` | `#f6eedc` | Main background |
| `--paper-2` | `#fbf6ea` | Raised surface (cards, report) |
| `--muted` | `#6b5246` | Secondary text on cream (passes AA) |
| `--line` | `rgba(58,33,24,.16)` | Hairline rules |
| `--cherry` | `#9b2f2b` | **Accent**: links, labels, key numbers, postmark, focus rings |
| `--butter` | `#f2d688` | Sparingly: pen-mark highlight, hero role line on dark |
| `--sage` | `#b9d4bf` | Sparingly: chart secondary series, "live" tag |
| `--sage-deep` | `#2f5d46` | Text on sage |
| `--blush` | `#e9b8b0` | Sparingly: one chart highlight or tag |
| `--sage-soft` | `#dde9dc` | Band: Things I've built (ink 13.6:1, muted 5.7:1, cherry 5.9:1) |
| `--butter-soft` | `#f8edc9` | Band: Skills (ink 14.6:1, muted 6.2:1, cherry 6.3:1) |

Contrast: body text on cream must be `--ink` or `--muted`. Never put text in sage, butter or blush
on cream. Cherry on cream is fine for text and labels. On cocoa, use paper, butter or sage for
text and accents: cherry on cocoa is only 2:1, so never use it for text or focus rings there.

## Type
| Role | Face | Notes |
|---|---|---|
| Name (hero only) | **Anton** | Uppercase, very large, tight leading (~0.86) |
| Headings, pull quotes, key numbers | **Fraunces** (soft, 500–800) | Section titles in sentence case |
| Body | **DM Sans** 400/500/700 | 16–18px, line-height ~1.6, max ~65 characters per line |
| Labels, metadata, dates, chart axes | **DM Mono** | 11–13px, uppercase, letter-spacing ~0.12em |
| Script | **Yellowtail** | "Hi, I'm" in the hero, plus exactly one small accent word in each section title (see below). Nowhere else: not in body text, notes or buttons |

**Script accents in section titles**: each section title is Fraunces with one word set in
Yellowtail, slightly smaller than the title and with a slight upward tilt (about -4°). Cherry on
light bands, butter on dark bands. Same size, tilt and treatment in every section. The titles
and their accent words live in `site.js` (`sections`), and are listed in `docs/CONTENT.md`.

Load from Google Fonts with `display=swap` and real fallbacks
(Impact / Georgia / system-ui / ui-monospace / cursive).

## Layout
- Single column of full-width bands. Content max width ~1180px. Side padding at least 16px
  (`max(16px, env(safe-area-inset-*))`).
- More empty space than v1: section padding ~96–140px desktop, ~64px phone.
- Section heading pattern: Fraunces title with one script accent word. No numbering.
- Section titles are listed in `docs/CONTENT.md` (section 17). Nav labels stay plain.
- Thin rules (`--line`) separate things. Few boxes. Shadows only on the paper objects (photo
  stamp, experience stamps, "At a glance" tickets), the experience role card's flat offset
  shadow, and the visit receipt.
- Colour bands, in page order:

  | Section | Band |
  |---|---|
  | Hero | `--cocoa`, faint grid texture (the only texture on the site) |
  | At a glance | `--paper-2` |
  | Experience | `--paper` |
  | Projects | `--cocoa` |
  | Things I've built | `--sage-soft` |
  | About | `--paper` |
  | Skills | `--butter-soft` |
  | Your visit, analyzed | `--paper` |
  | Contact | `--cocoa` |

  On cocoa bands, accents switch from cherry to butter (labels, key numbers, links, bullets,
  script accents, focus ring).
- Phone first: everything stacks to one column at ~720px and below. No horizontal page scroll.

## Collage elements (one per section at most)
| Section | Element |
|---|---|
| Hero | Photo stamp with perforated edge, slight tilt that follows the mouse |
| At a glance | Four ticket stubs |
| Projects | None. Real charts carry this section |
| Experience | Stamps + postmark, role card, takeaway note on sage. This section may carry more personality than the others |
| Things I've built | None. Real screenshots, framed simply |
| About, Skills, Contact | None |
| Your visit, analyzed | Receipt-style report (paper with a torn or zigzag bottom edge) |

Tilt is allowed only on the photo stamp and, subtly (≤2°), on the experience stamps, the
"What I took away" note and the "At a glance" tickets.

## Components
- **Buttons**: pill shape, DM Mono uppercase label. Primary: cherry fill + paper text on light,
  butter fill + cocoa text on dark. Secondary: outline. Press state looks like a rubber stamp:
  scale 0.97 + small downward shift, ~120ms.
- **Project card**: question (Fraunces italic), real chart, **result written out in plain text
  and always visible**, tools as small mono labels, link. "Read the full story" expands the card
  smoothly in place (no flip, no modal required).
- **At a glance tickets**: one row of 4 ticket stubs, notched edges and a dashed tear line,
  following v1. Each has a big number, a short label and a stub naming where the number comes
  from. Numbers and labels come from "Numbers worth showing" in `docs/CONTENT.md`; the four used
  are listed in CONTENT.md section 11. Tickets appear nowhere else. Two per row on phones.
- **Experience stamps**: perforated stamp per role with an icon, org name, year and one number
  with a tiny label under it. Selected stamp gets the postmark. A plain list of all roles is
  visible too so nobody has to click.
- **Experience role card** (as in v1): paper card with a 2px `--cocoa` border, small radius and
  a flat `8px 8px 0 --cocoa` offset shadow. Left: dates and place, role, org, context, bullets.
  Right: the "What I took away" note on `--sage` (slight tilt, Fraunces, not script), then tools
  as chips (pill, 1.5px cocoa border, DM Mono). No tape.
- **Facts list (About)**: two-column definition list with mono labels and plain values.
  No ID card, no barcode.
- **Skills**: clean grouped list (group heading + comma or dot separated items). A short
  "Used for" note appears under items that have proof. SQL is shown as "Currently learning".
  No stickers, no ratings, no percentages.
- **Charts**: hand-drawn feel is NOT wanted. Clean SVG, thin axes in `--muted`, data in `--cocoa`,
  highlight in `--cherry`, labels in DM Mono. Every chart has a text summary for screen readers.
- **Case study template**: built in stage 1, hidden until a finished case study exists in `site.js`.
  Never shows planned case studies.
  Sections: problem, my role, what I did, result, what I'd do next.

## Motion
- One main animation per section. Under 0.6s, except chart drawing.
- Easing: `cubic-bezier(.2,.8,.2,1)` for entrances, a small overshoot only for the postmark.
- Never delay reading or block scrolling. Content is visible at rest; animation only adds.
- `prefers-reduced-motion`: no movement, instant state changes, charts render complete.
- Not allowed: typing effects, particles, 3D scenes, music, custom cursor, loading screen, chatbot,
  marquees, parallax that moves text.

## Accessibility
- Visible focus ring (3px) on everything interactive: cherry on light bands, butter on dark.
- All interactions work by tap and keyboard. Hover is never the only way to see something.
- Alt text for photos and screenshots. Charts have text equivalents.
- Tap targets at least 44px.
