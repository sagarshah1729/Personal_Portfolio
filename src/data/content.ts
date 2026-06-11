export const site = {
  name: "Sagar Shah",
  tagline: "Aerospace engineer. Software architect. I build the systems that ship.",
  subline: "OS DEVELOPMENT // CI-CD INFRASTRUCTURE // FULLSTACK // AI",
  email: "sagarshah2326@gmail.com",
  linkedin: "https://www.linkedin.com/in/sagarshah1729",
  instagram: "https://www.instagram.com/sagar_1729",
  github: "https://github.com/sagarshah1729",
  telegram: "https://t.me/sagarshah1729",
  telegramHandle: "@sagarshah1729",
  resumeUrl: "", // paste the resume URL here — the header button uses it
  location: "Surat, India",
  coordinates: "21.17°N, 72.83°E",
  missionStart: "2016-07-01T00:00:00Z", // Cosmic-OS founding — mission clock epoch
};

export type Waypoint = {
  year: string;
  phase: string;
  title: string;
  body: string;
  location?: string;
  logos?: { src: string; alt: string }[];
  image?: { src: string; alt: string };
};

export const waypoints: Waypoint[] = [
  {
    year: "2016",
    phase: "IGNITION",
    title: "Cosmic-OS, founded at 16",
    body: "A space-themed custom Android operating system, built and shipped to a community of flashers and tinkerers while still in school. The project that set the trajectory: space and software, together from day one.",
    location: "Surat",
    logos: [{ src: "/media/logo-cosmic-os.png", alt: "Cosmic-OS logo" }],
  },
  {
    year: "2017",
    phase: "FIRST STAGE",
    title: "Space Technology & Aeronautical Rocketry",
    body: "Programmer on real flight hardware — sounding rockets, satellite systems, and complex nozzle systems. Writing code where a bug doesn't throw an exception; it ends a mission.",
    location: "Surat",
    logos: [{ src: "/media/logo-star.jpg", alt: "Space Technology & Aeronautical Rocketry logo" }],
    image: { src: "/media/art-sounding-rocket.webp", alt: "Sounding rocket on a launch rail at dusk" },
  },
  {
    year: "2018",
    phase: "GUIDANCE LOCKED",
    title: "BTech, Aerospace Engineering",
    body: "International Institute of Aerospace Engineering and Management (IIAEM), part of Jain University, Bangalore. Everyone said pick one — the rockets or the code. I never did.",
    location: "Bangalore",
    image: { src: "/media/iiaem.jpeg", alt: "IIAEM campus, Jain University, Bangalore" },
  },
  {
    year: "2020",
    phase: "CREW COMMS",
    title: "GDSC Jain University — Co-Lead",
    body: "Co-Lead of the GDSC (Google Developers Student Community) chapter at Jain University for a year, and Study Jams Facilitator. First taste of the stage — teaching, speaking, and growing other engineers.",
    location: "Bangalore",
    logos: [{ src: "/media/logo-gdsc.png", alt: "Google Developers Student Community logo" }],
  },
  {
    year: "2022",
    phase: "KÁRMÁN LINE",
    title: "Esper.io — Android Frameworks Intern → SDE-1",
    body: "Joined as an Android Frameworks Intern and moved into a full-time SDE-1 role. Designing CI/CD Jenkins pipelines and multi-configuration jobs powering AOSP and custom Android development at scale.",
    location: "Bangalore",
    logos: [{ src: "/media/logo-esper.jpg", alt: "Esper.io logo" }],
  },
  {
    year: "2023",
    phase: "ORBIT",
    title: "Borqs Technologies — Engineer → Senior Engineer",
    body: "Build & Release Consultant at Qualcomm: chipcode integrations, release management, HLOS + non-HLOS integrations and QFIL generation across Netrani, QCM2290 and QCM4490 chipsets. Owned the entire pipeline infrastructure at Borqs. Promoted to Senior Engineer in 2024.",
    location: "Bangalore",
    logos: [
      { src: "/media/logo-borqs.jpg", alt: "Borqs Technologies logo" },
      { src: "/media/logo-qualcomm.jpg", alt: "Qualcomm logo" },
    ],
  },
  {
    year: "2024",
    phase: "EVA",
    title: "Global Shaper — Surat Hub",
    body: "Member of the Global Shapers Community, a World Economic Forum initiative where young people build local solutions to global issues. Working with the Surat hub on projects for the city — community, climate and education — beyond the day job.",
    location: "Surat",
    logos: [{ src: "/media/logo-sgs.jpg", alt: "Surat Global Shapers logo" }],
  },
  {
    year: "2025",
    phase: "STATION KEEPING",
    title: "Logitech — Senior Android Build & Release Engineer",
    body: "Leading Android build integration and release management: complex AOSP codebases, robust CI/CD infrastructure, and the complete source lifecycle from code drop to customer release.",
    location: "Remote",
    logos: [{ src: "/media/logo-logitech.png", alt: "Logitech logo" }],
  },
];

export type Project = {
  slug: string;
  label: string;
  name: string;
  kind: string;
  description: string;
  image: string;
  flagship?: boolean;
  url?: string;
  logo?: string;
  about: string[];
  highlights?: string[];
  gallery?: { src: string; alt: string }[];
  links?: { label: string; href: string }[];
};

// Details and URLs per project will keep growing — this list is meant to be added to.
export const projects: Project[] = [
  {
    slug: "cosmic-os",
    label: "FLAGSHIP PROJECT",
    name: "Cosmic-OS",
    kind: "Custom Android Operating System",
    description:
      "A space-themed custom Android OS founded at age 16 and maintained for 5+ years — full AOSP source management, device trees, OTA delivery, and a global user community.",
    image: "/media/proj-cosmic-os.webp",
    flagship: true,
    logo: "/media/logo-cosmic-os.png",
    about: [
      "A space-themed custom Android operating system I founded at 16 and led for over five years. Built on pure CAF/AOSP sources with the goal of light-speed performance, deep customisation, strong stability and good battery life.",
      "I ran the whole project: full AOSP source management, device trees, release engineering, OTA delivery and a team of developers and designers around the world.",
    ],
    highlights: [
      "250+ repositories under the Cosmic-OS GitHub organisation",
      "Dedicated device org (Cosmic-Devices) for official device support",
      "Custom OTA app (CosmicOTA) for over-the-air updates",
      "Shipped to a global community via XDA Forums and SourceForge",
      "Led an international team of developers and a designer",
    ],
    gallery: [{ src: "/media/proj-cosmic-os.webp", alt: "Cosmic-OS artwork" }],
    links: [
      { label: "Website", href: "https://cosmic-os.github.io" },
      { label: "GitHub", href: "https://github.com/Cosmic-OS" },
      { label: "SourceForge", href: "https://sourceforge.net/projects/cosmic-os/" },
    ],
  },
  {
    slug: "vitimcloud",
    label: "CONSULTING PLATFORM",
    name: "vitimcloud.com",
    kind: "Salesforce Consulting Partner",
    description: "Web platform for Vitim Cloud Technologies, a Salesforce consulting partner — built end to end.",
    image: "/media/proj-vitimcloud.webp",
    url: "https://vitimcloud.com",
    logo: "/media/logo-vitimcloud.svg",
    about: [
      "Vitim Cloud Technologies is a Salesforce consulting partner offering implementation and advisory services for businesses on the Salesforce platform.",
      "I built their complete web presence end to end — architecture, design, infrastructure and delivery.",
    ],
    gallery: [{ src: "/media/og-vitimcloud.png", alt: "vitimcloud.com website preview" }],
    links: [{ label: "Visit site", href: "https://vitimcloud.com" }],
  },
  {
    slug: "dharmatex",
    label: "BUSINESS APP",
    name: "dharmatex.in",
    kind: "B2B App + Admin Panel",
    description: "Business app for a saree manufacturer in Surat — full admin panel plus the main B2B app, ready to publish on the App Store and Play Store.",
    image: "/media/proj-dharmatex.webp",
    url: "https://dharmatex.in",
    logo: "/media/logo-dharmatex.png",
    about: [
      "DharmaTex is a saree manufacturer and wholesaler based in Surat, India's textile hub — in-house manufacturing with strict quality control, serving a network of over 20,000 retailers across India.",
      "I built their complete business system: a full admin panel and the main B2B app, publishable on both the iOS App Store and Google Play Store.",
    ],
    highlights: [
      "Main B2B app, publishable on iOS and Play Store",
      "Full admin panel for managing the business",
      "Serves 20,000+ saree retailers across India",
      "Collections: Silk, Bandhani, Paithani, Cotton and Printed",
    ],
    gallery: [{ src: "/media/proj-dharmatex.webp", alt: "DharmaTex sarees" }],
    links: [{ label: "Visit site", href: "https://dharmatex.in" }],
  },
  {
    slug: "prochamps",
    label: "TECH PLATFORM",
    name: "ProChamps.tech",
    kind: "AI Career Coach",
    description: "AI career coach for India's top graduates — complete product engineering from concept to launch.",
    image: "/media/proj-prochamps.webp",
    url: "https://prochamps.tech",
    logo: "/media/logo-prochamps.png",
    about: [
      "ProChamps is an AI-powered career coach built for India's top graduates — career insights, assessments, a resume builder and a learning center in one platform.",
      "Complete product engineering from concept to launch: product design, AI integration, frontend, backend and deployment.",
    ],
    highlights: [
      "AI-powered career insights and assessments",
      "Resume builder and learning center",
      "Built for India's top graduates",
    ],
    gallery: [{ src: "/media/og-prochamps.jpg", alt: "ProChamps platform preview" }],
    links: [{ label: "Visit site", href: "https://prochamps.tech" }],
  },
  {
    slug: "vetpro",
    label: "CAREER PLATFORM",
    name: "vetpronavigator.com",
    kind: "Veteran Career Navigator",
    description: "Career transition platform helping veterans move from military service into civilian careers — fullstack build.",
    image: "/media/proj-vetpro.webp",
    url: "https://vetpronavigator.com",
    logo: "/media/logo-vetpro.svg",
    about: [
      "Vet Pro Navigator helps veterans navigate the transition from military service into civilian careers — guidance, pathways and professional development in one place.",
      "A fullstack build: product architecture, frontend, backend and launch.",
    ],
    gallery: [{ src: "/media/og-vetpro.png", alt: "Vet Pro Navigator website preview" }],
    links: [{ label: "Visit site", href: "https://vetpronavigator.com" }],
  },
  {
    slug: "flight-software",
    label: "SPACE MISSIONS",
    name: "Mission Software",
    kind: "Sounding Rockets · Satellites · Nozzle Systems",
    description: "Mission programming for sounding rockets, satellite systems and complex nozzle systems at STAR.",
    image: "/media/art-nozzle.webp",
    logo: "/media/logo-star.jpg",
    about: [
      "Mission programming at Space Technology and Aeronautical Rocketry (STAR): software for sounding rockets, satellite systems and complex nozzle systems.",
      "Code written for real flight hardware — where a bug doesn't throw an exception; it ends a mission.",
    ],
    gallery: [
      { src: "/media/art-sounding-rocket.webp", alt: "Sounding rocket on a launch rail" },
      { src: "/media/art-satellite.webp", alt: "Satellite in orbit" },
      { src: "/media/art-nozzle.webp", alt: "Rocket nozzle system" },
    ],
  },
];

export const capabilities = [
  {
    num: "01",
    title: "Fullstack Product Engineering",
    body: "Complete websites and applications for businesses — architecture, design systems, frontend, backend, and launch. From a blank repo to a product your customers use.",
  },
  {
    num: "02",
    title: "CI/CD & Release Infrastructure",
    body: "The pipelines that let teams ship daily. Jenkins, Gerrit, and AOSP-scale build systems — designed, automated, and kept running when it matters.",
  },
  {
    num: "03",
    title: "OS & Embedded Development",
    body: "Custom Android and AOSP work from framework to release: device bring-up support, source lifecycle management, and OS-level customization.",
  },
  {
    num: "04",
    title: "AI Development",
    body: "AI features and automation integrated into real business workflows — practical, shipped, and maintained, not just demos.",
  },
];

export const pipeline = ["DISCOVER", "ARCHITECT", "BUILD", "SHIP", "OPERATE"];

export const speaking = {
  headline: "Experienced public speaker.",
  body: "I've spoken at universities, schools and conferences — and I'm always open to new speaking opportunities.",
  topics: ["AI Fundamentals", "Pipelines", "CI/CD", "Android / AOSP", "Motivational Seminars"],
};

export const stats = [
  { label: "PROFESSIONAL EXPERIENCE", value: 4, suffix: " YEARS" }, // since Jul 2022
  { label: "TOTAL EXPERIENCE", value: 10, suffix: "+ YEARS" }, // open source + professional, since 2016
  { label: "TALKS GIVEN", value: 10, suffix: "+" },
];
