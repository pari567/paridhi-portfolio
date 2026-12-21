# Paridhi Bansal: portfolio site

Personal portfolio for Paridhi Bansal (Marketing Analytics & Consumer Insights, Vancouver).
Recruiters open it from LinkedIn, often on a phone. Its job: show her role, best work and resume
within seconds, then let curious visitors explore.

## Read these first, every session
- `docs/CONTENT.md`: all copy and facts. The only source of truth for content.
- `docs/DESIGN.md`: visual rules. Follow it over any skill's defaults.
- `docs/INTERACTIONS.md`: specs and rules for every interaction.
- `docs/PROMPTS.md`: the build stages. Work on one stage at a time.
- `docs/HANDOFF.md`: how the design and positioning decisions were made, and open items.

## Hard rules
1. **Never invent facts, numbers, results, quotes, links or data.** If something is missing, stop and
   ask. Write `TODO(Paridhi): ...` in the PR summary, never on the page.
2. All copy lives in `src/content/site.js`. Components read from it. No copy hard-coded in components.
3. Every interaction has an on/off flag in `src/config/features.js`. With every flag off, the site is
   complete and readable.
4. Keep the site working after every stage: `npm run build` and `npm run lint` pass before you finish.
5. Respect `prefers-reduced-motion`. Everything works by tap and keyboard.
6. Performance: smooth on a mid-range phone. Lazy-load heavy pieces (charts, vega) when near the viewport.
   No new dependency without saying why and asking first.
7. Never commit secrets (API keys, `.env`, MCP config with keys).
8. Things that must never appear on the site: listed in `docs/CONTENT.md` under "Keep off the site".

## Stack
- React 19 + Vite + Tailwind CSS v4 (`@tailwindcss/vite`), deployed on Vercel from GitHub.
- `framer-motion` for the few layout animations (card expand, postmark). Use `LazyMotion` + `m`.
- Charts: small hand-written SVG React components. No chart library, except `vega-embed` for the
  bank dashboards (stage 9), loaded lazily.
- Fonts from Google Fonts: Anton, Fraunces, DM Sans, DM Mono, Yellowtail (see DESIGN.md).
- No three.js / react-three-fiber. They were used in an old experiment and are being removed.

## Structure (target)
```
src/
  content/site.js        all copy and data (jobs, projects, builds, case studies, skills, certs, links)
  config/features.js     one flag per interaction
  sections/              Hero, Projects, Experience, Built, About, Skills, ComingNext, VisitReport, Contact
  components/            shared pieces: Stamp, Chart*, Button, CaseStudy (template), etc.
  interactions/          one folder per interaction
  styles/tokens.css      design tokens from DESIGN.md
public/
  images/                screenshots and photo
  data/                  real data files (charts, model output)
scripts/                 one-off data scripts (e.g. exporting model predictions)
```

## How Paridhi works
- She is learning Claude Code. Explain what you are about to do in plain language before big changes,
  and summarise what changed (files + why) at the end of each stage.
- Make small commits with clear messages, one stage per commit or a few.
- Show the result in the preview browser and check it at phone width (390px) and desktop (1440px).
- After each stage, suggest running `/impeccable` audit (or the audit command) and list what you would fix.
- Ask before: installing packages, deleting files, changing the content file's structure, pushing.

## Skills and tools
- **Impeccable**: use for audits and polish. If it suggests something that conflicts with DESIGN.md
  (for example the stamps' slight tilt, or the script lettering), DESIGN.md wins.
- **21st.dev MCP**: only for behaviour building blocks (accessible dialog, disclosure, tabs) when asked.
  Always restyle with our tokens. Never import a whole section or a SaaS look.
