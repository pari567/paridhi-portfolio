# Build stages and prompts

Paste one prompt per stage into the Code tab. Finish, check and commit a stage before starting
the next. Every prompt assumes Claude has read `CLAUDE.md` and the docs.

Checklist after **every** stage:
1. Look at the Changes view. Ask about anything you don't understand.
2. Check the preview at phone width and desktop width.
3. Try it with the keyboard (Tab, Enter, arrows).
4. `npm run build` passes.
5. Commit, then push the `redesign` branch. Open the Vercel preview link on your phone.

---

## Stage 0: Get oriented (no code changes)

```
Read CLAUDE.md and everything in docs/. Then look through the current codebase.
Don't change anything yet. Tell me in plain language:
1. How the current site is put together (files, components, styling).
2. What you will remove, keep and add to reach the design in docs/DESIGN.md.
3. Anything in the docs that is unclear, conflicting or missing.
Then propose the file structure for src/content/site.js and src/config/features.js
(field names only, with one example entry each) and wait for my OK.
```

## Stage 1: All content, static, working

```
Build stage 1: the whole site with all real content and no interactions yet.

1. Remove the old experiment: three, @react-three/fiber, @react-three/drei, @react-three/rapier,
   and any components that use them (ask me before deleting files). Remove the old sections
   we no longer need.
2. Create src/content/site.js from docs/CONTENT.md: links, hero, about, facts, jobs, projects,
   builds, case studies (empty list for now), skills, certifications, leadership, contact, SEO text.
   Use the copy exactly. The resume link is empty for now; anything that needs it stays hidden
   until it is filled in.
3. Create src/config/features.js with every flag from docs/INTERACTIONS.md, all false for now.
4. Create src/styles/tokens.css from docs/DESIGN.md and load the fonts.
5. Build every section in the page order in docs/DESIGN.md, reading only from site.js:
   Hero (with the photo stamp, public/photo.jpg), Projects (question, result written out,
   tools, link; no charts yet), Experience (stamps + plain role list + role panel, no
   postmark animation yet), Things I've built (text only until screenshots exist), About
   (with the facts list), Skills (grouped list with "used for" notes, SQL as currently
   learning, certifications), Your visit, analyzed (static receipt layout with "coming soon" hidden while
   the flag is off: render nothing when off), Contact, footer.
6. Build a reusable CaseStudy template component that renders only when a case study in
   site.js has status "published". None do yet, so nothing shows.
7. Set the page title and meta description from site.js.
8. Write README.md: what the site is, how to run it, and a clear "How to update content"
   section with examples: add a job, a project, a build, a case study, a skill, a
   certification, and the resume link. Adding an entry must not need design changes.

Check at 390px and 1440px, with keyboard, and with reduced motion on. Make sure npm run
build and npm run lint pass. Then summarise what you did and list any TODO(Paridhi) items.
```

After stage 1: run the Impeccable audit.

```
Run an Impeccable audit on the site. List the findings, grouped by importance. Don't fix
anything that conflicts with docs/DESIGN.md. Propose fixes and wait for my OK.
```

## Stage 2: Split-flap hero (interaction 1)

```
Build interaction 1 from docs/INTERACTIONS.md: the split-flap word in the hero, with the
"You just did. Curiosity gap." reveal. Put it behind features.splitFlapHero and turn that
flag on. Follow the reduced-motion, keyboard and screen reader notes exactly. Keep it light:
no new dependency. Show me how it looks, then summarise.
```

## Stage 3: Postmark stamps (interaction 2)

Done in December 2026, with a wider brief: the Experience swipe row, stats on the role cards, the
Contact ticket and Sort the inbox. DESIGN.md and INTERACTIONS.md describe what was built.

```
Build interaction 2 from docs/INTERACTIONS.md: selecting a stamp lands a postmark with a
quick thud and slight paper shake, then opens the role. Make the stamps a proper tablist
(arrow keys work). Optional sound stays behind features.postmarkSound (false). Turn on
features.postmarkStamps. Summarise when done.
```

## Stage 4: Your visit, analyzed (interaction 3)

```
Build interaction 3 from docs/INTERACTIONS.md: the receipt-style visit report. Track first
click, scroll depth, favourite project and time on page in memory only (no storage, no
network, no cookies). Write 6 to 10 rule-based playful insights and show me all of them so I
can edit the wording. Handle short visits gracefully. Turn on features.visitReport.
```

## Stage 5: Charts that draw (interaction 4), Heartstrings first

```
Build interaction 4 from docs/INTERACTIONS.md for Heartstrings Against Headlines only, using
the real numbers in docs/CONTENT.md (3.20 vs 2.67, n = 17). Ask me what the rating scale was
before you draw an axis maximum. Build a small reusable SVG chart component that draws on
scroll and then highlights the key finding with a pen mark. Turn on features.chartDraw.
```

## Stage 6: Will they buy? (interaction 5) + Online Shoppers chart

```
Build interaction 5 from docs/INTERACTIONS.md.
First, try to reproduce our team's model from
https://github.com/UBC-DSCI-310-2025W2/dsci-310-group-09 in a separate folder outside src.
Explain the plan before running anything and ask before installing Python packages.
If it works:
  - write scripts/export_predictions.py that predicts a grid of example shoppers and saves
    public/data/shopper-grid.json
  - export the real feature importance (SHAP) values and the recall for the Online Shoppers
    chart, saved as public/data/shoppers-chart.json
If it doesn't work, stop and tell me. Then we decide whether to use a clearly labelled
simplified demo. Never make up model numbers.
Then build the Will they buy? widget and the Online Shoppers chart. Turn on the flags.
```

## Stage 7: Sort the inbox (interaction 6)

Done early, then replaced by the "Support or marketing?" popup game. Skip this stage.

```
Build interaction 6 from docs/INTERACTIONS.md inside The Review Course role. Draft five
fictional, generic customer emails and my reasoning for ranking them, based on the buying-intent
labels I use in my real tracking system (see the Experience section in docs/CONTENT.md).
Mark them draft: true in site.js and show me the drafts in chat so I can edit them. Turn on
features.sortTheInbox.
```

## Stage 8: Same story, two formats (interaction 7)

```
Build interaction 7 from docs/INTERACTIONS.md in the Heartstrings project. Write one original
short fictional news story (not based on the real wildfire article) and an infographic version
of the same facts. Label it as written for this site. Show me the story text in chat for
approval. Then reveal the real study result. Turn on features.twoFormats.
```

## Stage 9: Bank dashboards (interaction 8), when the files are ready

```
I've added my Altair chart specs to public/data/bank/. Build interaction 8 from
docs/INTERACTIONS.md: embed them with vega-embed, loaded lazily, themed with our tokens.
Turn on features.bankEmbeds.
```

## Stage 10: Blush blob (interaction 9)

```
Build interaction 9 from docs/INTERACTIONS.md: the Blush blob that blinks and follows the
cursor, inside the Blush card only. Pause it off-screen. Turn on features.blushBlob.
```

## Stage 11: Small touches and polish

```
Add the small touches from docs/INTERACTIONS.md (photo stamp tilt, rubber-stamp buttons,
smooth card expand) behind features.smallTouches. Then run an Impeccable polish pass and a
performance check (Lighthouse mobile if available). Tell me the results and what you'd fix.
```

## Launch checklist
- [ ] Resume link added in `site.js`
- [ ] Screenshots of Thread, Blush and the dashboard (dummy data) in `public/images/`
- [ ] The Heartstrings story approved (no `draft: true` left)
- [ ] Every flag tested both on and off
- [ ] Checked on a real phone
- [ ] Merge `redesign` into `main` so Vercel deploys it
