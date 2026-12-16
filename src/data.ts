// Every string on the site lives here: brand details, the projects, the
// services and the contact copy. Facts come from the repositories' READMEs;
// if a claim is not in a repo or on a live site, it does not belong here.
export const BRAND = {
  name: 'Galaxy Mushi',
  short: 'Galaxy',
  role: 'Developer, Dar es Salaam',
  email: 'galaxymushizo@gmail.com',
  whatsapp: '+255 699 279 126',
  location: 'Dar es Salaam, Tanzania',
  github: 'https://github.com/galaxymushi',
  tagline: 'Android apps, web apps and AI tools from Dar es Salaam.',
  intro: 'I build Android apps, web apps and AI tools in Dar es Salaam. The code for all of it is public on GitHub.',
}

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const

// Real logos, downloaded from Simple Icons. Used by the marquee and the
// stack chips so nothing is a stand-in glyph.
export const TECH = [
  { name: 'Kotlin', file: 'kotlin' },
  { name: 'Flutter', file: 'flutter' },
  { name: 'Next.js', file: 'nextdotjs' },
  { name: 'Astro', file: 'astro' },
  { name: 'PostgreSQL', file: 'postgresql' },
  { name: 'Gemini', file: 'googlegemini' },
  { name: 'Python', file: 'python' },
  { name: 'TypeScript', file: 'typescript' },
  { name: 'Docker', file: 'docker' },
  { name: 'SQLite', file: 'sqlite' },
]

// ---------------------------------------------------------------------------
// Home page copy

export const HOME = {
  eyebrow: 'Developer · Dar es Salaam',
  title: 'Galaxy Mushi',
  heroLead:
    'A rent manager for landlords, a Flutter eye-health app for a clinic in Mbagala, a Python research agent and two live sites.',
  heroNote: 'Latest release: AskOptSam & Eye v2.4.7 for Android.',
  stats: [
    { value: '4', label: 'Projects, all public' },
    { value: '2', label: 'Live deployments' },
    { value: '2', label: 'Client builds' },
  ],
  statement:
    'Android apps, web apps and AI tools for people in Dar es Salaam — built from the constraint, shipped in English and Kiswahili, and left with a README.',
  approach: {
    eyebrow: 'The approach',
    title: 'What I build',
    lead: 'Four kinds of work, all of it in the repos. No demo reels, no invented case studies.',
  },
  work: {
    eyebrow: 'Selected work',
    title: 'Two of the four are live.',
    lead: 'Every project links to its repository, and where it is deployed, to the running site. The screenshots here are taken from those sites and apps.',
    cta: 'All four projects',
  },
  how: {
    eyebrow: 'How I work',
    title: 'Four habits the code shows.',
    steps: [
      {
        title: 'Start from the constraint',
        body: 'A 45 MB APK, a phone that goes offline, one admin managing forty tenants. The limit comes first, then the screens.',
      },
      {
        title: 'Let the data leave',
        body: 'JSON backup, local storage, printable receipts. KodiSalama exports and restores; AskOptSam keeps working without a connection.',
      },
      {
        title: 'Ship in both languages',
        body: 'KodiSalama is Kiswahili-first — vyumba, wapangaji, malipo — so a landlord reads the app in the language they already use.',
      },
      {
        title: 'Leave the README behind',
        body: 'What it does, what it needs to run, and what it does not claim. Every repository here has one.',
      },
    ],
  },
  live: {
    eyebrow: 'Live now',
    title: 'Click through the real thing.',
    note: 'Two sites are deployed and one app is on GitHub Releases. Every screenshot on this site comes from one of them.',
  },
  cta: {
    eyebrow: 'Contact',
    title: 'Email or WhatsApp, whichever is easier.',
    body: 'Both are on the contact page. No funnel, no calendar link in the way.',
  },
}

export const FOOTER = {
  ctaTitle: 'Need an Android app or a website?',
  ctaBody: 'I am in Dar es Salaam. Email or WhatsApp is the fastest way to reach me.',
  columns: [
    {
      title: 'Site',
      links: [
        { label: 'Home', to: '/' },
        { label: 'Work', to: '/work' },
        { label: 'About', to: '/about' },
        { label: 'Contact', to: '/contact' },
      ],
    },
    {
      title: 'Projects',
      links: [
        { label: 'AskOptSam & Eye', to: '/work/askoptsam' },
        { label: 'KodiSalama', to: '/work/kodisalama' },
        { label: 'Optsam Eye Care', to: '/work/optsam-eye-care' },
      ],
    },
  ],
  legal: 'Galaxy Mushi.',
}

// ---------------------------------------------------------------------------
// Projects

export type ProjectKind = 'Mobile app' | 'Web app' | 'AI system' | 'Website'

export type Project = {
  slug: string
  name: string
  kind: ProjectKind
  year: string
  tagline: string
  summary: string
  role: string
  icon: 'heart' | 'chart' | 'search' | 'home' | 'globe' | 'eye'
  stack: string[]
  highlights: string[]
  detail: string[]
  links: { label: string; href: string }[]
  /** Real screenshot, taken from the live site. */
  shot?: string
  shotAlt?: string
  /** Real phone screenshots, for projects that only exist as an app. */
  shots?: { src: string; alt: string }[]
  /** A designed cover, for a live app that sits behind a login. */
  cover?: {
    kicker: string
    words: [string, string]
    sub: string
    items: { icon: string; label: string }[]
  }
  /** Shown instead of a screenshot when there is no interface to capture. */
  visualNote?: string
  featured?: boolean
}

export const PROJECTS: Project[] = [
  {
    slug: 'askoptsam',
    name: 'AskOptSam & Eye',
    kind: 'Mobile app',
    year: '2026',
    tagline: 'A Kiswahili eye-health assistant, and a camera that describes the room out loud.',
    summary:
      'One Flutter app for Optsam Eye Care with two modes: AskOptSam answers eye-health questions in Kiswahili and English, and Eye · Msaidizi wa Maono reads text, answers questions about what the camera sees and narrates the surroundings for blind and low-vision users.',
    role: 'Design and development for Optsam Eye Care',
    icon: 'eye',
    stack: ['Flutter', 'Dart', 'Gemini 2.5 Flash', 'Neural TTS'],
    highlights: [
      'Soma reads printed text aloud, Uliza answers questions about the camera view, Elezea narrates the room',
      'AskOptSam adds a daily eye-care briefing and a 28-day eye-health library',
      'Released as an APK, version 2.4.7, with the source and releases on GitHub',
    ],
    detail: [
      'AskOptSam and Eye are one Android app built for Optsam Eye Care. AskOptSam is the consultation side: questions in Kiswahili or English, a daily briefing called Jambo Jipya la Leo, and a month-long library of eye-health articles.',
      'Eye · Msaidizi wa Maono is the accessibility side, built voice-first for blind and low-vision users. Gemini 2.5 Flash handles the camera and Gemini Neural TTS does the speaking, on high-contrast screens with large controls.',
      'The companion web MVP (askoptsam) is still pre-launch and runs in demo mode. Its README states plainly that it is not clinically validated, not a medical device and not an emergency service — so this site does not present it as any of those.',
    ],
    links: [
      { label: 'Download the APK', href: 'https://github.com/galaxymushi/askoptsam-eye/releases/latest' },
      { label: 'Source', href: 'https://github.com/galaxymushi/askoptsam-app' },
    ],
    shots: [
      {
        src: '/images/work/askoptsam-asksam.webp',
        alt: 'AskOptSam chat screen in Kiswahili: Habari, mimi ni AskOptSam, the Eye — Msaidizi wa Maono card, the question field and suggested eye-care questions',
      },
      {
        src: '/images/work/askoptsam-aeye.webp',
        alt: 'The aEye screen of the same app: Soma, Uliza and Elezea cards on dark blue, the voice-command panel and the bottom navigation',
      },
    ],
    featured: true,
  },
  {
    slug: 'kodisalama',
    name: 'KodiSalama',
    kind: 'Mobile app',
    year: '2026',
    tagline: 'Rooms, tenants and rent for Tanzanian landlords, in Kiswahili.',
    summary:
      'Rent management that started as an Android APK and now also runs as a Next.js web app: rooms, tenants, payments, debts, Swahili SMS receipts and tenancy contracts.',
    role: 'Design, build and deployment',
    icon: 'home',
    stack: ['Next.js', 'PostgreSQL', 'Drizzle', 'Android APK'],
    highlights: [
      'A dashboard with occupancy, monthly revenue, debtors and recent payments',
      'Payments by cash, M-Pesa, Tigo Pesa, Airtel Money or bank, with period tracking',
      'Swahili SMS receipts and reminders through Africa’s Talking, or handed to WhatsApp',
      'Every landlord sees only their own rooms and tenants — queries are scoped by owner on the server',
    ],
    detail: [
      'KodiSalama means safe rent. It is built for landlords who manage a handful of units and keep the record in a notebook: who has paid, which tenant reported a leaking tap, when the lease ends.',
      'The Android build stores everything on the phone and sends a summary notification at 08:00. The web build on Vercel keeps the same records in PostgreSQL, with self-service accounts, scrypt-hashed passwords, signed session cookies and rate limiting on login.',
      'Both builds share the same Kiswahili vocabulary — vyumba, wapangaji, malipo, madeni, mikataba — so a landlord moving between phone and browser is not learning a second product.',
    ],
    links: [
      { label: 'Live web app', href: 'https://kodisalama.vercel.app' },
      { label: 'Android APK', href: 'https://github.com/galaxymushi/kodisalama-apk' },
      { label: 'Web source', href: 'https://github.com/galaxymushi/kodisalama' },
    ],
    cover: {
      kicker: 'Kiswahili-first · TZS',
      words: ['Kodi', 'Salama'],
      sub: 'Rent, tenants, receipts and debts for landlords in Tanzania.',
      items: [
        { icon: 'home', label: 'Vyumba' },
        { icon: 'users', label: 'Wapangaji' },
        { icon: 'wallet', label: 'Malipo' },
        { icon: 'file', label: 'Mikataba' },
      ],
    },
    featured: true,
  },
  {
    slug: 'optsam-eye-care',
    name: 'Optsam Eye Care',
    kind: 'Website',
    year: '2026',
    tagline: 'The site for an optometrist and optical workshop in Mbagala.',
    summary:
      'Seven static pages for a real clinic in Dar es Salaam: services, eyewear, community screening work, directions and a phone number people can call.',
    role: 'Design, build and content',
    icon: 'globe',
    stack: ['Astro 5', 'TypeScript', 'Static'],
    highlights: [
      'Fully static, no client framework, no tracking, self-hosted fonts',
      'The enquiry form composes an email or WhatsApp message in the visitor’s own app — nothing is stored by the site',
      'Photographs are captioned with the school or clinic they came from, with a sources page behind them',
    ],
    detail: [
      'Optsam is a primary eye care clinic and optical workshop in Mbagala, Dar es Salaam, founded by optometrist J.M. Samwel — practice from 2017, business identity from 2019.',
      'The site covers the work end to end: eye examinations, prescription spectacles, the workshop where lenses are fitted, contact lenses, and referral to an ophthalmologist when specialist care is the right answer.',
      'The copy is deliberately careful. Opening hours are not published because they change, availability has to be confirmed by phone, and every factual claim on the site traces back to a source listed on its own page.',
    ],
    links: [
      { label: 'Live site', href: 'https://galaxymushi.github.io/optsam-eye-care-website/' },
      { label: 'Source', href: 'https://github.com/galaxymushi/optsam-eye-care-website' },
    ],
    shot: '/images/work/optsam-eye-care.jpg',
    shotAlt: 'The Optsam Eye Care home page: A practice, not just a counter, with a photo of an optometrist examining a patient',
    featured: true,
  },
  {
    slug: 'tanzania-problem-finder',
    name: 'Tanzania Problem Finder',
    kind: 'AI system',
    year: '2026',
    tagline: 'A Python agent that emails the five strongest opportunities it finds each day.',
    summary:
      'An autonomous agent that searches for evidence-based problems in Tanzania, filters and scores them, and sends a daily report of the top five opportunities — with a written rule against inventing evidence.',
    role: 'Build',
    icon: 'search',
    stack: ['Python', 'SQLite', 'Custom Search API', 'Docker'],
    highlights: [
      'Runs on a scheduler — every three hours by default — or once, from run_agent.py',
      'Collects, de-duplicates, analyses and scores before ranking anything',
      'The README bans fabricated evidence: no invented statistics, quotes or sources, and "Insufficient evidence." when there is none',
    ],
    detail: [
      'The pipeline is collectors, discovery, analysis, scoring and notifications, with SQLite in the middle and email at the end. Google Custom Search supplies the raw material; Gmail SMTP sends the report.',
      'The evidence rule is the interesting part. The agent is not allowed to invent search volume, statistics, complaints, market size or sources, and it has to say when the evidence runs out — which makes the daily report shorter and more checkable.',
      'It ships with a Dockerfile, a docker-compose file and instructions for running it from cron or a systemd timer.',
    ],
    links: [{ label: 'Source', href: 'https://github.com/galaxymushi/tanzania-problem-finder' }],
    visualNote: 'No interface: it runs on a schedule and emails a report.',
  },
]

export const PROJECT_KINDS: ('All' | ProjectKind)[] = ['All', 'Mobile app', 'Web app', 'AI system', 'Website']

// ---------------------------------------------------------------------------
// Services — each one is work that exists in the repos above.

export const SERVICES = [
  {
    icon: 'phone',
    title: 'Android apps',
    body: 'Kotlin and Flutter, released as signed APKs: rent management for landlords, and a voice-first eye-health app.',
    tags: ['Kotlin', 'Flutter', 'APK releases'],
  },
  {
    icon: 'globe',
    title: 'Websites and web apps',
    body: 'Next.js, Astro and Vite: a clinic site with seven static pages and the web build of KodiSalama.',
    tags: ['Next.js', 'Astro', 'Tailwind'],
  },
  {
    icon: 'sparkles',
    title: 'AI features',
    body: 'Gemini in the product rather than in a demo: written health insights, camera descriptions with speech, and a research agent that refuses to invent evidence.',
    tags: ['Gemini', 'Neural TTS', 'Python'],
  },
  {
    icon: 'chart',
    title: 'Data-heavy screens',
    body: 'The unglamorous part: dashboards for rent, results and payments, with PostgreSQL or SQLite underneath and export that actually opens.',
    tags: ['PostgreSQL', 'Drizzle', 'SQLite'],
  },
]

// ---------------------------------------------------------------------------
// About

export const ABOUT = {
  eyebrow: 'About',
  title: 'Galaxy Mushi, developer in Dar es Salaam.',
  lead: 'I build Android apps, websites and AI tools in Dar es Salaam, Tanzania — usually for businesses here, sometimes for myself. I take a project from the first sketch to something people actually use.',
  pillars: [
    {
      title: 'What I do',
      body: 'Android apps, websites and AI features — the screens, the data, the deployment, and a README that explains how it runs.',
    },
    {
      title: 'Who I build for',
      body: 'Businesses and organisations here first: a clinic in Mbagala, landlords tracking rent. A few projects are my own.',
    },
    {
      title: 'How I work',
      body: 'Kotlin and Flutter for Android, Next.js and Astro for the web, PostgreSQL or SQLite for data, Gemini only where it helps.',
    },
  ],
  paragraphs: [
    'The client work is real. Optsam Eye Care in Mbagala has its clinic website and the AskOptSam & Eye Android app, both designed, built and shipped by me. KodiSalama started as an APK for landlords who kept rent in a notebook and now also runs as a web app on Postgres.',
    'The rest are mine, and where something is unfinished the README says so — this site repeats that rather than rounding it up.',
  ],
  facts: [
    { label: 'Based in', value: 'Dar es Salaam, Tanzania' },
    { label: 'Languages', value: 'English & Kiswahili' },
    { label: 'Code', value: 'github.com/galaxymushi' },
    { label: 'Latest release', value: 'AskOptSam & Eye v2.4.7' },
  ],
  skills: [
    { title: 'Languages', items: ['Kotlin', 'Dart', 'TypeScript', 'Python', 'SQL'] },
    { title: 'Mobile', items: ['Android SDK', 'Flutter', 'Android APK'] },
    { title: 'Web', items: ['Next.js', 'Astro', 'React', 'Tailwind CSS', 'Vite'] },
    { title: 'Data and AI', items: ['PostgreSQL', 'Drizzle ORM', 'SQLite', 'Firebase', 'Gemini API'] },
  ],
  contact: {
    note: 'The fastest reply comes from email or WhatsApp, both on the contact page.',
  },
}

// ---------------------------------------------------------------------------
// Contact

export const CONTACT = {
  eyebrow: 'Contact',
  title: 'Send a message.',
  lead: 'The form opens your own mail app with the message written, so nothing is stored on this site. Email or WhatsApp is quicker if you would rather skip it.',
  projectTypes: ['Website', 'Android app', 'AI tool', 'Something else'] as const,
  faq: [
    {
      q: 'Where is the code?',
      a: 'Every project links to its repository, and the client work is public too: the Optsam site, the AskOptSam app and KodiSalama are all MIT licensed on GitHub.',
    },
    {
      q: 'Which parts are unfinished?',
      a: 'The askoptsam web MVP is still in demo mode, and Tanzania Problem Finder is a scheduled script with no interface. Each project page says so.',
    },
    {
      q: 'Do you work in English and Kiswahili?',
      a: 'Yes. The eye app and the rent app both ship in Kiswahili and English, and I answer in either.',
    },
  ],
}
