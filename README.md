# Paridhi Bansal: portfolio

Personal portfolio for Paridhi Bansal (Marketing Analytics & Consumer Insights, Vancouver).
Built with React, Vite and Tailwind CSS, and deployed on Vercel from GitHub.

## Run it on your computer

You need Node 20.19 or newer.

```bash
npm install      # once, to download the packages
npm run dev      # starts the site at http://localhost:5173
npm run build    # makes the production version in dist/
npm run lint     # checks the code for mistakes
```

## Where things live

| What | File |
|---|---|
| All words, links and data | `src/content/site.js` |
| Interaction on/off switches | `src/config/features.js` |
| Colours, fonts, spacing | `src/styles/tokens.css` |
| Page styles | `src/index.css` |
| Page sections, in page order | `src/sections/` |
| Shared pieces (buttons, stamps, nav) | `src/components/` |
| Photo and other images | `public/` |
| Copy and design rules | `docs/` |

The page order is set in `src/App.jsx`.

## How to update content

Everything on the page comes from `src/content/site.js`. You never need to touch a component
to add or change an entry: copy an existing entry, paste it, and change the values.

Rules that keep the page tidy:
- An empty value (`''`, `null` or `[]`) is simply not shown. Nothing ever appears as a placeholder.
- Lists are shown in the order they appear in the file.
- Keep `docs/CONTENT.md` in step: change the wording there first, then here.

### Add the resume link

Fill in `links.resume`. Every Resume button (nav, hero, contact) appears as soon as it has a value.

```js
links: {
  // ...
  resume: 'https://example.com/paridhi-bansal-resume.pdf',
},
```

### Add a job

Add an entry at the top of `jobs` (newest first). The first job is the one in view when the
page loads. It gets a card in the swipe row and a stamp automatically.

```js
{
  id: 'new-company',                    // short, unique, no spaces
  org: 'New Company Inc.',
  shortName: 'New Company',             // printed on the stamp
  title: 'Marketing Analyst',
  dates: 'March 2027 to present',
  location: 'Vancouver, BC',
  about: 'One sentence about the company.',
  bullets: [
    { label: 'Reporting', text: 'What I did and the result.' },  // label can be ''
  ],
  takeaway: 'One line I learned.',
  tools: ['Looker Studio', 'SQL'],
  stamp: {
    icon: 'chat',            // stethoscope, chat, blocks, apple or store
    year: '2027',
    place: 'Vancouver',      // printed around the postmark
    color: 'sage-deep',      // cherry, sage-deep, muted, cocoa, cocoa-2 or butter
  },
  stats: [                   // the big numbers on the card, 1 to 3 of them, or []
    { number: '12', label: 'reports a month' },
  ],
  interaction: null,
},
```

### Add a project

Add an entry to `projects`. The result is always visible; `story` is what "Read the full story" opens.

```js
{
  id: 'funnel-analysis',
  title: 'Funnel Analysis',
  category: 'Data analysis',
  context: ['Personal project', 'January 2027'],
  question: 'Where do shoppers drop off?',
  figure: { value: '42%', label: 'what the number measures' },  // or null
  result: { heading: 'What I found', text: 'One or two sentences.', bullets: [] },
  story: [
    { heading: 'What I did', text: '...' },
    { heading: "What I'd tell a marketing team", text: '...' },
  ],
  toolsLabel: 'Tools',
  tools: ['SQL', 'BigQuery'],
  link: { label: 'Code on GitHub', url: 'https://github.com/...' },  // or null
  chart: null,
  interaction: null,
},
```

### Add a build

Add an entry to `builds`. `status` can be `'Live'`, `'In progress'` or `''`.

```js
{
  id: 'new-app',
  title: 'New App',
  type: 'Web app',
  status: 'Live',
  question: 'The question it answers.',   // or ''
  sections: [{ heading: 'What it is', text: '...' }],
  tools: ['React'],
  link: { label: 'Try it', url: 'https://...' },  // or null
  image: null,
  interaction: null,
},
```

### Add a case study

Case studies only appear when `status` is `'published'`. While `caseStudies` is empty (or every
entry has another status), the section doesn't exist on the page.

```js
caseStudies: [
  {
    id: 'inbox',
    title: 'The case study title',
    status: 'published',
    summary: 'One line.',
    problem: '...',
    role: '...',
    whatIDid: '...',
    result: '...',
    next: '...',
  },
],
```

### Add a skill

Add the skill to the right group's `items`. If you can show where you used it, add a line to that
group's `usedFor`.

```js
{
  name: 'Analytics and data',
  items: ['Google Analytics 4 (certified)', 'Looker Studio'],
  usedFor: [{ skill: 'Looker Studio', note: 'The funnel dashboard' }],
},
```

When you've learned SQL, move it from `skills.learning` into a group. An empty `learning` list
hides the "Currently learning" line.

### Change a section title

Titles live in `sections`. `accent` is the one word shown in script, and it must appear in `text`.

```js
projects: { text: 'Selected work', accent: 'work' },
```

### Edit the "Support or marketing?" game

All its text is in `inbox`. Each email has a `tray` (`'support'` or `'marketing'`, my answer) and a
`reason`. The game shuffles the emails each time; the end screen lists them in the order they have
in the file. `scores` are the end-screen lines, best first.

### Change the photo

The hero uses two square JPGs in `public/`: `photo-864.jpg` (864px) and `photo-640.jpg` (640px, for
phones). Replace both with the same crop. `photo.jpg` is the original.

### Add a certification or award

```js
{ name: 'Certificate name', detail: 'Who gave it', date: 'Month Year' },  // date can be ''
```

## Interactions

Each interaction has a switch in `src/config/features.js`. Set it to `true` to turn it on.
With every switch off, the site is complete and readable. The specs are in `docs/INTERACTIONS.md`.

## Page title and link previews

`seo.title` and `seo.description` in `site.js` are written into the page when it's built
(see `vite.config.js`), so LinkedIn and search engines see them.
