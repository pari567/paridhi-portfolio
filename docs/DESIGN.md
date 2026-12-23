# Design

An editorial magazine with a few collage details. Not a scrapbook.
Think a well-made print feature about one person: big confident type, generous space, thin rules,
real charts and screenshots, and one tactile paper object per section at most.

## Keep from the v1 prototype
- The palette and typefaces below
- The dark opening section (hero)
- The photo stamp (perforated edge) in the hero
- The experience stamps and postmark

## Remove from the v1 prototype
Tape, starbursts, sticker piles, the ticket stubs, the marquee, the mood grid, the ID card,
illustrated project covers, the skill sticker sheet, and most tilting.

## Page order
1. Hero (dark): role, best-work link and resume visible within seconds
2. Projects: Online Shoppers Purchase Prediction, Heartstrings Against Headlines, Bank Marketing Dashboards
3. Experience
4. Things I've built: Thread, Blush, Personal dashboard, AI workflows, plus a "This website" line
5. About: about text, what I'm looking for, facts list, leadership and volunteering
6. Skills: grouped list + certifications and awards
7. Your visit, analyzed
8. Contact + footer

No "Coming next" section: nothing planned or unfinished is shown, except SQL (currently
learning, under Skills) and Blush (marked In progress).

Nav: About · Experience · Projects · Built · Skills · Contact · Resume (Resume hidden until the
link exists in `site.js`). On phones, the nav collapses to the name + Resume + a menu button.

## Colour
Mostly cream and dark brown. Red is the one accent. Pink, sage and yellow appear sparingly
(a chart highlight, a status tag, the pen-mark highlight), never as big section fills.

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

Contrast: body text on cream must be `--ink` or `--muted`. Never put text in sage, butter or blush
on cream. Cherry on cream is fine for text and labels.

## Type
| Role | Face | Notes |
|---|---|---|
| Name (hero only) | **Anton** | Uppercase, very large, tight leading (~0.86) |
| Headings, pull quotes, key numbers | **Fraunces** (soft, 500–800) | Section titles in sentence case or uppercase, choose one and keep it |
| Body | **DM Sans** 400/500/700 | 16–18px, line-height ~1.6, max ~65 characters per line |
| Labels, metadata, dates, chart axes | **DM Mono** | 11–13px, uppercase, letter-spacing ~0.12em |
| Script | **Yellowtail** | **Exactly once on the whole site**: "Hi, I'm" in the hero |

Load from Google Fonts with `display=swap` and real fallbacks
(Impact / Georgia / system-ui / ui-monospace / cursive).

## Layout
- Single column of full-width bands. Content max width ~1180px. Side padding at least 16px
  (`max(16px, env(safe-area-inset-*))`).
- More empty space than v1: section padding ~96–140px desktop, ~64px phone.
- Section heading pattern: small DM Mono label (e.g. `02 · PROJECTS` only if numbering is kept
  consistently, otherwise just the name) + Fraunces title + one-line intro on the right on desktop.
- Section names are plain: About, Experience, Projects, Things I've built, Skills, Contact.
  Plus "Your visit, analyzed".
- Thin rules (`--line`) separate things. Few boxes. Shadows only on the two paper objects
  (photo stamp, experience stamps) and the visit receipt.
- Backgrounds: hero and contact are `--cocoa`. Everything else alternates `--paper` / `--paper-2`.
  A faint grid texture is allowed in the hero only.
- Phone first: everything stacks to one column at ~720px and below. No horizontal page scroll.

## Collage elements (one per section at most)
| Section | Element |
|---|---|
| Hero | Photo stamp with perforated edge, slight tilt that follows the mouse |
| Projects | None. Real charts carry this section |
| Experience | Stamps + postmark |
| Things I've built | None. Real screenshots, framed simply |
| About, Skills, Contact | None |
| Your visit, analyzed | Receipt-style report (paper with a torn or zigzag bottom edge) |

Tilt is allowed only on the photo stamp and, subtly (≤2°), on the experience stamps.

## Components
- **Buttons**: pill shape, DM Mono uppercase label. Primary: cherry fill + paper text on light,
  butter fill + cocoa text on dark. Secondary: outline. Press state looks like a rubber stamp:
  scale 0.97 + small downward shift, ~120ms.
- **Project card**: question (Fraunces italic), real chart, **result written out in plain text
  and always visible**, tools as small mono labels, link. "Read the full story" expands the card
  smoothly in place (no flip, no modal required).
- **Experience stamps**: perforated stamp per role with an icon, org name, year and one number.
  Selected stamp gets the postmark. A plain list of all roles is visible too so nobody has to click.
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
- Visible focus ring (cherry, 3px) on everything interactive.
- All interactions work by tap and keyboard. Hover is never the only way to see something.
- Alt text for photos and screenshots. Charts have text equivalents.
- Tap targets at least 44px.
