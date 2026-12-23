export const EMAIL = "metabolicprevention@gmail.com";
export const GITHUB = "https://github.com/muhammadarya-ums";
export const RESEARCHGATE = "https://www.researchgate.net/profile/Muhammad-Arya-Putra-Rhiswanto";

export const ROLES = ["Software engineer", "Full-stack developer", "Front-end developer", "Back-end developer", "AI engineer"];

export type Cat = "fs" | "fe" | "be" | "ai" | "mob" | "iot";
export const CATS: Record<Cat, string> = {
  fs: "Full-stack",
  fe: "Front-end",
  be: "Back-end",
  ai: "AI & ML",
  mob: "Mobile",
  iot: "IoT",
};

export type Project = {
  name: string;
  year: string;
  img: string;
  /** Height of the tall screenshot at 720 px wide; 0 when there is only a still. */
  tall: number;
  cats: Cat[];
  desc: string;
  points?: string[];
  stack: string[];
  live: string;
  code?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "HIMATIFA platform", year: "2026", img: "himatifa", tall: 1350, cats: ["fs", "fe", "be"],
    desc: "Website and admin system for the Informatics student association at UM Surabaya, in production since Dec 2026.",
    points: [
      "Dashboards for 6 roles with MFA, an article review workflow and a content calendar",
      "9 Postgres migrations, row-level security, health checks, structured logs",
      "124 end-to-end checks and CodeQL in GitHub Actions",
    ],
    stack: ["Next.js 16", "TypeScript", "Supabase", "Vercel", "GitHub Actions"],
    live: "https://himatifa.or.id", code: "https://github.com/HIMATIFA/himatifa",
  },
  {
    name: "SATU RUMAH", year: "2026", img: "satu", tall: 1350, cats: ["fs", "be", "ai", "mob"],
    desc: "Tuberculosis cough screening and treatment monitoring for household contacts. PKM-KC 2027 entry, passed the university selection.",
    points: [
      "Monorepo: Next.js web and PWA, Flutter app, FastAPI AI service, Supabase with per-role security",
      "Cough model on Google HeAR embeddings: AUC 0.81 on 317 participants",
      "Reported the 0.66 AUC on an unseen site, so it is framed as triage, not diagnosis",
    ],
    stack: ["Next.js", "Flutter", "FastAPI", "PyTorch", "scikit-learn", "Supabase"],
    live: "https://jagaserumah.vercel.app",
  },
  {
    name: "KalaPOS", year: "2026", img: "kala", tall: 683, cats: ["fs", "be", "fe"],
    desc: "Point-of-sale and operations system for a multi-branch coffee shop.",
    points: [
      "Online and offline cashier, real-time barista queue, recipe-based stock",
      "Shifts, end-of-day reports, refunds, member points, supplier purchasing",
    ],
    stack: ["Next.js 16", "React 19", "Prisma", "PostgreSQL", "Argon2id"],
    live: "https://kala-indol.vercel.app",
  },
  {
    name: "Elfifa", year: "2026", img: "elfifa", tall: 1350, cats: ["fs", "fe", "be"],
    desc: "Website and operations system for an Umrah travel agency and its pilgrim guidance group.",
    points: [
      "Package catalog with live seat counts, online registration, pilgrim status portal",
      "Role-based admin for payments, schedules and site content",
    ],
    stack: ["Next.js 16", "Drizzle", "libSQL / Turso", "Vitest"],
    live: "https://elfifa.vercel.app", code: "https://github.com/muhammadarya-ums/elfifa",
  },
  {
    name: "NusAR", year: "2026", img: "nusar", tall: 0, cats: ["fe", "mob"],
    desc: "WebAR disaster-preparedness module for students with intellectual disabilities.",
    points: [
      "Image-tracked AR scenes with automatic audio narration",
      "64 px touch targets and a teacher scoring dashboard; Android build",
    ],
    stack: ["Next.js", "MindAR.js", "Capacitor"],
    live: "https://nusar.vercel.app", code: "https://github.com/muhammadarya-ums/NusAR",
  },
  {
    name: "Lentera Abhesa", year: "2026", img: "lentera", tall: 1350, cats: ["fs", "fe", "ai"],
    desc: "Platform for preserving the language and culture of Bawean Island.",
    points: [
      "Indonesian to Bawean dictionary, culture articles and learning games",
      "AI assistant and an admin area for content",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "LLM API"],
    live: "https://lenteraabhesa.id", code: "https://github.com/muhammadarya-ums/lenteraabhesa",
  },
  {
    name: "KerjaKarsa", year: "2026", img: "kerjakarsa", tall: 919, cats: ["fe", "fs"],
    desc: "Platform for informal workers: voice-to-text profiles, live map tracking and escrow payments. Gemastik XIX entry.",
    stack: ["Next.js 16", "Leaflet", "Web Speech API"],
    live: "https://kerjakarsa-ebon.vercel.app", code: "https://github.com/muhammadarya-ums/kerjakarsa",
  },
  {
    name: "PostuRa", year: "2025", img: "postura", tall: 1350, cats: ["iot", "ai"],
    desc: "Wearable posture monitor: ESP32 with motion and pressure sensors, 5-class neural network in the browser.",
    stack: ["ESP32", "TensorFlow.js", "Next.js"],
    live: "https://postura-rust.vercel.app", code: "https://github.com/muhammadarya-ums/postura",
  },
  {
    name: "Aquaponik Desa", year: "2026", img: "aquaponik", tall: 907, cats: ["iot", "fe"],
    desc: "Telemetry site for a solar-powered village aquaponics system (PPK Ormawa 2026 program).",
    stack: ["ESP32", "Solar power", "Next.js"],
    live: "https://aquaponik-desa.vercel.app", code: "https://github.com/muhammadarya-ums/aquaponik-desa",
  },
  {
    name: "Diabetic-Sole", year: "2026", img: "diabetic", tall: 1038, cats: ["iot", "fe"],
    desc: "Clinical telemetry dashboard for foot pressure and temperature, to catch diabetic foot ulcers early.",
    stack: ["Next.js", "Recharts", "IoT"],
    live: "https://diabetic-sole.vercel.app", code: "https://github.com/muhammadarya-ums/diabetic-sole",
  },
];

export const ALSO_BUILT: [string, string][] = [
  ["METAPREV", "Metabolic syndrome risk screening for older adults; used with 29 residents of a Surabaya nursing home and presented at PIMNAS 2025."],
  ["Gold trading bot research", "Python and MetaTrader 5 bot with risk controls and a backtester. A pre-registered out-of-sample test showed no edge, so it stays on demo."],
  ["BlueROV2 in Blender", "Underwater robot with 8 thrusters, modeled part by part from scratch and animated underwater."],
  ["Pusaka3D", "3D rendering pipeline written in NumPy with a WebGL viewer, for a computer graphics course."],
];

export type Shot = { src: string; title: string; note: string };

export const HOUSE: Shot[] = [
  { src: "siang", title: "Front elevation, daytime", note: "Blender Cycles render built from the same geometry as the drawings." },
  { src: "senja", title: "Front elevation, dusk", note: "Same scene with evening light and the interior lamps on." },
  { src: "potongan", title: "Cutaway", note: "Both floors, the roof trusses and the 30° gable, cut open." },
  { src: "lantai-1", title: "Ground floor plan", note: "Room sizes and dimensions come straight from the drawing data." },
  { src: "listrik", title: "Lighting circuits", note: "15 lights, 19 sockets, 3 AC units and 7 breaker groups." },
  { src: "lembar", title: "11 A3 sheets", note: "Architecture A-01 to A-06 and electrical E-01 to E-05, plotted from one DWG." },
  { src: "tamu", title: "Living room", note: "Interior render, 2.70 × 5.55 m." },
];

export const EXPERIENCE: [string, string, string][] = [
  ["2025 to now", "Founder and developer, Cognitix Space", "Tech studio in Surabaya building web apps, AI features and IoT prototypes for clients and research teams."],
  ["2025 to now", "Web developer and board member, HIMATIFA", "Built and maintain the association's platform; onboarded the media team onto its publishing workflow."],
  ["Oct 2026 to now", "Campus AI Leader, Google Student Ambassador Indonesia", "Captain of an 8-person squad from East Java campuses."],
  ["2025 to 2026", "Technical lead, METAPREV community service", "Ran web-based screening and caregiver training at Panti Werdha Hargo Dedali, Surabaya."],
];

export const RECOGNITION: [string, string, string][] = [
  ["2025", "PIMNAS 2025, Makassar", "National presenter, METAPREV"],
  ["Jan 2026", "Journal article, co-author", "METAPREV: Holistic empowerment program for nursing homes integrated with a website to reduce metabolic syndrome in the elderly"],
  ["2026", "PKM-KC 2027, team lead", "SATU RUMAH, passed the university selection"],
  ["2026", "PKM-KC 2026, technical and ML lead", "Solar-powered low-carbon fish smoker"],
  ["2026", "Gemastik XIX and Veternity Beraksi", "KerjaKarsa; national web development competition"],
];

export const SKILLS: [string, string][] = [
  ["Languages", "TypeScript, JavaScript, Python, SQL, Dart, C++ for ESP32"],
  ["Front-end", "React 19, Next.js App Router, Tailwind CSS 4, accessible UI, PWAs, WebAR"],
  ["Back-end and data", "Node.js, Server Actions, REST APIs, FastAPI, Zod, Postgres with row-level security, Prisma, Drizzle, SQLite, Turso, Firebase"],
  ["AI and ML", "scikit-learn, TensorFlow and TF.js, PyTorch, PyMC, LLM APIs (Gemini, Claude), audio embeddings"],
  ["Delivery", "Git, GitHub Actions, CodeQL, Vercel, Docker, Vitest, end-to-end tests in CI, AI-assisted coding with Claude Code"],
  ["Hardware and design", "ESP32 and sensors, KiCad, AutoCAD, Blender, Figma, Flutter, Capacitor"],
];

export const TICKER: string[][] = [
  ["TypeScript", "Next.js", "React 19", "Node.js", "Python", "FastAPI", "PostgreSQL", "Supabase", "Prisma", "Drizzle", "Tailwind CSS"],
  ["GitHub Actions", "Vercel", "Docker", "Vitest", "scikit-learn", "PyTorch", "TensorFlow.js", "Flutter", "ESP32", "KiCad", "AutoCAD", "Blender"],
];

export type Board = {
  name: string;
  desc: string;
  facts: [string, string][];
  stack: string[];
  /** Images in public/img/pcb; `dark` marks renders on a dark background. */
  views: { label: string; src: string; dark?: boolean }[];
};

export const PCBS: Board[] = [
  {
    name: "PostuRa wearable node, KiCad",
    desc: "A circuit board for my PostuRa posture monitor: ESP32-C3 module, USB-C LiPo charging, 3.3 V regulator, connectors for an MPU-6050 IMU and two FSR insole sensors, and a vibration motor driver for posture alerts. The schematic and board are generated from a Python description and routed by an A* router I wrote, then checked with KiCad.",
    facts: [["42", "parts on a 36 × 48 mm two-layer board"], ["0", "ERC and DRC errors, schematic and PCB in sync"], ["500 mA", "USB-C LiPo charging with an MCP73831"], ["A*", "auto-router written in Python, GND pours on both layers"]],
    stack: ["KiCad 10", "Python", "ESP32-C3", "pcbnew API"],
    views: [
      { label: "3D top", src: "postura-top.jpg", dark: true },
      { label: "3D angle", src: "postura-3d.jpg", dark: true },
      { label: "Copper", src: "postura-copper.jpg", dark: true },
      { label: "Schematic", src: "postura-sch.jpg" },
    ],
  },
  {
    name: "Aquaponics controller, KiCad",
    desc: "A controller board designed around the solar aquaponics system behind my Aquaponik Desa telemetry site: ESP32-WROOM-32E, 12 V input with reverse-polarity protection, inputs for water temperature, pH, TDS and a float switch, and two 12 V MOSFET outputs for the pump and an aerator. An INA219 measures pump current, so a stalled or dry-running pump shows up in the data.",
    facts: [["54", "parts on a 72 × 56 mm two-layer board"], ["0", "ERC and DRC errors, schematic and PCB in sync"], ["12 V", "solar input, 5 V buck module and 3.3 V regulator"], ["1 mm", "pump traces, thin Kelvin traces to the 0.1 Ω shunt"]],
    stack: ["KiCad 10", "Python", "ESP32", "INA219"],
    views: [
      { label: "3D top", src: "aquaponik-top.jpg", dark: true },
      { label: "3D angle", src: "aquaponik-3d.jpg", dark: true },
      { label: "Copper", src: "aquaponik-copper.jpg", dark: true },
    ],
  },
];
