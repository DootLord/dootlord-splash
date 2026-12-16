// Everything the site says lives in this file. Edit the text here; the layout
// and animation pick it up automatically.
//
// Any list can be longer or shorter, and a section whose list is empty is left
// off the page (and out of the nav). Fields left as '' are simply not shown.

export const CONTENT = {
  /* ---------- splash screen ---------- */
  splash: {
    taglines: ['doot doot', 'bones, but shiny', 'powered by calcium', 'certified spooky', 'dootlord.meme'],
    // Buttons under the title. Leave empty to hide the row.
    links: [
      { label: 'Blog', href: 'blog/' },
      { label: 'Signal Lab', href: 'https://signal-lab.fyi/' },
      { label: 'GitHub', href: 'https://github.com/DootLord' },
    ],
    // One is picked at random per skull click. A static page can't list a
    // folder, so add new files from audio/ here.
    sounds: ['audio/doot-dan.mp3', 'audio/doot-becca.mp3', 'audio/doot-jack.mp3'],
    soundVolume: 0.7,
  },

  /* ---------- featured (shown first, right after the splash) ---------- */
  // Each entry gets its own section and nav link, in this order. `id` is its
  // #anchor, so keep it unique. Leave the list empty to show none.
  featured: [
    {
      id: 'real3d',
      card: 'real3d', // drawn with the library itself, see real3d-card.js
      kicker: 'in development',
      name: 'real3d',
      tagline: 'Retro 3D pixel art for the web.',
      blurb: 'A library of buttons, sliders, panels and other interface pieces that look like chunky pixel art but are really small 3D scenes, lit in real time by a lamp that follows your pointer.',
      points: [
        'Brass, steel, stone, wood and more, with real shadows',
        'Sparks, smoke and fire effects',
        'Works with plain HTML or React',
      ],
      href: 'https://real3d.dootlord.meme/',
      cta: 'Visit real3d',
    },
    {
      id: 'signal-lab',
      kicker: 'now live',
      name: 'Signal Lab',
      tagline: 'Stay ahead of what developers are building with next.',
      blurb: 'Signal Lab keeps developers up to date on current and upcoming tech trends, so you can stay current without digging through the noise yourself.',
      points: [
        "What's trending in tech right now",
        "What's coming up next",
        'Made for developers who want to stay up to date',
      ],
      href: 'https://signal-lab.fyi/',
      cta: 'Visit Signal Lab',
    },
  ],

  /* ---------- about / background ---------- */
  about: {
    name: 'DootLord',
    role: 'Software Engineer',
    bio: [
      'Software engineer with 8+ years of professional experience delivering and operating production software, mostly in TypeScript, Node.js, React, Angular, PHP and SQL on cloud-hosted infrastructure.',
      'Broad full-stack background, from frontend and APIs to real-time systems, CI/CD and production support. Comfortable taking an unfamiliar problem from first requirement through to production, working directly with stakeholders and supporting other engineers.',
    ],
    // The quick-facts box. Any label / value pairs you like.
    stats: [
      { label: 'Class', value: 'Full-stack engineer' },
      { label: 'Experience', value: '8+ years' },
      { label: 'Main stack', value: 'TypeScript / Node.js' },
      { label: 'Also', value: 'Technical leadership' },
      { label: 'Status', value: 'Employed' },
    ],
    education: [
      {
        title: 'BSc Computer Science',
        place: '',
        period: '',
        // Optional. Shown as a list under the degree.
        projects: [
          { name: 'Flower classifier', summary: 'Designed and trained a neural network that identifies flowers and classifies them by species, covering data preparation, training and evaluating accuracy.' },
          { name: 'Family home dashboard', summary: 'A self-hosted dashboard for the household, bringing together shared file hosting, local weather, news headlines and live temperature statistics from around the home.' },
          { name: 'Self-hosted Git platform', summary: 'A GitHub-style alternative for hosting, managing and maintaining repositories, built around bug tracking so issues stay tied to the code they affect.' },
        ],
      },
    ],
  },

  /* ---------- abilities ---------- */
  skills: [
    { group: 'Software engineering', items: ['TypeScript', 'JavaScript', 'Node.js', 'React', 'Angular', 'PHP', 'REST APIs'] },
    { group: 'Data & integrations', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'WebSockets', 'SSO / JWT'] },
    { group: 'Cloud & delivery', items: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Grafana'] },
    { group: 'Engineering practice', items: ['Code review', 'Mentoring', 'Unit testing', 'Performance debugging', 'Production support'] },
    { group: 'Video Gaming', fun: true, items: ['WoW Forever enjoyer', 'Deadlock Abrams Insta-locker', 'Minecraft Create fan'] },
    { group: 'Other talents', fun: true, items: ['Guitarist', 'Hand farter', 'Pack opener', 'Skeleton enthusiast', 'Mono-black mana enthusiast'] },
  ],

  /* ---------- career, newest first ---------- */
  experience: [
    {
      role: 'Full Stack Developer',
      company: 'An eLearning platform company',
      period: '2020 — 2026',
      location: '',
      summary: 'Built and ran production software end to end across a modern TypeScript/Node.js platform and a legacy PHP estate, growing into technical leadership along the way.',
      points: [
        'Helped rewrite a fragile legacy JavaScript courseware application into a maintainable React system built from reusable components.',
        'Built REST APIs and customer integrations with Node.js/Express, including SSO, JWT authentication, access controls and audit logging.',
        'Designed real-time workflows with WebSockets and background workers, such as notifying users in-browser when queued reports finished.',
        'Built an internal AI-assisted translation tool that converts large eLearning courses into 100+ languages in minutes.',
        'Picked up Cordova from scratch to ship a production mobile app in under a month; it is still used by 1,000+ Android users.',
        'Took on technical leadership: prioritising work with stakeholders, making release decisions, leading code reviews, interviewing and mentoring.',
      ],
      tags: ['TypeScript', 'Node.js', 'React', 'Angular', 'PHP', 'AWS', 'Docker'],
    },
    {
      role: 'Full Stack Developer',
      company: 'A digital agency',
      period: '2020',
      location: '',
      summary: 'Two-person team delivering configurable WordPress sites for multiple clients, turning supplied designs into working production sites.',
      points: [],
      tags: ['WordPress', 'Gutenberg'],
    },
    {
      role: 'Junior Developer',
      company: 'A market research company',
      period: '2019',
      location: '',
      summary: 'Six-person agile team maintaining internal authentication and survey-management services, contributing security improvements, UI components and application changes.',
      points: [],
      tags: ['PHP', 'Node.js', 'MySQL'],
    },
    {
      role: 'Web Developer',
      company: 'A university IT department',
      period: '2017 — 2018',
      location: '',
      summary: 'Co-created and maintained operational tools for IT staff, including query logging, check-in, stock and inventory systems.',
      points: [],
      tags: ['PHP', 'MySQL', 'Node.js', 'Electron'],
    },
  ],

  /* ---------- projects ---------- */
  projects: [
    {
      name: 'Eden',
      blurb: 'An EVE Online-inspired game that runs in the browser, with large real-time persistent battles, buildings, an economy and more.',
      tags: ['Browser game', 'Real-time', 'Persistent world'],
      href: '',
    },
    {
      name: 'Catalyst',
      blurb: 'A FiveM (GTA V multiplayer) server that I host myself and build the content for from scratch.',
      tags: ['FiveM', 'Self-hosted'],
      href: '',
    },
    {
      name: 'Florbs',
      blurb: 'A loot-box opening game, built full stack.',
      tags: ['Game', 'Full stack'],
      href: '',
    },
    {
      name: 'Mobile AI assistant',
      blurb: 'An AI assistant for my phone that integrates with tools and talks to my own API directly.',
      tags: ['AI', 'Mobile'],
      href: '',
    },
  ],

  /* ---------- personal ---------- */
  personal: [
    { title: 'Modding', text: 'Contributed bug fixes to the Ultimate Apocalypse mod for Dawn of War – Soulstorm, merged and shipped in releases.' },
    { title: 'Self-hosting', text: 'Running my own containerised services, with Cloudflare out front.' },
    { title: 'Currently learning', text: 'Go, and going deeper on cloud and container topics.' },
  ],

  /* ---------- contact ---------- */
  contact: {
    blurb: 'If you have an idea or want to build something together, reach out on GitHub.',
    links: [
      { label: 'GitHub', href: 'https://github.com/DootLord' },
    ],
  },
};
