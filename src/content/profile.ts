/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE — it is the only file you need to touch.
 *  Everything on the site reads from here.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Yash More",
  /** Shown under your name in the hero. */
  role: "IT Service Desk Analyst",
  location: "Pune, India",
  /**
   * The email address is deliberately NOT here — it would end up in the static
   * HTML for scrapers. It lives server-side in ENQUIRY_TO_EMAIL and is only
   * revealed after someone actually submits the enquiry form.
   *
   * The WhatsApp number is public by necessity: a wa.me link can't work
   * without it.
   */
  whatsapp: {
    /** Digits only, including country code — this is what wa.me needs. */
    number: "919511283516",
    display: "+91 95112 83516",
    /** Pre-filled first message. */
    prefill: "Hi Yash — I saw your portfolio and wanted to get in touch.",
  },
  /**
   * Big statement at the top of the page. Keep it to one line if you can.
   * Supports **bold** and ==highlight== anywhere in the copy on this page.
   */
  tagline: "I'm the **first point of contact** when something breaks, or looks wrong.",
  /** One line under the tagline. Context, not a second pitch. */
  taglineSub:
    "Service desk, technical support and endpoint security — ==triaged, tracked, resolved==.",
  /**
   * About copy, drawn from the resume's summary and work experience — every
   * claim here appears there. Shift/location availability is deliberately
   * limited to what the resume says.
   */
  about: [
    "I'm an **IT service desk analyst** with hands-on L1 experience in endpoint security. At Infotact Solutions I was the first point of contact for **10–20 security alerts and incidents a day** — triaging each one, logging and tracking it in Jira, and escalating the critical ones to internal IT teams.",
    "Day to day that means troubleshooting Windows 10/11, Office and Outlook, hardware and networks; managing user accounts and password resets in Active Directory and Microsoft 365; and ==writing down what I found==, so the next similar case gets resolved faster.",
    "Before that I was a backend intern at Heuristic Technopark, debugging APIs across **5+ projects** and cutting latency by 20%. I still build — a CRM, a real-estate platform, an AI assistant that fails over between providers — so I understand the systems behind the tickets.",
    "I support users in **English, Hindi and Marathi**, and I'm available for rotational and night shifts.",
  ],
  available: true,
  availabilityNote: "Open to service desk and technical support roles",
} as const;

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yash-more-8b9272361/" },
  { label: "GitHub", href: "https://github.com/moreyash007" },
];

/** Ready-to-use wa.me link with the greeting pre-filled. */
export const whatsappHref = `https://wa.me/${profile.whatsapp.number}?text=${encodeURIComponent(
  profile.whatsapp.prefill,
)}`;

/** Small numbers under the hero — each one comes straight from the resume. */
export const stats = [
  { value: "10–20", label: "Alerts handled a day" },
  { value: "20%", label: "Lower API latency" },
  { value: "6", label: "Certifications" },
];

/* ── Projects ──────────────────────────────────────────────── */

/**
 * The long-form write-up behind a project. Any project with a `caseStudy`
 * gets a "Read case study" button that opens a full-screen reader.
 */
export type CaseStudy = {
  /** One-line framing shown under the title in the reader. */
  role: string;
  /** What was wrong / what needed to exist. 1–2 paragraphs. */
  problem: string;
  /** What you actually built, and the decisions behind it. 1–2 paragraphs. */
  solution: string;
  /** Why each piece of the stack is there. */
  stack: { name: string; why: string }[];
  /** The short version, for someone skimming. */
  summary: string;
  /** What you'd keep, change, or learned. */
  conclusion: string;
  /**
   * Screenshots of the finished site. Drop files in /public/work/ and
   * reference them as "/work/name.jpg". Each renders full-width in the
   * reader; empty slots show a numbered plate until you add the real thing.
   */
  images: { src?: string; caption: string }[];
};

/** Icon key used for the themed placeholder — see ProjectVisual.tsx for the mapping. */
export type ProjectIconKey =
  | "media"
  | "focus"
  | "cafe"
  | "barber"
  | "kanban"
  | "ticket"
  | "home";

export type Project = {
  /** URL-safe id. Used for the case study anchor. */
  slug: string;
  title: string;
  /** Client, or "Personal project", or "Open source". */
  client: string;
  year: string;
  summary: string;
  /** Shown as small pills on the card. */
  tags: string[];
  /** Live site. Omit for no button. */
  href?: string;
  /** Source code. Omit for no button. */
  repo?: string;
  /**
   * Drop an image in /public/work/ and reference it as "/work/name.jpg".
   * Leave undefined to show a themed icon placeholder instead (see `theme`).
   */
  image?: string;
  /** Icon + accent shown in place of a real screenshot, until one exists. */
  theme?: { icon: ProjectIconKey; accent: string };
  /** Makes the card span the full width on desktop. Use for your best 1–2. */
  featured?: boolean;
  caseStudy?: CaseStudy;
};

/**
 * Project details come from the resume (CRM, real-estate platform, AI
 * assistant) and from the live sites and repo (Neurofence). Nothing here is
 * invented: a project without a case study simply doesn't have enough real
 * detail to write one yet.
 */
export const projects: Project[] = [
  {
    slug: "sai-space-crm",
    title: "Sai Space Realty CRM",
    client: "Sai Space Realty",
    year: "2026 — Present",
    summary:
      "An internal **CRM** for a real-estate team — leads, site visits, bookings and team tracking — secured with **role-based access and JWT authentication**.",
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL", "Prisma"],
    href: "https://sai-space-crm.vercel.app/",
    image: "/work/sai-space-crm.jpg",
    featured: true,
    theme: { icon: "kanban", accent: "#1f4e8c" },
    caseStudy: {
      role: "Full stack — API, access control and deployment",
      problem:
        "A real-estate team needs one place to track **leads, site visits, bookings and who on the team is doing what**. Because it holds client data, it can't be an open dashboard — every screen and every API route has to know who's asking.\n\nAnd once it's live, ==production breaks in ways local never does==.",
      solution:
        "Access is **role-based**, with **JWT authentication** securing the internal API and the dashboard. Accounts are created by an admin — there's no public sign-up.\n\nEvery release is tested first: the app runs in a **Docker test environment** before each deployment to **Railway**, which keeps setups consistent and reproducible.\n\nWhen production did break, each failure was diagnosed and fixed: **database connection errors**, **CORS failures**, and a **breaking software update** — resolved by ==rolling back to a stable version (Prisma v6.19.3)==.",
      stack: [
        { name: "Node.js + Express", why: "The API layer, with JWT-protected routes." },
        { name: "TypeScript", why: "The language for the backend." },
        { name: "PostgreSQL (Supabase)", why: "The database, hosted on Supabase." },
        { name: "Prisma", why: "Database access — pinned back to v6.19.3 after a breaking update." },
        { name: "React + Vite", why: "The installable web app that sits behind the login." },
        { name: "Docker + Railway", why: "Docker for the pre-deploy test environment; Railway for deployment." },
      ],
      summary:
        "An internal **CRM** for a real-estate team: role-based access and JWT auth, a Docker test environment before every Railway deploy, and the production fixes — connection errors, CORS, a breaking Prisma update — that came with running it live.",
      conclusion:
        "The most instructive failure was the breaking update: the fix was ==rolling back to a known-good version== (Prisma v6.19.3), not patching forward on a live system.\n\nRunning the app in a **Docker test environment** before each deployment keeps setups consistent and reproducible — so what's tested is what ships.",
      images: [
        {
          src: "/work/sai-space-crm.jpg",
          caption: "Sign-in screen — accounts are created by an admin",
        },
      ],
    },
  },
  {
    slug: "sai-space-realty",
    title: "Sai Space Realty",
    client: "Real estate · Pune",
    year: "Aug 2026",
    summary:
      "A **real-estate advisory website** for buying, leasing and investing in property across India — with a **custom admin panel** so non-technical staff can update listings, blog posts and pages themselves.",
    tags: ["Next.js", "Tailwind CSS", "PostgreSQL (Supabase)"],
    href: "https://saispacerealty.com",
    image: "/work/sai-space-realty.jpg",
    featured: true,
    theme: { icon: "home", accent: "#c4553f" },
    caseStudy: {
      role: "Full stack — public site, admin panel and data layer",
      problem:
        "A real-estate site is only useful while its **listings are current** — and they change constantly. If every new property, blog post or page edit needs a developer and a code deployment, ==the website quietly falls behind the business==.",
      solution:
        "A **custom admin panel** lets non-technical users update listings, blog posts and pages on their own — no developer, no deployment. The admin area is secured with **session-based login and route protection**.\n\nContent originally lived in **JSON files**. It moved to a **PostgreSQL database (Supabase)** with ==no changes to application code==, so the migration was invisible to the site.",
      stack: [
        { name: "Next.js", why: "The public site, and the routes behind the admin login." },
        { name: "Tailwind CSS", why: "Styling for the public site." },
        { name: "PostgreSQL (Supabase)", why: "Where listings, posts and pages live now, after moving off JSON files. Uploaded images sit in Supabase storage." },
        { name: "Session-based login", why: "Protects the admin area, with route protection." },
      ],
      summary:
        "A real-estate website its owners can run themselves: a **custom admin panel** for listings, blog posts and pages, behind session-based login — backed by PostgreSQL after a migration off JSON files that needed no application code changes.",
      conclusion:
        "The migration is the part worth remembering: moving storage from JSON files to PostgreSQL ==without touching application code== is what you get when the data layer is kept separate from the rest of the app.\n\nThe bigger win is for the client — content updates no longer wait on a developer.",
      images: [
        {
          src: "/work/sai-space-realty.jpg",
          caption: "Homepage — search by city, locality or project",
        },
      ],
    },
  },
  {
    slug: "secure-ai-assistant",
    title: "Secure AI Assistant Architecture",
    client: "AI backend",
    year: "Nov 2025 — Dec 2025",
    summary:
      "An AI assistant backend that **keeps answering when a provider fails** — error handling and automatic failover between the OpenAI and Gemini APIs, covered by Pytest and Unittest suites.",
    tags: ["Python", "OpenAI API", "Gemini API", "Pytest"],
    theme: { icon: "focus", accent: "#7c6fd6" },
  },
  {
    slug: "neurofence",
    title: "Neurofence",
    client: "Personal project",
    year: "2026",
    summary:
      "An **offline, air-gapped scanner** that audits downloaded open-source LLMs for weight poisoning and hidden backdoors before you deploy them.",
    tags: ["Python", "PyTorch", "PyQt6", "Transformers"],
    href: "https://nerofence-2ooz.vercel.app/",
    repo: "https://github.com/moreyash007/nerofence",
    image: "/work/neurofence.jpg",
    theme: { icon: "focus", accent: "#3f9e7a" },
    caseStudy: {
      role: "Scanner pipeline, desktop app and report viewer",
      problem:
        "Open-source LLM weights are downloaded and trusted on faith. A model can carry **weight poisoning or a hidden backdoor** that behaves normally until a specific trigger appears — and ==there's no obvious way to see that by just running it==.\n\nChecking shouldn't mean uploading the weights to someone else's service, either.",
      solution:
        "NeuroFence loads the model **entirely offline** into an isolated PyTorch sandbox and feeds it synthetic adversarial prompts — baseline, random, structural and trigger-based. Forward hooks watch the transformer's MLP activations.\n\nThe tell is the **dormant neuron**: one that stays quiet on normal input but spikes under a specific trigger. NeuroFence flags those with Z-scores, with guards against false positives, and rolls the result into a safety score and a verdict such as ==CRITICAL or CLEAN==.\n\nScans export to JSON. The report viewer — a static page that parses everything in the browser — turns a report into a **deployment verdict out of 100**, a breakdown of what cost points (peak severity, dormancy, amplification, layer spread, neuron density) and an **activation heatmap** across layers and neuron channels. ==Nothing is uploaded==.",
      stack: [
        { name: "Python + PyTorch", why: "Forward hooks on the transformer's MLP layers are how activations get observed during a scan." },
        { name: "Hugging Face Transformers", why: "Loads local models in offline mode, safetensors only, with remote code disabled — the scanner itself can't be tricked into running a model's code." },
        { name: "PyQt6", why: "The desktop GUI. Scans run on a background QThread so the interface stays responsive during a long run." },
        { name: "Static web viewer", why: "Parses a report.json entirely in the browser, with no server, API or storage — a report's layer names and trigger prompts never leave the machine that opened it." },
      ],
      summary:
        "An **offline, air-gapped** LLM scanner: adversarial prompts into an isolated sandbox, dormant-neuron detection on MLP activations, a safety verdict, and a browser-only report viewer — with no network calls at any point in the scan.",
      conclusion:
        "Every design choice leans the same way: **nothing leaves the machine**. No cloud API, no network calls, safetensors-only loading and remote code disabled.\n\nIt also ships a mock-poisoning script that builds a model with a known backdoor, and the viewer has built-in backdoored and clean sample reports — so the whole pipeline can be ==verified end to end== against a case where the answer is already known.",
      images: [
        {
          src: "/work/neurofence-report.jpg",
          caption: "Report viewer — verdict, score breakdown and activation heatmap (sample report)",
        },
      ],
    },
  },
];

/* ── Tech stack wall ───────────────────────────────────────── */

export type Tech = {
  name: string;
  /** A devicon class — browse them at https://devicon.dev */
  icon: string;
  /** Brand colour revealed on hover. Tuned to stay legible on the dark panel. */
  color: string;
};

export const techStack: { group: string; items: Tech[] }[] = [
  {
    group: "Frontend",
    items: [
      { name: "HTML5", icon: "devicon-html5-plain", color: "#e54d26" },
      { name: "CSS3", icon: "devicon-css3-plain", color: "#3d8fc6" },
      { name: "JavaScript", icon: "devicon-javascript-plain", color: "#f0db4f" },
      { name: "TypeScript", icon: "devicon-typescript-plain", color: "#3178c6" },
      { name: "React", icon: "devicon-react-original", color: "#61dafb" },
      { name: "Next.js", icon: "devicon-nextjs-plain", color: "#ffffff" },
      { name: "Tailwind CSS", icon: "devicon-tailwindcss-original", color: "#38bdf8" },
      { name: "Vite", icon: "devicon-vitejs-plain", color: "#ffdd35" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Node.js", icon: "devicon-nodejs-plain", color: "#5fa04e" },
      { name: "Express", icon: "devicon-express-original", color: "#ffffff" },
      { name: "Python", icon: "devicon-python-plain", color: "#ffd845" },
      { name: "Django", icon: "devicon-django-plain", color: "#44b78b" },
      { name: "Pytest", icon: "devicon-pytest-plain", color: "#009fe3" },
    ],
  },
  {
    group: "Data",
    items: [
      { name: "PostgreSQL", icon: "devicon-postgresql-plain", color: "#6c9fd1" },
      { name: "Supabase", icon: "devicon-supabase-plain", color: "#3ecf8e" },
      { name: "Prisma", icon: "devicon-prisma-original", color: "#8ea6c8" },
    ],
  },
  {
    group: "Tooling & Cloud",
    items: [
      { name: "Git", icon: "devicon-git-plain", color: "#f34f29" },
      { name: "GitHub", icon: "devicon-github-original", color: "#ffffff" },
      { name: "Docker", icon: "devicon-docker-plain", color: "#019bc6" },
      { name: "VS Code", icon: "devicon-vscode-plain", color: "#3c99d4" },
      { name: "Jira", icon: "devicon-jira-plain", color: "#2684ff" },
      { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark", color: "#ff9900" },
      { name: "Azure", icon: "devicon-azure-plain", color: "#0089d6" },
      { name: "Google Cloud", icon: "devicon-googlecloud-plain", color: "#4285f4" },
      { name: "Vercel", icon: "devicon-vercel-original", color: "#ffffff" },
      { name: "Railway", icon: "devicon-railway-original", color: "#ffffff" },
    ],
  },
];

/* ── Background ────────────────────────────────────────────── */

export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  description?: string;
  /** Bullet points shown under the role. */
  highlights?: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Security Admin Associate L1",
    org: "Infotact Solutions, Bangalore",
    period: "Jun 2026 — Aug 2026",
    highlights: [
      "Handled 10–20 security alerts and incidents per day as the first point of contact, triaging each one, logging and tracking it in Jira, and escalating critical incidents to internal IT teams to keep response times low.",
      "Monitored the endpoint virus detection system to scan, identify and quarantine malicious files, resolving threats at the endpoint level before they could spread across the network.",
      "Maintained and updated virus definitions and detection rules, keeping user systems protected and minimizing downtime and disruption for end users.",
      "Documented investigation findings and resolution steps for each incident, giving the team a reference to resolve similar cases faster.",
    ],
  },
  {
    role: "IT and Backend Developer Intern",
    org: "Heuristic Technopark, Nashik",
    period: "Jan 2023 — Apr 2023",
    highlights: [
      "Debugged and resolved application and API issues across 5+ concurrent projects, reducing API latency by 20%.",
      "Automated debugging routines and data-processing workflows with reusable Python scripts, cutting manual effort and shortening the time to fix issues.",
      "Set up and standardised working environments with Git, GitHub, Docker and CI/CD pipelines, keeping configurations consistent and reliable for the whole team.",
      "Wrote and maintained technical documentation for REST API endpoints so other team members could integrate and troubleshoot services on their own.",
      "Worked in an Agile team (daily stand-ups, sprint planning), coordinating with teammates to clear blockers and deliver on schedule.",
    ],
  },
];

export type EducationEntry = {
  degree: string;
  school: string;
  period: string;
  detail?: string;
};

/** From the resume. */
export const education: EducationEntry[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "KCE Society's Moolji Jaitha College, Jalgaon",
    period: "2020 — 2024",
    detail: "CGPA 8.40",
  },
  {
    degree: "Class XII (HSC)",
    school: "J.E. School and Jr. College, Muktainagar",
    period: "2019 — 2020",
    detail: "51.54%",
  },
  {
    degree: "Class X (SSC)",
    school: "J.E. School, Muktainagar",
    period: "2017 — 2018",
    detail: "50.60%",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  /** e.g. "Mar 2025" */
  date: string;
  /** Optional link to the credential. */
  href?: string;
  /** Optional credential ID. */
  credentialId?: string;
};

export const certifications: Certification[] = [
  {
    name: "Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco Networking Academy",
    date: "2025",
  },
  {
    name: "Certified Ethical Hacker v13 (Certificate of Attendance)",
    issuer: "Hacker School, Cartel Software Pvt. Ltd. (EC-Council)",
    date: "2025",
    credentialId: "743544",
  },
  {
    name: "Cyber Job Simulation",
    issuer: "Deloitte (Forage)",
    date: "2025",
    href: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_S5ztc9auXn8crnnLv_1740171237739_completion_certificate.pdf",
    credentialId: "WByXrdxBKPJwCJ9bi",
  },
  {
    name: "Cybersecurity Analyst Simulation",
    issuer: "TATA (Forage)",
    date: "2024",
    href: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_S5ztc9auXn8crnnLv_1735122467964_completion_certificate.pdf",
    credentialId: "pHqcGBkFhTQRh7pDc",
  },
  {
    name: "Machine Learning I",
    issuer: "Columbia+",
    date: "2025",
    href: "https://badges.plus.columbia.edu/d12c69f8-e206-470e-97c8-91cecf0e1bef",
    credentialId: "159358790",
  },
  {
    name: "AI For All",
    issuer: "United Latino Students Association",
    date: "2025",
  },
];

/* ── Core skills (service desk focus) ───────────────────────── */

export type SkillGroup = { group: string; items: string[] };

/** Straight from the resume's Core Skills and Languages sections. */
export const coreSkills: SkillGroup[] = [
  {
    group: "IT support",
    items: [
      "Service desk support",
      "Technical support",
      "End-user support",
      "Incident management",
      "Ticket logging and tracking (Jira)",
      "Troubleshooting",
      "Root cause analysis",
      "Escalation management",
      "SLA adherence",
      "Knowledge base articles",
    ],
  },
  {
    group: "Systems & software",
    items: [
      "Windows 10/11 installation and troubleshooting",
      "Drivers and updates",
      "Microsoft Office",
      "Outlook",
      "Microsoft 365",
    ],
  },
  {
    group: "Users & access",
    items: [
      "Active Directory",
      "Microsoft 365 administration",
      "User account creation",
      "Password resets",
      "Role-based access control (RBAC)",
    ],
  },
  {
    group: "Hardware",
    items: ["PC assembly", "RAM and SSD replacement", "Laptop and printer troubleshooting"],
  },
  {
    group: "Networking",
    items: ["IP addressing", "DNS", "DHCP", "Wi-Fi and LAN troubleshooting"],
  },
  {
    group: "Security",
    items: [
      "Endpoint security",
      "Antivirus and malware removal",
      "Security alert monitoring",
      "Threat triage",
    ],
  },
  {
    group: "ITIL (foundational)",
    items: ["Incident management", "Problem management", "Change management"],
  },
  {
    group: "Working style",
    items: [
      "Written and verbal communication",
      "Customer service",
      "Teamwork",
      "Problem solving",
      "Time management",
    ],
  },
  {
    group: "Languages",
    items: ["English (professional)", "Hindi (fluent)", "Marathi (fluent)"],
  },
];
