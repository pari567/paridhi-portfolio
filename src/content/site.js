// All copy and data for the site. Components only read from here.
// Source of truth for the wording: docs/CONTENT.md. Change the copy there first, then here.
// An empty string, null or empty list means "don't show this". Nothing is ever shown as a placeholder.

export const site = {
  // Page title and link preview text. Written into index.html at build time (see vite.config.js).
  seo: {
    title: 'Paridhi Bansal | Marketing Analytics & Consumer Insights',
    // Paridhi chose the short About text for the meta description.
    description:
      "I'm a marketing coordinator with a background in psychology and data science. I like working out why people do what they do, then building something useful with the answer.",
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
      'I find out. Psychology for the why, data for the how much. Then I help turn it into campaigns, content and reports a team can use.',
    buttons: [
      { label: 'See my work', target: 'projects', style: 'primary' },
      { label: 'Resume', link: 'resume', style: 'secondary' },
      { label: 'LinkedIn', link: 'linkedin', style: 'secondary' },
    ],
    // Two sizes of the same square crop of photo.jpg: phones download the small one.
    photo: { src: '/photo-864.jpg', small: '/photo-640.jpg', alt: 'Paridhi Bansal, smiling', caption: "UBC Psych + Data · '26" },
  },

  // Section titles. `accent` is the one word shown in script; it must appear in `text`.
  sections: {
    experience: { text: 'Work experience', accent: 'experience' },
    projects: { text: 'Selected work', accent: 'work' },
    caseStudies: { text: 'Case studies', accent: 'studies' },
    built: { text: "Things I've built", accent: 'built' },
    about: { text: 'About me', accent: 'me' },
    skills: { text: 'Skills & tools', accent: 'tools' },
    visitReport: { text: 'Your visit, analyzed', accent: 'analyzed' },
    contact: { text: "Let's talk", accent: 'talk' },
  },

  labels: {
    openProject: 'Open project',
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
    leadership: 'Leadership and volunteering',
    skipToContent: 'Skip to content',
  },

  // Order here is the order on the page.
  // The first project is the large feature card. `id` is also the link that opens it (#online-shoppers).
  // `card` is the closed card. Story items marked `first` come before the findings in the open panel.
  projects: [
    {
      id: 'online-shoppers',
      card: { tag: 'Data science', result: 'Page value was the strongest predictor of a purchase.' },
      title: 'Online Shoppers Purchase Prediction',
      category: 'Data science',
      context: ['DSCI 310, UBC', 'January to April 2026', 'Team of four'],
      question: 'Can browsing behaviour predict who will buy?',
      figure: null,
      result: {
        heading: 'What we found',
        text: '',
        bullets: [
          'Page value was the strongest predictor of a purchase.',
          'High exit and bounce rates pointed to no purchase.',
          'Returning visitors and November sessions were more likely to convert.',
          'The model caught only about half of actual buyers.',
        ],
      },
      story: [
        // Draft wording, waiting for Paridhi's approval (docs/CONTENT.md section 6).
        {
          heading: 'My part',
          text: 'I built the data validation checks that run in the pipeline, wrote a class balance function with automated tests, made the SHAP plot easier to read and wrote its explanation, and contributed to the discussion of results.',
        },
        {
          heading: 'What we did',
          first: true,
          text: 'Trained a random forest model on the public Online Shoppers Purchasing Intention dataset, then used SHAP to explain which behaviours pushed a session towards a purchase. We built the whole analysis as a reproducible pipeline with Docker, automated tests, and a separate Python package for our shared functions.',
        },
        {
          heading: "What I'd tell a marketing team",
          text: "Engagement on high-value pages says more about intent than traffic does. The model was good at spotting people who wouldn't buy, but it caught only about half of actual buyers, so I'd improve that before using it to target anyone.",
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
        result: 'The infographic group reported higher average distress (3.20) than the article group (2.67).',
      },
      title: 'Heartstrings Against Headlines',
      category: 'Behavioural research',
      context: ['PSYC 217 Research Methods, UBC (A+)', 'September to December 2023', 'Team project'],
      question: 'Does the format of a news story change how it makes people feel?',
      figure: null, // the chart shows both numbers
      result: {
        heading: 'What we found',
        text: "The infographic group reported higher average distress (3.20) than the article group (2.67). With a sample this small, it's a signal, not proof.",
        bullets: [],
      },
      story: [
        {
          heading: 'What we did',
          first: true,
          text: 'Took a real news story about wildfires on Vancouver Island and made an infographic from the same facts. Participants were randomly assigned to one version, then rated their distress. We recruited 21 people and analyzed 17 after attention checks.',
        },
        {
          heading: 'Why it matters for marketing',
          text: "It's an A/B test of creative: same message, different format, different reaction.",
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
      card: { tag: 'Data viz', result: 'The youngest and oldest clients were the most likely to say yes.' },
      title: 'Bank Marketing Dashboards',
      category: 'Data visualization',
      context: ['DSCI 420, UBC'],
      question: "What makes someone say yes to a bank's phone campaign?",
      figure: { value: '41,188', label: 'bank campaign records turned into dashboards with my team' },
      result: {
        heading: 'What we found',
        key: 'The youngest and oldest clients were the most likely to say yes.',
        text: '',
        // Two of these are shorter than docs/CONTENT.md, to match the chart data. Paridhi to confirm.
        bullets: [
          'Age showed a U-shape: the youngest (18 to 25) and oldest (65+) groups had the highest subscription rates.',
          'Single clients subscribed more often than married clients at most education levels, and university-educated clients more often than those with basic education.',
          'Subscriptions clustered when interest rates were low.',
          'Loan status made little difference (subscription rates from 10.7% to 11.7%).',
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
          text: 'The demographic and financial views. I built a linked heatmap of education and marital status, an age-group chart, and a scatter plot of economic indicators you can filter by dragging.',
        },
        {
          heading: 'Result',
          text: 'People can explore for themselves how age, education, marital status and the economy relate to sign-ups.',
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
      label: "Predictions from our team's random forest, for example shoppers.",
      legend: "The shopper's behaviour",
      pageValue: { label: 'Page value', hint: 'How much the pages they viewed tend to lead to a sale.' },
      exitRate: { label: 'Exit rate', hint: 'How often those pages are the last one people see.' },
      bounceRate: { label: 'Bounce rate', hint: 'How often people land there and leave straight away.' },
      returning: 'Returning visitor',
      november: 'November',
      chance: 'Predicted chance of purchase',
      honest: 'Worth knowing: the model caught only about half of actual buyers.',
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
      coverCaption: 'Small sample: a signal, not proof. n = 17.',
      caption: 'Small sample: a signal, not proof. n = 17. Thin lines show ±1 SD (0.82 and 0.83).',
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
      prompt: 'The facts are the same. Does it feel different?',
      reveal: 'See the result',
      result: {
        heading: 'What our study found',
        numbers: '3.20 vs 2.67',
        text: 'With a real news story, the infographic group reported higher average distress (3.20 out of 5) than the article group (2.67). Only 17 people, so it is a signal, not proof.',
      },
    },
  },

  // Bank dashboards: Paridhi's own Vega-Lite charts, in public/data/bank. Only the words around them live here.
  // `picker` repeats the chart's click or drag as a dropdown; its names must match the chart file.
  bank: {
    // A snapshot of the heatmap for the card, drawn from the chart file by scripts/bank_cover.mjs.
    cover: {
      title: 'Subscription rate (%) by education and marital status',
      src: '/images/bank-heatmap.svg',
      alt: 'Heatmap of subscription rate by education level and marital status, from my dashboard.',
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
        'Medical education for family physicians across Canada. I started in customer support and moved into content and marketing analytics within about three months.',
      bullets: [
        {
          label: 'Customer inbox',
          text: 'To follow up on emails that could lead to a purchase, I built a tracking system: labels for buying intent, a log of each conversation, automated follow-up reminders and a weekly check of what converted.',
        },
        {
          label: 'Automation',
          text: 'To get new website contacts onto the right email list, I built automations linking Wix, Zapier and Mailchimp.',
        },
        { label: 'Video', text: 'I reworked the production pipeline, which now ships 8 videos a month.' },
        {
          label: 'Reporting',
          text: 'I track campaigns with UTM links, Google Analytics 4 and Meta Ads Manager, and report monthly to the marketing lead. Helped grow social engagement by 10%.',
        },
        {
          label: 'Email and content',
          text: 'I write and publish newsletters to 8,800+ subscribers, plus blog posts and landing pages, and I keep the content calendar.',
        },
        {
          label: 'Voice of the customer',
          text: 'I turn questions from 50+ physician inquiries a week into ideas for content and campaigns.',
        },
        { label: 'Events', text: 'Supported an in-person course in Toronto with 150 attendees.' },
      ],
      takeaway: 'Reading 50+ questions a week is the best customer research there is.',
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
          text: 'Ran registration, scheduling and reminders for a 10-session workshop series with 100+ participants, keeping attendance at 70 to 85%',
        },
        { label: '', text: 'Supported early-stage UX research planning for Alice' },
        { label: '', text: 'Wrote event descriptions and participant materials with a team spanning psychology, ethics and AI' },
      ],
      takeaway: 'Good research starts before the first question, with who shows up.',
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
        { label: '', text: 'Observed 20+ children aged 3 to 6 to see how they engaged with learning materials and games' },
        { label: '', text: 'Turned feedback from 50+ caregivers into recommendations for content and outreach' },
        { label: '', text: 'Produced 15+ plain-language visual summaries for families, partners and internal teams' },
      ],
      takeaway: 'Research only matters if the people who need it can use it.',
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
        { label: '', text: 'Grew Instagram engagement by 25% with a content strategy built on user surveys and audience research' },
        { label: '', text: 'Designed and ran user surveys and usability tests on the product experience' },
        { label: '', text: 'Created 20+ social posts, including reels and stories' },
      ],
      takeaway: 'Ask people first, then post.',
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
        { label: '', text: 'Trained and onboarded 5 staff on products, billing and daily routines' },
        { label: '', text: 'Built schedules and tracked attendance and inventory in Excel' },
        { label: '', text: 'Rearranged product displays around how customers shopped, lifting sales of featured products' },
      ],
      takeaway: 'My first lesson in reading people in real time.',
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
    closing:
      "Support keeps customers happy. Marketing signals tell you what to make next. That's how 50+ emails a week become ideas for content and campaigns.",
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
        reason: 'A content gap. If one person asks, others are searching too.',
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
        reason: 'Free feedback on what content works.',
      },
      {
        id: 'charged-twice',
        text: 'I was charged twice this month.',
        tray: 'support',
        reason: 'Billing problem. Solve it, apologize, move on.',
      },
    ],
  },

  builds: [
    {
      id: 'thread',
      title: 'Thread',
      type: 'Web app',
      status: 'Live',
      question: 'What helps a daily routine stick?',
      sections: [
        {
          heading: 'What it is',
          text: 'A web app that builds a daily routine from small habits. It asks about your energy, consistency and goals, then suggests routines to match. You can follow your progress by day, week, month or all time.',
        },
        {
          heading: 'Why I made it',
          text: "I wanted to turn behavioural psychology, like habit stacking, into something people could use. It's the first product I shipped on my own, using AI-assisted development.",
        },
      ],
      tools: ['JavaScript', 'Claude', 'Netlify'],
      link: { label: 'Try Thread', url: 'https://threadroutinebuilder.netlify.app' },
      image: null,
      interaction: null,
    },
    {
      id: 'blush',
      title: 'Blush',
      type: 'Mac app',
      status: 'In progress',
      question: 'What if checking in on your feelings took five seconds?',
      sections: [
        {
          heading: 'What it is',
          text: "A menu bar app with a small blob character. Log a quick emotion from a popup, or place yourself on a mood grid based on Russell's circumplex model of affect.",
        },
        { heading: 'Where it is now', text: 'The popup works. A journal, a trend chart and character animations are next.' },
      ],
      tools: ['Tauri', 'React', 'TypeScript', 'Claude Code'],
      link: null,
      image: null,
      interaction: 'blushBlob',
    },
    {
      id: 'dashboard',
      title: 'Personal dashboard',
      type: 'Web dashboard',
      status: '',
      question: '',
      sections: [
        {
          heading: 'What it is',
          text: 'A dashboard I built to see my day in one place. It pulls live data from Google Calendar, Notion and the weather through a small serverless proxy.',
        },
      ],
      tools: ['HTML', 'JavaScript', 'Netlify', 'Val Town', 'Notion and Google Calendar data'],
      link: null, // Private: never link to it or show real data.
      image: null,
      interaction: null,
    },
    {
      id: 'ai-workflows',
      title: 'AI workflows',
      type: 'Automation',
      status: '',
      question: '',
      sections: [
        {
          heading: 'What it is',
          text: 'I connected Claude to Notion, Gmail and Google Calendar so it can help me plan my week, keep my trackers up to date and draft follow-ups. I review anything before it goes out.',
        },
      ],
      tools: ['Claude', 'Notion', 'Gmail', 'Google Calendar'],
      link: null,
      image: null,
      interaction: null,
    },
  ],

  thisWebsite: { title: 'This website', text: 'Designed and built by me with Claude.' },

  about: {
    paragraphs: [
      'Most marketing decisions come down to one question: why do people do what they do?',
      'I studied Psychology with a minor in Data Science at UBC because I wanted to answer it from both sides. Psychology explains the why. Data shows how much, how often and whether anything changed.',
      "In June 2026 I joined The Review Course, a medical education company for family physicians, in customer support. Within about three months I had moved into content and marketing analytics. I still answer the inbox, because it's the best customer research there is: 50+ physicians a week telling us, in their own words, what they're worried about and what they need.",
      'Before that, I supported UX research at an AI coaching startup, did field research with young children and their caregivers at an education non-profit, and ran user surveys for a wellness brand.',
      "I also build things. I've launched a routine-building web app, I'm making a mood check-in app for Mac, and I've connected AI tools to my calendar, notes and email to run my own week.",
      'Outside work, I play poker, scuba dive, read, and redesign my productivity system more often than I should.',
    ],
    lookingFor: {
      heading: "What I'm looking for",
      text: 'A full-time role where understanding customers shapes what a team makes, says and measures.',
    },
    facts: [
      { label: 'Based in', value: 'Vancouver, BC' },
      { label: 'Open to', value: 'Roles anywhere in Canada: hybrid, remote or in person' },
      { label: 'Now', value: 'Marketing and Customer Experience Coordinator at The Review Course in Family Medicine' },
      { label: 'Education', value: 'BA Psychology, minor in Data Science, University of British Columbia, May 2026' },
      { label: 'Work', value: 'Eligible to work full-time in Canada' },
    ],
  },

  leadership: [
    {
      role: 'Head of Editorial Board',
      org: 'The Shriram Millennium School',
      dates: '2021 to 2022',
      text: "Led a 20-member team across writing, design and publishing, and started the school's first student-run Instagram account.",
    },
    {
      role: 'Drama Workshop Coordinator',
      org: 'Sarvahitey',
      dates: '2023',
      text: 'Ran theatre workshops with three other coordinators to build confidence and public speaking for 30 children from underserved communities.',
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
      {
        name: 'Marketing',
        items: ['Mailchimp', 'email newsletters', 'content calendars', 'Wix', 'Zapier', 'OneUp', 'Meta Ads Manager', 'YouTube Studio', 'Canva'],
        usedFor: [
          { skill: 'Mailchimp', note: 'Newsletters to 8,800+ subscribers' },
          { skill: 'Zapier', note: 'Moving website contacts into the right Mailchimp list' },
        ],
      },
      {
        name: 'Analytics and data',
        items: [
          'Google Analytics 4 (certified)',
          'UTM tracking',
          'campaign reporting',
          'Excel',
          'Python (pandas, scikit-learn, SHAP)',
          'R',
          'SPSS',
          'STATA',
          'Altair',
        ],
        usedFor: [
          { skill: 'Google Analytics 4', note: 'Monthly campaign reports at The Review Course' },
          { skill: 'Excel', note: 'UTM links and tracking at The Review Course, field data at Rocket Learning' },
          { skill: 'Python', note: 'The purchase prediction model and the bank dashboards' },
          { skill: 'R, SPSS and STATA', note: 'Statistics coursework at UBC' },
        ],
      },
      {
        name: 'Research',
        items: [
          'survey design',
          'Qualtrics',
          'experiment design',
          'usability testing',
          'field observation',
          'turning feedback into recommendations',
          'research ethics',
        ],
        usedFor: [
          { skill: 'Surveys and usability tests', note: 'Product and content research at YumFuel' },
          { skill: 'Field observation', note: '20+ children at Rocket Learning' },
        ],
      },
      {
        name: 'Building and AI',
        items: ['Claude', 'Claude Code', 'ChatGPT', 'AI-assisted coding', 'JavaScript', 'React', 'Docker', 'Netlify'],
        usedFor: [{ skill: 'Claude Code', note: 'Building Blush' }],
      },
      {
        name: 'Working with people',
        items: ['clear writing', 'presenting findings', 'stakeholder updates', 'customer support'],
        usedFor: [],
      },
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
    ticket: { stub: 'Admit one', title: 'Coffee chat', detail: 'Vancouver or video call' },
    text: "I'm looking for a full-time role in marketing, analytics or consumer insights, where understanding customers shapes what a team makes and says. If that sounds like your team, I'd love to hear from you.",
    details: ['Vancouver, BC', 'Open to roles across Canada', 'Eligible to work full-time in Canada'],
    buttons: [
      { label: 'Copy email', action: 'copyEmail', style: 'primary' },
      { label: 'Resume', link: 'resume', style: 'secondary' },
      { label: 'LinkedIn', link: 'linkedin', style: 'secondary' },
      { label: 'GitHub', link: 'github', style: 'secondary' },
    ],
  },

  footer: '© 2026 Paridhi Bansal. Designed and built by Paridhi, with Claude.',
}
