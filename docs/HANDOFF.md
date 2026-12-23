# Handoff: decisions so far and why

Context from Paridhi's planning chat, so Claude Code can continue without it.
The other docs are the rules. This file explains how we got there.

## Who the site is for
Recruiters and hiring managers clicking through from LinkedIn, often on a phone, for roles in
marketing analytics, marketing coordination, consumer insights, market research, and CRM/email
marketing (in that order of emphasis). LinkedIn and the resume are the formal route. The site is
the more expressive way to see the same person. It must never feel irritating or unserious.

## How the direction evolved
1. **Old site** (this repo, tag `base-website`): cream/espresso/copper, Oswald, snap-scroll.
   Felt too dark and heavy. Skills were a tag wall.
2. **Themed concepts were rejected**: a psych-lab "study" theme (too heavy on psychology/UXR),
   a field guide, a café menu, a magazine-only idea. Paridhi likes a theme feel but not a gimmick.
3. **v1 prototype** (retro collage: stamps, tickets, stickers, tape, flip cards, mood grid).
   Paridhi loved the palette, type, dark hero, photo stamp and experience stamps.
   A recruiter-style critique found: too many gimmicks, role unclear (four roles listed at once),
   results hidden behind flips and clicks, volume numbers posing as outcomes, age shown on a stamp.
4. **v2 "calm" version** was rejected as **too boring**. Lesson: don't strip the personality out.
   Keep a few strong signature moments.
5. **Final direction**: editorial magazine with a few collage details (see DESIGN.md).
   Personality comes from type, one collage object per section, and meaningful interactions tied
   to her real work (split-flap curiosity gap, postmark, will-they-buy, inbox sort, two formats).

6. **Revision (December 2026)**: after seeing stage 1, Paridhi wanted more of v1's personality back,
   done in a refined, editorial way: soft sage and butter section bands, Projects on cocoa, a small
   script accent word in every section title (replacing the "script exactly once" rule), one
   "At a glance" row of four ticket stubs after the hero, Experience moved before Projects and
   styled closely after v1 (role card with offset shadow, takeaway note on sage, tool chips).

7. **Revision (stage 3, December 2026)**: Paridhi removed the "At a glance" tickets; the key numbers
   now sit on each role card as plain stats. Experience became a horizontal swipe row with the
   stamps as its index, the "All roles" list went (every role is in the row), and the ticket style
   survives as one coffee chat ticket in Contact. "Sort the inbox" was built in the same stage.

8. **Inbox game (December 2026)**: Paridhi replaced the inbox ranking strip with "Support or
   marketing?", a drag-and-drop popup, and approved its emails and reasons.

## Positioning decisions
- Lead role: **Marketing Analytics & Consumer Insights**. UX research is background, not headline.
  Don't present her mainly as a lifecycle/CRM marketer.
- Core line: "Psychology for the why, data for the how much."
- Honest scope: she supports marketing at The Review Course, she doesn't lead it.
- Projects and builds matter as much as work experience.

## Things removed on purpose
- Any "Coming next" section or planned case studies. Only finished work is shown, except SQL
  (currently learning) and Blush (in progress).
- Constella (she didn't build it). Never mention it.
- The mood grid demo, the marquee, the ticket stubs, sticker sheets, tape, starbursts.
- Blush is a project on the site, not a site mascot. The blob only appears inside its own card.
- The old three.js / physics experiment.

## Open items (ask Paridhi, never fill in)
- Her exact part in the purchase prediction project
- One specific finding from the bank dashboards, plus the chart files
- Screenshots: Thread, Blush, the dashboard (dummy data)
- Heartstrings rating scale (needed for the chart axis)
- Approval of the original Heartstrings short story

## How to work with Paridhi
- She's learning Claude Code. Explain plainly, show diffs, ask before big or irreversible steps.
- She likes being shown options with a clear recommendation, then deciding.
- She likes short pitches over long documents.
- For new ideas mid-build: discuss here in Claude Code (use plan mode), then update the relevant
  doc in `docs/` before building, so the docs stay the source of truth.
