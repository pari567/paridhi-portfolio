# Design

## Changes on December 29, 2026 (these replace anything older below)

- **Projects:** "Will they buy?" is playable on the page and leads the section. Two smaller cards sit under it. All three open the same project panel. The bank card shows a small age chart, not the heatmap.
- **Things I've built:** two colour tiles (Thread with a phone screenshot, Blush with a working check-in), then two short text entries. The Blush character on the site is an original drawing in `src/interactions/blush/`. Don't use the PNG character from the app.
- **Experience:** no "What I took away" notes.
- **About and Skills:** shorter. Each skill is listed once, with certifications beside the list.
- **Script lettering:** only in the hero, "Work experience" and "Let's talk".
- **Stamp edges:** every edge where a dark band meets a light one is perforated (`src/index.css`).
- **Ticket:** the stub on the coffee chat ticket tears off and copies the email (`tearTicket` flag).
- **Section padding:** `--section-pad` is `clamp(56px, 7.4vw, 100px)`.

An editorial magazine with a few collage details. Not a scrapbook.
Think a well-made print feature about one person: big confident type, generous space, thin rules,
real charts and screenshots, and one tactile paper object per section at most.

Revision (December 2026): bring back more of v1's personality in a refined way: soft colour
bands, a small script accent in every section title, and an Experience section that closely
follows v1.

Revision (stage 3, December 2026): the "At a glance" ticket row is gone. Its numbers moved onto
the role cards as plain stats, Experience became a swipeable row of role cards, and the ticket
style is now one single ticket in Contact.

Revision (Projects cards, December 2026): Projects is now an asymmetric spread of three cards that
open into a panel, instead of three full-length write-ups down the page.

## Keep from the v1 prototype
- The palette and typefaces below
- The dark opening section (hero)
- The photo stamp (perforated edge) in the hero
- The experience stamps and postmark
- The experience role card (cocoa border, offset shadow), the "What I took away" note on sage,
  and tools as chips
- The ticket stub, but only as the one coffee chat ticket in Contact

## Remove from the v1 prototype
Tape, starbursts, sticker piles, the marquee, the mood grid, the ID card, illustrated project
covers, the skill sticker sheet, tickets anywhere except the one in Contact, and most tilting.

## Page order
1. Hero (dark): role, best-work link and resume visible within seconds
2. Experience
3. Projects: Online Shoppers Purchase Prediction, Heartstrings Against Headlines, Bank Marketing Dashboards
4. Things I've built: Thread, Blush, Personal dashboard, AI workflows, plus a "This website" line
5. About: about text, what I'm looking for, facts list, leadership and volunteering
6. Skills: grouped list + certifications and awards
7. Your visit, analyzed
8. Contact + footer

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
| `--butter` | `#f2d688` | Sparingly: pen-mark highlight, hero role line on dark, the Patanjali stamp (cocoa on butter 10.5:1) |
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
  stamp, experience stamps), the experience role card's flat offset
  shadow, and the visit receipt.
- Colour bands, in page order:

  | Section | Band |
  |---|---|
  | Hero | `--cocoa`, faint grid texture (the only texture on the site) |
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
| Projects | None. Real charts carry this section |
| Experience | Stamps + postmark, role card, takeaway note on sage. This section may carry more personality than the others |
| Things I've built | None. Real screenshots, framed simply |
| About, Skills | None |
| Your visit, analyzed | Receipt-style report (paper with a torn or zigzag bottom edge) |
| Contact | One ticket: the coffee chat |

Tilt is allowed only on the photo stamp and, subtly (≤2°), on the experience stamps, the
"What I took away" note and the Contact ticket.

## Components
- **Buttons**: pill shape, DM Mono uppercase label. Primary: cherry fill + paper text on light,
  butter fill + cocoa text on dark. Secondary: outline. Press state looks like a rubber stamp:
  scale 0.97 + small downward shift, ~120ms.
- **Projects spread**: an asymmetric magazine spread on the cocoa band, never a uniform row.
  Desktop: Online Shoppers is one large feature card on the left (about 7 of 12 columns), with
  Heartstrings and Bank Marketing stacked on the right, together as tall as the feature card.
  At 960px and below the cards stack, feature card first.
- **Project card**: a clean editorial card. 1px `--line-dark` border, small radius, generous
  padding, no shadow, no tilt, and no polaroid, stamp or tape styling. From top to bottom: the real
  chart as the cover (static and small), a mono tag in butter, the Fraunces title, **one plain line
  with the key result**, and "Open project" with an arrow. The whole card is clickable. On hover or
  focus the border turns butter. Covers: SHAP bars (Online Shoppers), the 3.20 and 2.67 bars
  (Heartstrings), a snapshot of Paridhi's own heatmap on `--paper-2` (Bank).
- **Project panel**: the opened card. Cocoa with a thin border, up to 1180px wide, over a dimmed page;
  a full-screen sheet on phones. A slim bar with the tag and a round close button stays in view.
  Below it: title, question, then rows with a mono label on the left and text on the right (stacked on
  phones), separated by thin rules, then the chart and the interactive part at full width, then tools
  and the GitHub link. The result is plain text in here too, never only in a chart.
- **Contact ticket**: the only ticket on the site. Paper stub with notched edges and a dashed tear
  line, following v1: "Admit one" on the stub, then "Coffee chat" and "Vancouver or video call".
  The contact buttons sit directly under it. It is not a button itself.
- **Experience stamps** (the index above the cards): one perforated stamp per role with only an
  icon, company and year. No numbers. Each role has its own tone: cherry, sage-deep, muted, cocoa,
  and butter with cocoa text for Patanjali. The role in view gets the postmark. Stamps are links to
  their role. On narrow screens the stamps scroll sideways and the current one stays in view.
- **Experience swipe row**: one role card visible at a time in a horizontal CSS scroll-snap row.
  Previous and next round arrow buttons (44px) and a "1 / 5" count sit between the stamps and the
  cards. The row is as tall as the role in view, so short roles leave no empty space. Every role's
  title, company and dates are on its card, so there is no separate "All roles" list.
- **Experience role card** (as in v1): paper card with a 2px `--cocoa` border, small radius and
  a flat `8px 8px 0 --cocoa` offset shadow. Left: dates and place, role, org, context, bullets.
  Right: the key numbers, the "What I took away" note on `--sage` (slight tilt, Fraunces, not
  script), then tools as chips (pill, 1.5px cocoa border, DM Mono). On phones the numbers sit
  side by side above the bullets. No tape.
- **Role stats**: 1 to 3 plain numbers per role. Large Fraunces number in `--cherry`, small mono
  label beside it, thin rules between. No boxes, no tickets. Values are listed in
  `docs/CONTENT.md` section 11.
- **Support or marketing? popup** (opened from The Review Course card, under a dashed rule): paper
  dialog with the role card's cocoa border, or a full-screen sheet on phones. Envelopes have a thin
  cherry and sage-deep airmail edge and a small perforated stamp. The sage SUPPORT and butter MARKETING
  trays have a dark back wall and a thick front lip, with perforated stamp labels (paper text on
  sage-deep and on cherry). The large postmark is the v1 ring with the word on a bar across it; the
  score uses the same mark. Inside the popup, envelopes may tilt and cast a soft shadow.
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
