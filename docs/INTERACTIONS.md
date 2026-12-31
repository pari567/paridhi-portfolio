# Interactions

## Changes on December 29, 2026 (these replace anything older below)

- **Projects:** "Will they buy?" is playable on the page and leads the section. Two smaller cards sit under it. All three open the same project panel. The bank card shows a small age chart, not the heatmap.
- **Things I've built:** two colour tiles (Thread with a phone screenshot, Blush with a working check-in), then two short text entries. The Blush character on the site is an original drawing in `src/interactions/blush/`. Don't use the PNG character from the app.
- **Experience:** no "What I took away" notes.
- **About and Skills:** shorter. Each skill is listed once, with certifications beside the list.
- **Script lettering:** only in the hero, "Work experience" and "Let's talk".
- **Stamp edges:** every edge where a dark band meets a light one is perforated (`src/index.css`).
- **Ticket:** the stub on the coffee chat ticket tears off and copies the email (`tearTicket` flag).
- **Section padding:** `--section-pad` is `clamp(56px, 7.4vw, 100px)`.

Build in this order, one stage each, and keep the site working after every one.
Each has a flag in `src/config/features.js`. With a flag off, the section shows its plain,
complete version.

## Global rules
- One main animation per section. Under 0.6s, except chart drawing.
- Never delay reading or block scrolling. Content is readable before and without any animation.
- Every interaction is optional and switched by one flag.
- Works by tap and keyboard. Hover is never required.
- `prefers-reduced-motion`: no movement. Show the end state instantly.
- Smooth on a mid-range phone: animate only `transform` and `opacity`, lazy-load heavy code,
  pause anything off-screen.
- Not allowed: typing effects, particles, 3D scenes, music, custom cursor, loading screen, chatbot.
- Never invent facts, results or data. Fictional content (emails, the short news story) is
  labelled as fictional on the page.

```js
// src/config/features.js (shape)
export const features = {
  splitFlapHero: true,      // 1  (now the v1-style word swap; name kept)
  postmarkStamps: true,     // 2
  visitReport: true,        // 3
  chartDraw: true,          // 4
  willTheyBuy: true,        // 5
  sortTheInbox: true,       // 6
  twoFormats: true,         // 7
  bankEmbeds: true,         // 8
  blushBlob: true,          // 9
  smallTouches: true,       // photo tilt, stamp-press buttons, card expand animation
  postmarkSound: false,     // optional thud sound for 2, off by default
};
```

---

## 1. Hero: word swap (v1 style)
- Changed in December 2026: Paridhi tried a split-flap board and preferred v1's look, so this
  follows `docs/reference/v1-prototype.html`. The flag keeps its old name, `splitFlapHero`.
- "Why do people **click**?" The last word sits on a small butter chip (cocoa italic text,
  tilted -1.5°) and swaps every ~2.2s through the list in `docs/CONTENT.md` section 3:
  click → subscribe → come back → skip the email → buy → say yes → scroll past → (loop).
  Each swap: the old word tips away (rotate 4°, up 6px, scale .92, fade, ~220ms), then the new
  word lands with a small overshoot (~350ms). Pauses when the hero is off-screen.
- The question stays a moderate size (about 30–42px), not a giant headline. On phones the
  word sits on its own line so long words never reflow the page.
- The word is a button. Clicking or pressing Enter/Space stops the swapping and reveals, under
  the question: **"You just did. Curiosity gap."** Clicking again resumes.
- Screen readers: the question is read once with "click"; the changing word is `aria-hidden`,
  the reveal line is announced politely.
- Reduced motion: no tilt or fade. The word swaps instantly.
- Off: static "Why do people click?" with "click" on the chip.

## 2. Experience: swipe row, stamps and postmark
- The roles are a horizontal row of cards, one visible at a time, built on CSS scroll-snap.
- Ways to move: swipe, horizontal trackpad scroll, the previous and next buttons, the left and
  right arrow keys (when focus is anywhere in the stamps, buttons or cards), or a stamp.
- No scroll-jacking: vertical scrolling is never intercepted. A swipe moves one card at a time.
- The stamp row above is the index. Each stamp is a link: click, tap or Enter brings its role into
  view. The current one has `aria-current`.
- The stamp of the role in view gets the postmark: it lands with a quick "thud" (scale about 1.35
  to 1 with a tiny overshoot) and the stamp's paper shakes 1 to 2px. Under 0.6s in total. Jumping
  across several roles stamps only the one you land on.
- The Review Course is first and already postmarked on load, without animation.
- The row takes the height of the role in view, so the page never gets longer than the longest role.
- `postmarkStamps` controls only the thud and shake. With it off, the postmark simply appears, and
  the swipe row, buttons, keys and stamp links all still work.
- Optional thud sound behind `postmarkSound` (off by default, not built yet).
- Reduced motion: the row jumps instead of gliding, and the postmark appears with no scale or shake.

## 3. Your visit, analyzed
- A clean analytics-style report near the end, styled as a printed receipt (the section's one
  collage element). When it scrolls into view it fills in line by line (each line ≤150ms, total
  under ~1.2s; reduced motion: all at once).
- Lines:
  - **First click**: the first thing the visitor clicked or tapped (e.g. "The changing word in the hero").
  - **Scroll depth**: deepest point reached, as a percentage.
  - **Favourite project**: the project they spent longest looking at or interacted with most.
  - **Time on page**: rounded.
  - **One playful insight**: chosen by simple rules from the above, e.g. "You read the result
    before the method. Analyst instinct." Write 6–10 rule-based lines; never claim to know the
    person.
- Calculated in the browser only. Nothing stored, nothing sent, no cookies, no analytics calls.
  Say so on the report: "Calculated in your browser. Nothing is saved or sent."
- Short visits: if there is little data, show friendly fallbacks ("No clicks yet. Window
  shopping is valid research.") instead of zeros.
- A "Refresh report" button recalculates.

## Projects: cards that open
- Added in December 2026. The three projects are cards (see DESIGN.md, "Projects spread"). A card shows a
  static chart, a tag, the title and the key result in words, so nothing has to be opened to learn
  the result.
- **Opening**: the card grows into a large panel in under 0.45s: a plain sheet scales up from the
  card's place while the content fades in. Closing reverses it, a little faster. Only `transform` and
  `opacity` move. It is hand-written with the browser's own animation API, so no extra code is loaded.
- **Accessible dialog**: native `<dialog>`. Focus stays inside, Esc and the close button (and a click on
  the dimmed page) close it, and focus returns to the card. A full-screen sheet on phones.
- **Order inside**: question, what we did, what we found, my part (where there is one), any other
  notes, the chart, the interactive part, tools, link.
- **Links**: `#online-shoppers`, `#heartstrings` and `#bank-dashboards` open their project, also when
  the page is loaded from such a link. Closing clears the hash. The browser's Back button closes the
  panel too.
- **Loading**: `vega-embed`, the bank chart files and the shopper grid load only once their panel is open.
  The page itself loads only the small SHAP file and the heatmap snapshot, near the section.
- The heatmap snapshot (`public/images/bank-heatmap.svg`) is drawn from Paridhi's own chart file by
  `scripts/bank_cover.mjs`. Run it again if the chart file changes.
- Reduced motion, or `smallTouches` off: the panel opens and closes instantly.

## 4. Projects: charts draw on scroll
- Since the cards: this happens inside the open panel. The covers on the cards never animate.
- Each project's real chart draws when it enters the viewport (bars grow, lines trace), then the
  key finding gets a pen-mark highlight (a butter highlighter stroke behind the words, or a red
  circle around the key bar).
- **Only data Paridhi provides.** Available now:
  - Heartstrings: average distress, infographic 3.20 vs article 2.67, n = 17 analysed, 1 to 5 scale.
  - Online Shoppers: mean |SHAP| values in `public/data/shoppers-chart.json`.
  - Bank: Paridhi's own charts (interaction 8).
- The result text is always visible without animation or clicks.
- Reduced motion: charts render complete, highlight shown.

## 5. Will they buy?
- In the Online Shoppers project. Visitors adjust a shopper's behaviour: page value, exit rate,
  bounce rate, returning vs new visitor, month (November or not). A meter shows the predicted
  chance of purchase and moves as inputs change.
- Preferred: **real model output**. A script in `scripts/` re-runs the team's public pipeline
  (https://github.com/UBC-DSCI-310-2025W2/dsci-310-group-09), predicts a grid of input
  combinations with the trained model (others held at typical values), and saves
  `public/data/shopper-grid.json`. The UI looks up the nearest grid point. Label: "Predictions
  from our team's random forest, for example shoppers."
- If the real model can't be reproduced: build a simplified demo and label it clearly on the
  page: "Simplified demo. Not the real model."
- Also show honestly: the model caught only about half of actual buyers.
- Keyboard: inputs are native range inputs and toggles with labels.
- Built in stage 4 with real model output (`scripts/export_predictions.py`). It uses the version of
  the data the team report describes (recall 0.51), before duplicate sessions were removed.

## 6. Sort the inbox: "Support or marketing?"
- Changed in December 2026: this popup game replaces the "can you spot the buyer?" ranking strip.
- Entry: a small button in The Review Course card, "Try it: support or marketing?", opens a popup.
  It is an accessible dialog: focus stays inside, Esc and a close button close it, and focus
  returns to the button. Label inside: "Fictional emails. My real inbox stays private."
- The popup is 640px wide on desktop and a full-screen sheet on phones.
- Five fictional emails appear as real-looking mail in a new random order each time: an airmail edge,
  a "From: a customer" line, a tiny stamp in the corner and the email text as the subject. The rest of
  the stack shows behind and gets thinner as you sort. The stamp is the same on every envelope, so it
  never hints at the answer.
- Two mail trays sit at the bottom, SUPPORT and MARKETING, with a back wall, a front lip and labels
  styled like stamps. The edges of sorted envelopes peek out and the pile grows.
- Drag the top envelope into a tray (Pointer Events, so mouse and touch both work). While dragged it
  lifts (shadow) and tilts slightly with its speed. The tray under it highlights and its edge lifts.
  Over a tray the envelope shrinks towards tray size, so it is clear which one it will drop into.
  Dropped anywhere else, it goes back to the stack.
- On drop the envelope lands above the tray, a big red postmark reading SUPPORT or MARKETING thuds
  onto it, the tray gives a little, and the envelope slides in. Under 0.5s in total. A counter shows 3/5 and so on.
- Tap and keyboard: every envelope has a Support and a Marketing button. With the envelope focused,
  Left arrow is Support and Right arrow is Marketing. Each placement is announced politely.
- Right or wrong is not shown until the end. The end screen has the score line stamped
  like a postmark, then each email with the visitor's pick next to Paridhi's, a tick or cross, and a
  one-line reason, the closing line, Play again and Close.
- Reduced motion: no tilt, slide or shake. The envelope moves instantly and the postmark simply
  appears for a moment. (Dragging still follows the pointer.)
- Only `transform` and `opacity` are animated. No sound. Nothing is saved or sent.
- The text is approved. It lives in `site.js` (`inbox`) and in `docs/CONTENT.md` section 18.
- Off: the button is not shown.

## 7. Same story, two formats
- In the Heartstrings Against Headlines project. One **original** short fictional news story
  (write it fresh; do not copy or paraphrase the real wildfire article), shown in two formats:
  plain article and infographic made from the same facts. A two-option toggle switches between them.
- After switching at least once (or via a "See the result" button), reveal the study result:
  infographic group 3.20 vs article group 2.67 average distress; small sample, a signal not proof.
- Label the story: "A short example written for this site."
- Never call the result significant.

## 8. Bank dashboards
- Embed Paridhi's real interactive Altair/Vega-Lite charts when she provides the files
  (Altair `chart.to_json()` specs in `public/data/bank/`). Load `vega-embed` lazily, once the
  project's panel is open. Theme the charts with our tokens.
- Built in stage 4. The files are Paridhi's originals and are never edited: fonts and neutral
  colours come from a Vega-Lite config, and the data colours stay as she set them.
- A dropdown above each chart does the same as clicking or dragging, for keyboard and touch.
- Off: the project shows as text.

## 9. Blush: the blob
- In the Blush card in "Things I've built" only. A small SVG blob that blinks every few seconds
  and whose eyes follow the cursor (or the last tap point) while the pointer is over that card.
- Pause when off-screen. Reduced motion: no blinking or tracking, a static friendly face.

## Small touches (flag: `smallTouches`)
- Status: turned on in stage 2 for the hero only (photo tilt, rubber-stamp hero buttons).
  The project cards' opening animation uses the same flag.
- Photo stamp tilts slightly with the mouse (max ~4°), desktop only.
- Buttons press down like a rubber stamp (scale .97 + 1px down, ~120ms).
- Project cards grow into their panel (see "Projects: cards that open").
