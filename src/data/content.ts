// Single source of truth for the site copy. Kept in step with the 2026 resume.

export const site = {
  name: "Sagar Shah",
  role: "Android Build and Release Engineer",
  company: "Logitech",
  niche: ["AOSP", "DevOps (CI/CD)", "AI"],
  headline: ["I build the systems", "that ship Android."],
  intro:
    "AOSP build systems, CI/CD infrastructure and AI tooling, owned end to end: from code drop to customer release.",
  email: "sagarshah2326@gmail.com",
  linkedin: "https://www.linkedin.com/in/sagarshah1729",
  github: "https://github.com/sagarshah1729",
  instagram: "https://www.instagram.com/sagar_1729",
  telegram: "https://t.me/sagarshah1729",
  resumeUrl: "/Sagar_Shah_Resume_2026.pdf",
  location: "Surat, India",
};

export const nav = [
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Speaking", href: "#speaking" },
  { label: "Contact", href: "#contact" },
];

export const employers = [
  { name: "Logitech", logo: "/media/logo-logitech.png" },
  { name: "Qualcomm", logo: "/media/logo-qualcomm.jpg" },
  { name: "BORQS Technologies", logo: "/media/logo-borqs.jpg" },
  { name: "Esper", logo: "/media/logo-esper.jpg" },
];

export const pillars = [
  {
    num: "01",
    title: "AOSP",
    lead: "Android platform builds, from source to shipped image.",
    body: "Complex AOSP codebases, branch merges, code drop integration, chipset releases and OTA delivery.",
    tools: ["AOSP Build System", "Repo", "Soong", "Make", "Gradle", "Qualcomm chipsets", "QFIL"],
  },
  {
    num: "02",
    title: "DevOps (CI/CD)",
    lead: "Pipelines and infrastructure that teams can rely on daily.",
    body: "Jenkins pipelines, containerised tooling and build infrastructure, tuned for speed and reliability.",
    tools: ["Jenkins", "Docker", "GitHub Actions", "AWS Fargate", "AWS RDS", "AWS Secrets Manager", "Gerrit"],
  },
  {
    num: "03",
    title: "AI",
    lead: "AI built into the release workflow, not bolted on.",
    body: "LLM features in production dashboards, plus AI agents and a custom Claude Code harness in daily engineering work.",
    tools: ["LLM integration", "Claude Code", "AI agent harnesses", "Workflow automation", "Prompt engineering"],
  },
];

export const fullstack = {
  title: "Zero-to-one product builds",
  body: "Alongside platform work I take ideas from a blank repo to a launched product: internal dashboards with Okta SSO at work, and full-stack side projects outside it.",
  tools: ["React", "Next.js", "Node.js", "TypeScript", "Python", "Supabase", "Appwrite", "Okta SSO", "REST APIs"],
};

export const marquee = [
  "AOSP",
  "Jenkins",
  "Docker",
  "AWS Fargate",
  "Release Management",
  "LLMs",
  "Claude Code",
  "Gerrit",
  "Next.js",
  "Python",
  "Build Optimisation",
  "Okta",
];

export const impact = [
  { value: 5, suffix: "", unit: "years", label: "of professional experience in build and release engineering" },
  { value: 40, suffix: "%", unit: "", label: "faster builds through infrastructure improvements at BORQS" },
  { value: 75, suffix: "%", unit: "", label: "lower build failure rate with automated validation checks" },
  { value: 10, suffix: "+", unit: "", label: "talks at universities, schools and conferences" },
];

export type Job = {
  company: string;
  location: string;
  logos: { src: string; alt: string }[];
  roles: { title: string; dates: string }[];
  note?: string;
  bullets: string[];
  tools: string[];
};

export const jobs: Job[] = [
  {
    company: "Logitech",
    location: "Remote, India",
    logos: [{ src: "/media/logo-logitech.png", alt: "Logitech logo" }],
    roles: [{ title: "Android Build and Release Engineer", dates: "September 2025 - Present" }],
    bullets: [
      "Lead Android build integration and full release cycle management for complex AOSP codebases, from code drop to customer release.",
      "Built production-grade internal dashboards with Okta integration and AI features, running on AWS Fargate, AWS RDS and AWS Secrets Manager.",
      "Design and maintain Jenkins pipelines and CI/CD frameworks, using Docker and scripting to automate build, validation and release workflows.",
      "Optimise AOSP build systems and infrastructure for efficiency with custom tools and scripts.",
      "Apply AI LLMs and Logitech's custom internal Claude Code harness across build, pipeline and tooling work.",
    ],
    tools: ["AOSP", "Jenkins", "Docker", "AWS Fargate", "AWS RDS", "Okta", "LLMs", "Claude Code"],
  },
  {
    company: "BORQS Technologies",
    location: "Bengaluru, India",
    logos: [
      { src: "/media/logo-borqs.jpg", alt: "BORQS Technologies logo" },
      { src: "/media/logo-qualcomm.jpg", alt: "Qualcomm logo" },
    ],
    roles: [
      { title: "Senior Engineer (Grade E5)", dates: "May 2024 - September 2025" },
      { title: "Engineer (Grade E4)", dates: "February 2023 - May 2024" },
    ],
    note: "Build and Release Engineer (Consultant) at Qualcomm",
    bullets: [
      "Led build and release engineering for Qualcomm Mobile SPs on the QCM2290, QCM4490, QCM6690 and Netrani chipsets.",
      "Owned the entire Jenkins pipeline and build infrastructure at BORQS; promoted to Senior Engineer in 2024.",
      "Optimised build times by 40% through infrastructure improvements.",
      "Reduced the build failure rate by 75% with automated validation checks.",
      "Delivered customer releases through the Qualcomm Aggregator Tool and pushed AU tags to CodeLinaro for public releases.",
    ],
    tools: ["Qualcomm chipsets", "HLOS / non-HLOS", "QFIL", "Jenkins", "CodeLinaro", "Release Management"],
  },
  {
    company: "Esper",
    location: "Bengaluru, India",
    logos: [{ src: "/media/logo-esper.jpg", alt: "Esper logo" }],
    roles: [
      { title: "Software Development Engineer 1", dates: "July 2022 - January 2023" },
      { title: "Android Framework Developer (Intern)", dates: "January 2022 - July 2022" },
    ],
    bullets: [
      "Designed and implemented CI/CD Jenkins pipelines and multi-configuration jobs for AOSP and custom Android projects.",
      "Built and managed multiple Git repositories with Repo, and integrated security patches and software updates.",
      "Developed automation tools, took part in code reviews and troubleshot live systems to protect uptime.",
    ],
    tools: ["AOSP", "Jenkins", "Repo", "Git", "Automation"],
  },
];

export const cosmic = {
  name: "Cosmic-OS",
  kind: "Custom AOSP ROM",
  dates: "2016 - 2022",
  logo: "/media/logo-cosmic-os.png",
  url: "https://cosmic-os.github.io",
  github: "https://github.com/Cosmic-OS",
  body: "An open-source custom Android ROM I founded at 16 and led for over five years alongside school and university. It is where build systems, release engineering and CI/CD first became my thing.",
  stats: [
    { value: "5,000+", label: "users" },
    { value: "250+", label: "repositories" },
    { value: "20", label: "active contributors" },
  ],
  note: "Received the ERPNext Foundation Fellowship for this project.",
  releases: ["4.0 Corona / Android 9", "5.0 Quasar / Android 10"],
  // Centre phone: a clip of Galaxy, the ROM's own customisation settings.
  clip: {
    src: "/media/cosmic-galaxy.mp4",
    poster: "/media/cosmic-galaxy-poster.webp",
    label: "Screen recording of Galaxy, the Cosmic-OS customisation settings",
    caption: "Galaxy, the built-in customisation hub",
  },
  phones: {
    left: { src: "/media/cosmic-lockscreen.webp", alt: "Cosmic-OS lock screen with a text clock and space wallpaper" },
    right: { src: "/media/cosmic-quasar.webp", alt: "Android version screen showing Cosmic-OS 5.0 Quasar on Android 10" },
  },
  gallery: [
    { src: "/media/cosmic-mockup.webp", alt: "Two phones running Cosmic-OS home and lock screens", caption: "Home and lock screen", ratio: 1280 / 1120, fit: "cover" },
    { src: "/media/cosmic-corona.webp", alt: "About phone screen showing Cosmic-OS 4.0 Corona official build", caption: "4.0 Corona", ratio: 759 / 1280, fit: "cover" },
    { src: "/media/cosmic-about-light.webp", alt: "Android version screen with the Cosmic-OS logo on Android 10", caption: "Android 10", ratio: 720 / 1280, fit: "cover" },
  ],
  video: {
    id: "3vKutzNnNhk",
    title: "Cosmic-OS review by Game of Roms",
    poster: "/media/cosmic-review.webp",
  },
};

export const projects = [
  {
    name: "ProChamps",
    kind: "AI career coach",
    url: "https://prochamps.tech",
    domain: "prochamps.tech",
    image: "/media/shot-prochamps.webp",
    body: "Career insights, assessments, a resume builder and a learning centre for graduates. Product design, AI integration, frontend, backend and deployment.",
    tools: ["AI integration", "Full stack"],
  },
  {
    name: "DharmaTex",
    kind: "B2B app on Google Play",
    url: "https://play.google.com/store/apps/details?id=com.dharmatex.b2b&hl=en_IN",
    domain: "play.google.com",
    image: "",
    // Shown as a Play Store preview instead of a website screenshot.
    store: {
      icon: "/media/dharmatex-icon.webp",
      meta: "Google Play / 500+ downloads",
      screens: ["/media/dharmatex-app-1.webp", "/media/dharmatex-app-3.webp", "/media/dharmatex-app-4.webp"],
    },
    body: "A B2B app for iOS and Android plus a full admin panel for a Surat saree manufacturer serving 20,000+ retailers.",
    tools: ["iOS and Android", "Admin panel"],
  },
  {
    name: "Vet Pro Navigator",
    kind: "Career transition platform",
    url: "https://vetpronavigator.com",
    domain: "vetpronavigator.com",
    image: "/media/shot-vetpro.webp",
    body: "A full-stack platform helping military veterans move into civilian careers, from architecture to launch.",
    tools: ["Full stack", "Platform"],
  },
  {
    name: "Vitim Cloud",
    kind: "Consulting website",
    url: "https://vitimcloud.com",
    domain: "vitimcloud.com",
    image: "/media/shot-vitimcloud.webp",
    body: "The complete web platform for a Salesforce consulting partner: architecture, design, infrastructure and delivery.",
    tools: ["Web platform", "Infrastructure"],
  },
];

export const speaking = {
  headline: "On stage",
  body: "I have given 10+ talks at universities, schools and conferences, and I am always open to new invitations.",
  topics: ["AI fundamentals", "CI/CD pipelines", "Android and AOSP", "Build and release engineering"],
  // Order matters: Speaking.tsx lays these out as rows of 2, 3 and 3.
  photos: [
    { src: "/media/talk-ai.webp", alt: "Sagar Shah giving a talk on AI at a podium", caption: "Talk on AI fundamentals", pos: "50% 40%" },
    { src: "/media/talk-aws-2.webp", alt: "Sagar Shah on a panel in front of an audience", caption: "Panel session, April 2026", pos: "50% 30%" },
    { src: "/media/talk-aws-1.webp", alt: "Sagar Shah speaking on a panel with a microphone", caption: "AWS Student Community Day, MNNIT Allahabad", pos: "50% 30%" },
    { src: "/media/talk-aws-award.webp", alt: "Sagar Shah receiving a speaker memento at AWS Student Community Day", caption: "Felicitation at AWS Student Community Day", pos: "40% 25%" },
    { src: "/media/me-mic.webp", alt: "Sagar Shah speaking on stage with a microphone", caption: "", pos: "50% 18%" },
    { src: "/media/talk-intro-ai-1.webp", alt: "Sagar Shah presenting an Introduction to Artificial Intelligence session", caption: "Introduction to Artificial Intelligence", pos: "40% 50%" },
    { src: "/media/talk-intro-ai-2.webp", alt: "Sagar Shah explaining decision trees on a screen", caption: "Explaining decision trees", pos: "55% 50%" },
    { src: "/media/talk-intro-ai-3.webp", alt: "Sagar Shah being thanked after an AI session", caption: "After the session", pos: "70% 50%" },
  ],
};

export const education = [
  {
    degree: "Executive MBA, Technology",
    school: "School of Management and Entrepreneurship, IIT Jodhpur",
    dates: "2026 - 2028",
    status: "In progress",
  },
  {
    degree: "B.Tech, Aerospace Engineering",
    school: "International Institute of Aerospace Engineering and Management, Jain University, Bengaluru",
    dates: "2018 - 2022",
    status: "Final year project: Thrust Vector Controlled Static Test Stand",
  },
];

export const community = [
  {
    title: "Global Shaper, Surat Hub",
    org: "Global Shapers Community, a World Economic Forum initiative",
    dates: "2024 - Present",
    logo: "/media/logo-sgs.jpg",
  },
  {
    title: "Co-Lead and Study Jams Facilitator",
    org: "Google Developer Student Club, Jain University",
    dates: "2020 - 2021",
    logo: "/media/logo-gdsc.png",
  },
];

export const recognition = [
  "ERPNext Foundation Fellowship",
  "Featured as Young CEO by Think Young Foundation",
];
