// All copy and data for the site. Components only read from here.
// This file is the source of truth for the wording (since Dec 29, 2026). Facts and what to keep off the site: docs/CONTENT.md.
// An empty string, null or empty list means "don't show this". Nothing is ever shown as a placeholder.

export const site = {
  // Page title and link preview text. Written into index.html at build time (see vite.config.js).
  seo: {
    title: 'Paridhi Bansal | Marketing Analytics & Consumer Insights',
    // Paridhi chose the short About text for the meta description.
    description:
      "Marketing coordinator in Vancouver with a psychology and data science background. I write newsletters, report on campaigns, and like working out why people do what they do.",
  },

  links: {
    email: 'paridhibansal567@gmail.com',
    linkedin: 'https://www.linkedin.com/in/paridhibansal',
    github: 'https://github.com/pari567',
    // Every Resume button (nav, hero, contact) is hidden while this is empty.
    resume: 'https://drive.google.com/file/d/13nVicQ-WqpPBbiZA3u4V0dgEW7ptGrTM/view?usp=drivesdk',
  },

  name: 'Paridhi Bansal',

  // Top navigation. `target` is the id of a section on the page.
  nav: [
    { label: 'Experience', target: 'experience' },
    { label: 'Projects', target: 'projects' },
    { label: 'Built', target: 'built' },
    { label: 'About', target: 'about' },
    { label: 'Skills', target: 'skills' },
    { label: 'Contact', target: 'contact' },
  ],

  hero: {
    greeting: "Hi, I'm",
    name: ['Paridhi', 'Bansal'],
    role: 'Marketing Analytics & Consumer Insights',
    location: 'Vancouver, BC · Open to roles across Canada',
    // The first word is shown when the word swap is off (features.splitFlapHero).
    question: {
      before: 'Why do people',
      words: ['click', 'subscribe', 'come back', 'skip the email', 'buy', 'say yes', 'scroll past'],
      after: '?',
    },
    reveal: 'You just did. Curiosity gap.',
    answer:
      'I studied psychology and data science to answer that. Now I work in marketing at a medical education company, where I write the newsletter, report on campaigns and read what customers send us.',
    buttons: [
      { label: 'See my work', target: 'projects', style: 'primary' },
      { label: 'Resume', link: 'resume', style: 'secondary' },
      { label: 'LinkedIn', link: 'linkedin', style: 'secondary' },
    ],
    // Two sizes of the same square crop of photo.jpg: phones download the small one.
    photo: { src: '/photo-864.jpg', small: '/photo-640.jpg', alt: 'Paridhi Bansal, smiling', caption: "UBC Psych + Data · '26" },
  },

  // Section titles. `accent` is the word shown in script, used on two sections only. Leave it empty for a plain title.
  sections: {
    experience: { text: 'Work experience', accent: 'experience' },
    projects: { text: 'Projects', accent: '' },
    caseStudies: { text: 'Case studies', accent: '' },
    built: { text: "Things I've built", accent: '' },
    about: { text: 'About me', accent: '' },
    skills: { text: 'Skills', accent: '' },
    visitReport: { text: 'Your visit, analyzed', accent: '' },
    contact: { text: "Let's talk", accent: 'talk' },
  },

  labels: {
    openProject: 'Read more',
    tools: 'Tools',
    skills: 'Skills',
    takeaway: 'What I took away',
    roles: 'Roles',
    previousRole: 'Previous role',
    nextRole: 'Next role',
    keyNumbers: 'Key numbers',
    menu: 'Menu',
    close: 'Close',
    copyEmail: 'Copy email',
    copied: 'Email copied',
    copyFailed: 'Copy did not work. The address is selected, so you can copy it yourself.',
    learning: 'Currently learning',
    usedFor: "Where I've used them",
    certifications: 'Certifications and awards',
    leadership: 'Volunteering and school',
    skipToContent: 'Skip to content',
  },

  // Order here is the order on the page.
  // The first project is the large feature card. `id` is also the link that opens it (#online-shoppers).
  // `card` is what shows on the page before the project is opened. Story items marked `first` come before the findings in the open panel.
  projects: [
    {
      id: 'online-shoppers',
      card: {
        tag: 'Data science',
        headline: 'Will they buy?',
        text: 'Change what this online shopper does and see how likely our model thinks a sale is. My team trained it on 12,330 real shopping sessions.',
        open: 'How we built it',
      },
      title: 'Online Shoppers Purchase Prediction',
      category: 'Data science',
      context: ['DSCI 310, UBC', 'January to April 2026', 'Team of four'],
      question: 'Can browsing behaviour predict who will buy?',
      figure: null,
      result: {
        heading: 'What we found',
        text: '',
        bullets: [
          'Page value told us more than anything else. If someone viewed pages that usually lead to a sale, they were far more likely to buy.',
          'High exit and bounce rates went with no purchase.',
          'Returning visitors and people shopping in November bought more often.',
          'The model caught only about half of the people who bought.',
        ],
      },
      story: [
        // Draft wording, waiting for Paridhi's approval (docs/CONTENT.md section 6).
        {
          heading: 'My part',
          text: 'I wrote the data checks that run before the model does, and a tested function that measures how lopsided the buyers and non-buyers are. I also reworked the SHAP plot so it was easier to read, and wrote the explanation that goes with it.',
        },
        {
          heading: 'What we did',
          first: true,
          text: 'We trained a random forest on the public Online Shoppers Purchasing Intention dataset, then used SHAP to see which behaviours pushed a session towards a purchase. The whole analysis runs from start to finish with Docker and automated tests, so anyone can repeat it.',
        },
        {
          heading: "What I'd tell a marketing team",
          text: "Watch which pages people look at before you worry about how many people visit. I wouldn't target anyone with this model yet, though. It's good at spotting people who won't buy, but it misses about half of the people who will.",
        },
      ],
      toolsLabel: 'Tools',
      tools: ['Python', 'scikit-learn', 'SHAP', 'pandas', 'pytest', 'Docker', 'Quarto'],
      link: { label: 'Code on GitHub', url: 'https://github.com/UBC-DSCI-310-2025W2/dsci-310-group-09' },
      chart: 'shoppers',
      interaction: 'willTheyBuy',
    },
    {
      id: 'heartstrings',
      card: {
        tag: 'Behavioural research',
        headline: 'Does an infographic hit harder than an article?',
        text: 'We gave people the same wildfire story in two formats and asked how distressed they felt. The infographic scored a little higher. It was only 17 people, so I would want to run it again.',
        open: 'See the study',
      },
      title: 'Heartstrings Against Headlines',
      category: 'Behavioural research',
      context: ['PSYC 217 Research Methods, UBC (A+)', 'September to December 2023', 'Team project'],
      question: 'Does the format of a news story change how it makes people feel?',
      figure: null, // the chart shows both numbers
      result: {
        heading: 'What we found',
        text: 'On a 1 to 5 scale, average distress was 3.20 for the infographic and 2.67 for the article. With 17 people, that could still be chance.',
        bullets: [],
      },
      story: [
        {
          heading: 'What we did',
          first: true,
          text: 'We took a real news story about wildfires on Vancouver Island and turned the same facts into an infographic. Each person was randomly given one version, then rated how distressed they felt. We recruited 21 people and kept 17 after attention checks.',
        },
        {
          heading: 'Why it matters for marketing',
          text: 'It works like an A/B test of an ad. The message stays the same and only the format changes.',
        },
      ],
      toolsLabel: 'Skills',
      tools: ['Experiment design', 'Survey design', 'Research ethics', 'Presenting findings'],
      link: null,
      chart: 'heartstrings',
      interaction: 'twoFormats',
    },
    {
      id: 'bank-dashboards',
      card: {
        tag: 'Data visualization',
        headline: "Who says yes to a bank's phone call?",
        text: 'People over 65, more than anyone. Nearly half of them signed up, against fewer than one in ten people aged 36 to 55. My team built dashboards on 41,188 of these calls, and two of them are mine.',
        open: 'Explore the charts',
      },
      title: 'Bank Marketing Dashboards',
      category: 'Data visualization',
      context: ['DSCI 420, UBC'],
      question: "What makes someone say yes to a bank's phone campaign?",
      figure: { value: '41,188', label: 'bank campaign records turned into dashboards with my team' },
      result: {
        heading: 'What we found',
        key: 'Nearly half of the clients over 65 said yes.',
        text: '',
        // Two of these are shorter than docs/CONTENT.md, to match the chart data. Paridhi to confirm.
        bullets: [
          'Age mattered most at the two ends: 47% of clients over 65 signed up and 21% of those aged 18 to 25, against about 9% of those aged 36 to 55.',
          'Single clients signed up more often than married clients at most education levels.',
          'More people signed up when interest rates were low.',
          'Having a loan made almost no difference (10.7% to 11.7%).',
        ],
      },
      story: [
        {
          heading: 'What it is',
          first: true,
          text: "Four interactive dashboards on 41,188 records from a Portuguese bank's phone campaigns.",
        },
        {
          heading: 'My part',
          text: 'I made the two dashboards on who the clients were and what the economy was doing. Both are below, and you can click or drag on them.',
        },
      ],
      toolsLabel: 'Tools',
      tools: ['Python', 'Altair', 'Vega-Lite', 'pandas', 'Jupyter'],
      link: null,
      chart: 'bank',
      interaction: 'bankEmbeds',
    },
  ],

  // Online Shoppers: chart and "Will they buy?". The numbers come from public/data (real model output,
  // made by scripts/export_predictions.py). Only the words live here.
  shoppers: {
    chart: {
      title: 'What moved the prediction most',
      caption: 'Average size of each feature\'s push on the prediction (mean absolute SHAP value), from our random forest.',
      show: 6,
      highlight: 'PageValues',
      featureLabels: {
        PageValues: 'Page value',
        ExitRates: 'Exit rate',
        Month_Nov: 'November',
        BounceRates: 'Bounce rate',
        ProductRelated_Duration: 'Time on product pages',
        ProductRelated: 'Product pages viewed',
      },
    },
    widget: {
      title: 'Will they buy?',
      label: "These are real predictions from our team's random forest, for made-up shoppers.",
      legend: "The shopper's behaviour",
      pageValue: { label: 'Page value', hint: 'How much the pages they viewed tend to lead to a sale.' },
      exitRate: { label: 'Exit rate', hint: 'How often those pages are the last one people see.' },
      bounceRate: { label: 'Bounce rate', hint: 'How often people land there and leave straight away.' },
      returning: 'Returning visitor',
      november: 'November',
      chance: 'Predicted chance of purchase',
      honest: "It isn't perfect. It caught only about half of the people who really bought.",
      honestCount: (caught, buyers) => `In our test data, that was ${caught} of ${buyers}.`,
      note: 'Everything else about the shopper stays typical. With November off, the month is May, the most common one in the data. Exit rate never drops below bounce rate, as in almost all real sessions.',
      // Must be values that exist in the grid file.
      start: { returning: true, november: false, pageValue: 5, exitRate: 0.025, bounceRate: 0.005 },
    },
  },

  // Heartstrings: chart (numbers from our poster, docs/CONTENT.md section 6) and "Same story, two formats".
  heartstrings: {
    chart: {
      title: 'Average distress, 1 to 5 scale',
      summary:
        'Average personal distress on a 1 to 5 scale, 17 people. Infographic group 3.20, standard deviation 0.82. Article group 2.67, standard deviation 0.83.',
      caption: '17 people. Thin lines show ±1 SD (0.82 and 0.83).',
      min: 1,
      max: 5,
      ticks: [1, 2, 3, 4, 5],
      rows: [
        { id: 'infographic', label: 'Infographic', value: 3.2, sd: 0.82, display: '3.20', highlight: true },
        { id: 'article', label: 'Article', value: 2.67, sd: 0.83, display: '2.67' },
      ],
    },
    // The story is fictional and approved by Paridhi (docs/CONTENT.md section 19).
    twoFormats: {
      title: 'Same story, two formats',
      label: 'A short example written for this site.',
      realStudy: 'Our real study used a news article about wildfires on Vancouver Island.',
      legend: 'Story format',
      formats: [
        { id: 'article', label: 'Article' },
        { id: 'infographic', label: 'Infographic' },
      ],
      article: {
        headline: 'Brindle Bay library will stay open until 9 p.m.',
        paragraphs: [
          'The Brindle Bay library will stay open until 9 p.m. on weekdays this spring, three hours later than before.',
          'Staff tried the longer hours for six weeks. In that time, evening visits rose from 40 a day to 95. Most people came to study or to use the free wifi.',
          'The library also added 12 desks and a tea cart by the front door. The new hours start on March 3. Anyone with a library card can book a desk online.',
        ],
      },
      infographic: {
        headline: 'Brindle Bay library: open late',
        hours: { label: 'Weekdays until', value: '9 p.m.', note: 'Three hours later than before, this spring' },
        visits: {
          label: 'Evening visits a day',
          bars: [
            { label: 'Before', value: 40 },
            { label: 'Trial', value: 95 },
          ],
          note: 'Six-week trial. Most came to study or use the free wifi.',
        },
        facts: [
          { value: '12 desks', label: 'added, plus a tea cart' },
          { value: 'March 3', label: 'new hours start' },
          { value: 'Online', label: 'desk booking with a library card' },
        ],
      },
      prompt: 'Same facts both times. Did one land differently?',
      reveal: 'See the result',
      result: {
        heading: 'What our study found',
        numbers: '3.20 vs 2.67',
        text: 'With a real news story, average distress was 3.20 out of 5 for the infographic and 2.67 for the article. That was only 17 people, so it could still be chance.',
      },
    },
  },

  // Bank dashboards: Paridhi's own Vega-Lite charts, in public/data/bank. Only the words around them live here.
  // `picker` repeats the chart's click or drag as a dropdown; its names must match the chart file.
  bank: {
    // The small age chart on the card. Rates (%) copied from public/data/bank/view1-demographics.json.
    ages: {
      title: 'Signed up, by age (%)',
      rows: [
        { label: '18-25', value: 21 },
        { label: '26-35', value: 12 },
        { label: '36-45', value: 9 },
        { label: '46-55', value: 9 },
        { label: '56-65', value: 15 },
        { label: '65+', value: 47, highlight: true },
      ],
    },
    title: 'Explore my two dashboards',
    hint: 'Click a cell or drag on the chart to explore.',
    labels: { loading: 'Loading the chart…', failed: 'The chart did not load. The findings are written above.' },
    charts: [
      {
        id: 'demographics',
        title: 'Education, marital status and age',
        summary:
          'Heatmap of subscription rate by education and marital status, bar chart of subscription rate by age group, and stacked bars of outcome by education.',
        spec: '/data/bank/view1-demographics.json',
        height: 976,
        picker: {
          label: 'Highlight an education level',
          store: 'param_2_store',
          unit: 'view_3',
          fields: [{ type: 'E', field: 'education_clean' }],
          options: [
            { label: 'All', values: null },
            { label: 'Illiterate', values: ['Illiterate'] },
            { label: 'Basic (4y)', values: ['Basic (4y)'] },
            { label: 'Basic (6y)', values: ['Basic (6y)'] },
            { label: 'Basic (9y)', values: ['Basic (9y)'] },
            { label: 'High School', values: ['High School'] },
            { label: 'Professional', values: ['Professional'] },
            { label: 'University', values: ['University'] },
            { label: 'Unknown', values: ['Unknown'] },
          ],
        },
      },
      {
        id: 'financial',
        title: 'Interest rates, employment and loans',
        summary:
          'Scatter plot of clients by Euribor rate and employment variation rate, bar chart of subscription rate by loan status, and a count of outcomes for the selected clients.',
        spec: '/data/bank/view2-financial.json',
        height: 650,
        start: { loan_filter: null },
        picker: {
          label: 'Select by interest rate',
          store: 'param_1_store',
          unit: 'view_2',
          fields: [
            { type: 'R', field: 'euribor3m', channel: 'x' },
            { type: 'R', field: 'emp_var_rate', channel: 'y' },
          ],
          options: [
            { label: 'All', values: null },
            { label: 'Under 2%', values: [[0, 2], [-4, 2]] },
            { label: '2% and over', values: [[2, 6], [-4, 2]] },
          ],
        },
      },
    ],
  },

  // Finished case studies only. A case study shows on the page only when status is 'published'.
  // Template for a new one:
  // { id: '', title: '', status: 'published', summary: '', problem: '', role: '', whatIDid: '', result: '', next: '' }
  caseStudies: [],

  caseStudyHeadings: {
    problem: 'The problem',
    role: 'My role',
    whatIDid: 'What I did',
    result: 'The result',
    next: "What I'd do next",
  },

  // Newest first. The first job is the one in view when the page loads.
  // `stats` are the big numbers on the card. `stamp` is the small index stamp above the cards.
  jobs: [
    {
      id: 'review-course',
      org: 'The Review Course in Family Medicine',
      shortName: 'The Review Course',
      title: 'Marketing and Customer Experience Coordinator',
      dates: 'June 2026 to present',
      location: 'Remote, Vancouver',
      about:
        'Medical education for family physicians across Canada. I joined in customer support and moved into content and marketing analytics about three months later.',
      bullets: [
        { label: '', text: 'Write the newsletter, blog posts and landing pages.' },
        {
          label: '',
          text: "Track campaigns in Google Analytics 4 and Meta Ads Manager and report to the marketing lead every month. I've helped grow social engagement by 10%.",
        },
        {
          label: '',
          text: 'Set up how we follow up on emails that could turn into sales: labels for buying intent, automatic reminders and a weekly check of who bought.',
        },
        { label: '', text: 'Connected Wix, Zapier and Mailchimp so new website contacts land on the right email list.' },
        { label: '', text: 'Reworked how we make videos. We now publish 8 a month.' },
        { label: '', text: 'Answer 50+ emails from physicians a week and use what they ask to plan content.' },
        { label: '', text: 'Helped with an in-person course in Toronto for 150 people.' },
      ],
      takeaway: '',
      tools: ['Mailchimp', 'Wix', 'Zapier', 'Google Analytics 4', 'Meta Ads Manager', 'Excel', 'OneUp', 'YouTube Studio', 'Lark'],
      stats: [
        { number: '8,800+', label: 'newsletter subscribers' },
        { number: '8', label: 'videos a month' },
        { number: '+10%', label: 'social engagement (helped grow)' },
      ],
      stamp: { icon: 'stethoscope', year: '2026', place: 'Vancouver', color: 'cherry' },
      interaction: 'sortTheInbox',
    },
    {
      id: 'curiouser',
      org: 'Curiouser.AI',
      shortName: 'Curiouser.AI',
      title: 'UX Research Assistant',
      dates: 'June to September 2025',
      location: 'Remote',
      about: 'A US startup building Alice, an AI coaching product.',
      bullets: [
        {
          label: '',
          text: 'Ran sign-ups, scheduling and reminders for ten workshops with 100+ participants. Attendance stayed between 70 and 85%.',
        },
        { label: '', text: 'Helped plan the early UX research for Alice.' },
        { label: '', text: 'Wrote the event descriptions and participant materials, working with people from psychology, ethics and AI.' },
      ],
      takeaway: '',
      tools: ['Eventbrite', 'Zoom', 'Google Workspace', 'Notion'],
      stats: [
        { number: '100+', label: 'workshop participants' },
        { number: '70 to 85%', label: 'attendance' },
      ],
      stamp: { icon: 'chat', year: '2025', place: 'Remote', color: 'sage-deep' },
      interaction: null,
    },
    {
      id: 'rocket-learning',
      org: 'Rocket Learning',
      shortName: 'Rocket Learning',
      title: 'Content & Field Research Intern',
      dates: 'July to August 2025',
      location: 'New Delhi, India',
      about: 'An education non-profit focused on early childhood learning.',
      bullets: [
        { label: '', text: 'Sat with 20+ children aged 3 to 6 and took notes on how they used our learning materials and games.' },
        { label: '', text: 'Went through feedback from 50+ caregivers and recommended changes to our content and outreach.' },
        { label: '', text: 'Made 15+ visual summaries in plain language for families, partners and our own team.' },
      ],
      takeaway: '',
      tools: ['Field observation', 'Excel', 'Google Sheets', 'Canva'],
      stats: [
        { number: '20+', label: 'children observed' },
        { number: '50+', label: 'caregivers' },
        { number: '15+', label: 'visual summaries' },
      ],
      stamp: { icon: 'blocks', year: '2025', place: 'New Delhi', color: 'muted' },
      interaction: null,
    },
    {
      id: 'yumfuel',
      org: 'YumFuel',
      shortName: 'YumFuel',
      title: 'Research & Digital Marketing Intern',
      dates: 'June to August 2024',
      location: 'Remote',
      about: 'A wellness and nutrition startup selling health food products.',
      bullets: [
        { label: '', text: 'Planned Instagram content around what people told us in surveys. Engagement went up 25%.' },
        { label: '', text: 'Wrote and ran the user surveys and usability tests.' },
        { label: '', text: 'Made 20+ posts, including reels and stories.' },
      ],
      takeaway: '',
      tools: ['Qualtrics', 'Google Forms', 'Excel', 'Canva', 'Instagram Insights'],
      stats: [
        { number: '+25%', label: 'Instagram engagement' },
        { number: '20+', label: 'social posts' },
      ],
      stamp: { icon: 'apple', year: '2024', place: 'Remote', color: 'cocoa' },
      interaction: null,
    },
    {
      id: 'patanjali',
      org: 'Patanjali Wellness Centre',
      shortName: 'Patanjali',
      title: 'HR Support and Sales Assistant',
      dates: 'May to September 2022',
      location: 'New Delhi, India',
      about: 'A family-run wellness store.',
      bullets: [
        { label: '', text: 'Trained 5 new staff on products, billing and the daily routine.' },
        { label: '', text: 'Kept the schedules, attendance and inventory in Excel.' },
        { label: '', text: 'Moved the displays around to match how people shopped, and the featured products sold more.' },
      ],
      takeaway: '',
      tools: [],
      stats: [
        { number: '5', label: 'staff trained' },
      ],
      stamp: { icon: 'store', year: '2022', place: 'New Delhi', color: 'butter' },
      interaction: null,
    },
  ],

  // "Support or marketing?", the popup game in The Review Course card (features.sortTheInbox).
  // Fictional emails, approved by Paridhi. The game shuffles them; the end screen uses this order.
  inbox: {
    draft: false,
    open: 'Try it: support or marketing?',
    title: 'Support or marketing?',
    disclaimer: 'Fictional emails. My real inbox stays private.',
    instructions: 'Drag each email to a tray, or use its buttons.',
    keyboardHint: 'Left arrow for Support, right arrow for Marketing.',
    from: 'From: a customer',
    postmarkPlace: 'Vancouver', // printed under the word on the postmark
    email: 'Email',
    sorted: 'Sorted',
    placedIn: 'Placed in',
    // Left tray first.
    trays: [
      { id: 'support', label: 'Support' },
      { id: 'marketing', label: 'Marketing' },
    ],
    // The first line whose `min` the score reaches is shown.
    scores: [
      { min: 5, text: 'Spot on.' },
      { min: 4, text: 'Sharp eye.' },
      { min: 3, text: 'Not bad.' },
      { min: 0, text: 'Tricky, right?' },
    ],
    mySort: "How I'd sort them",
    you: 'You',
    me: 'Me',
    closing: 'I get 50+ emails a week at work. The ones in the marketing tray turn into content and campaign ideas.',
    playAgain: 'Play again',
    close: 'Close',
    emails: [
      {
        id: 'login',
        text: "My login isn't working and my course starts tomorrow.",
        tray: 'support',
        reason: 'Urgent and personal. Fix it fast.',
      },
      {
        id: 'time-management',
        text: "Do you have anything on time management? I couldn't find it on your site.",
        tray: 'marketing',
        reason: 'Something is missing from the site. If one person asks, others are looking too.',
      },
      {
        id: 'discount',
        text: 'Is there a student discount?',
        tray: 'marketing',
        reason: 'A price objection. Worth tracking how often it comes up.',
      },
      {
        id: 'newsletter',
        text: 'Loved your last newsletter. Can you send more like it?',
        tray: 'marketing',
        reason: 'Tells you which content to make more of.',
      },
      {
        id: 'charged-twice',
        text: 'I was charged twice this month.',
        tray: 'support',
        reason: 'Billing problem. Fix it and apologize.',
      },
    ],
  },

  // The first two builds are the big tiles. The rest are short lines under them.
  builds: [
    {
      id: 'thread',
      title: 'Thread',
      type: 'Web app',
      status: 'Live',
      text: "Builds you a daily routine out of small habits. It asks about your energy, your goals and how consistent you usually are, then suggests something to match. It was the first thing I shipped on my own, with Claude's help.",
      link: { label: 'Try Thread', url: 'https://threadroutinebuilder.netlify.app' },
      image: { src: '/images/thread-builder.webp', width: 745, height: 1568, alt: 'Thread on a phone: choosing habits for a morning routine.' },
      interaction: null,
    },
    {
      id: 'blush',
      title: 'Blush',
      type: 'Mac app',
      status: 'In progress',
      text: "Lives in your menu bar and asks how you're feeling. You pick a word and get on with your day. The check-in below is built, and I'm still working on the rest.",
      link: null,
      image: null,
      interaction: 'blushBlob',
    },
    {
      id: 'dashboard',
      title: 'Personal dashboard',
      type: 'Web dashboard',
      status: '',
      text: 'My calendar, my Notion tasks and the weather on one page, updated live.',
      link: null, // Private: never link to it or show real data.
      image: null,
      interaction: null,
    },
    {
      id: 'ai-workflows',
      title: 'AI workflows',
      type: 'Automation',
      status: '',
      text: 'Claude, connected to my calendar, Gmail and Notion. It helps plan my week and drafts follow-ups. I check everything before it goes out.',
      link: null,
      image: null,
      interaction: null,
    },
  ],

  // The Blush check-in, as in the app's popup (features.blushBlob).
  blushPopup: {
    prompt: 'hey, how are you?',
    note: 'Go on, pick one. Nothing is saved.',
    moods: [
      { id: 'happy', label: 'happy' },
      { id: 'sad', label: 'sad' },
      { id: 'angry', label: 'angry' },
      { id: 'anxious', label: 'anxious' },
      { id: 'okay', label: 'okay' },
    ],
  },

  about: {
    paragraphs: [
      'I studied psychology at UBC, with a minor in data science, because I wanted to understand why people do things and be able to measure it.',
      "I joined The Review Course in customer support in June 2026. About three months later I was working on content and marketing analytics too. I still answer the inbox. It's where family doctors tell us what they're worried about, in their own words, and it's the best customer research we have.",
      'Before that I helped with UX research at an AI startup, did field research with preschoolers at a non-profit in New Delhi, and ran user surveys for a nutrition brand.',
      'Outside work I play poker, scuba dive, read, and reorganize my to-do system more often than I should.',
    ],
    facts: [
      { label: 'Based in', value: 'Vancouver, BC' },
      { label: 'Open to', value: 'Roles anywhere in Canada, hybrid, remote or in person' },
      { label: 'Studied', value: 'BA Psychology, minor in Data Science, UBC, 2026' },
      { label: 'Work', value: 'Eligible to work full-time in Canada' },
    ],
  },

  leadership: [
    {
      role: 'Head of Editorial Board',
      org: 'The Shriram Millennium School',
      dates: '2021 to 2022',
      text: "Led a team of 20 across writing, design and publishing, and started the school's first student-run Instagram account.",
    },
    {
      role: 'Drama Workshop Coordinator',
      org: 'Sarvahitey',
      dates: '2023',
      text: 'Ran theatre workshops for 30 children from underserved communities with three other coordinators.',
    },
    {
      role: 'Tutor',
      org: 'World Youth Council',
      dates: '2022',
      text: 'Taught English to three girls whose schooling was interrupted by Covid-19.',
    },
  ],

  skills: {
    groups: [
      { name: 'Marketing', items: ['Mailchimp', 'Newsletters', 'Content calendars', 'Meta Ads Manager', 'Zapier', 'Wix', 'OneUp', 'YouTube Studio', 'Canva'] },
      { name: 'Data', items: ['Google Analytics 4', 'UTM tracking', 'Campaign reporting', 'Excel', 'Python (pandas, scikit-learn)', 'R', 'SPSS', 'STATA', 'Altair'] },
      { name: 'Research', items: ['Surveys', 'Qualtrics', 'Experiments', 'Usability testing', 'Field observation', 'Research ethics'] },
      { name: 'Building', items: ['Claude Code', 'Claude', 'ChatGPT', 'JavaScript', 'React', 'Docker', 'Netlify'] },
    ],
    learning: ['SQL'],
  },

  certifications: [
    { name: 'Google Analytics Certification', detail: 'Google Skillshop', date: 'December 2026' },
    { name: 'TCPS 2: CORE 2022', detail: 'Research ethics', date: 'October 2023' },
    { name: 'Outstanding International Student Award', detail: 'University of British Columbia', date: '2022' },
    { name: '1st place, All-India Article Writing Competition', detail: '975+ participants', date: '' },
  ],

  contact: {
    // The only ticket on the site. It sits right above the contact buttons.
    ticket: {
      stub: 'Admit one',
      title: 'Coffee chat',
      detail: 'Vancouver or video call',
      hint: 'Tear off the stub to copy my email.',
      done: 'Email copied.',
      failed: 'Copy did not work. The address is selected, so you can copy it yourself.',
      tearLabel: 'Tear off the stub to copy my email',
      restoreLabel: 'Put the stub back',
    },
    text: "I'm looking for a full-time role in marketing analytics or consumer insights, in Vancouver or anywhere else in Canada. Email is the easiest way to reach me.",
    details: ['Vancouver, BC', 'Eligible to work full-time in Canada'],
    buttons: [
      { label: 'Copy email', action: 'copyEmail', style: 'primary' },
      { label: 'Resume', link: 'resume', style: 'secondary' },
      { label: 'LinkedIn', link: 'linkedin', style: 'secondary' },
      { label: 'GitHub', link: 'github', style: 'secondary' },
    ],
  },

  footer: '© 2026 Paridhi Bansal. Designed and built by Paridhi, with Claude.',
}
