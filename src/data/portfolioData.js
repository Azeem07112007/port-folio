export const RESUME_URL =
  'https://drive.google.com/file/d/1fe4IIajT4icfb2KzT-ZRWr4h3LzqsgzK/view?usp=drive_link';

export function resumeHref(url) {
  const m =
    url.match(/drive\.google\.com\/file\/d\/([^/?]+)/) ||
    url.match(/drive\.google\.com\/.*[?&]id=([^&]+)/);
  return m ? `https://drive.google.com/uc?export=download&id=${m[1]}` : url;
}

export const PROFILE = {
  name: 'Azeem M S',
  eyebrow: 'AI/ML · Full-Stack',
  role: 'AI & Data Science student, building full-stack AI systems',
  heroSub:
    'Second-year AI & Data Science student building full-stack, AI-powered platforms — from emergency response coordination to floor-plan-to-3D conversion — and competing in hackathons along the way.',
  about:
    "I'm a second-year AI & Data Science student at Sri Eshwar College of Engineering, Coimbatore, focused on applying AI to problems that actually need solving — healthcare coordination, studying, astronomy. I work across the full stack: training the models, building the backend that serves them, and shipping the interface that makes the output usable.",
  email: 'azeemazeem777777777@gmail.com',
  phone: '+91 7708767207',
  github: 'https://github.com/Azeem07112007',
  linkedin: 'https://www.linkedin.com/in/azeem-m-s-94b537380/',
};

export const PROJECTS = [
  {
    id: '01',
    name: 'UrHealth',
    tag: 'Emergency Orchestration',
    accent: 'cyan',
    summary:
      'A coordination platform for hospitals, ambulances, and families during mass casualty incidents — routing patients to the best-fit hospital before they arrive, and giving families a way to find them without exposing medical details.',
    role:
      'Designed the two coupled systems: a routing engine that locks bed/ICU/OT slots and predicts resource shortfalls, and a tracking-ID-based reunification search that works without login.',
    highlights: [
      'Every patient gets a tracking ID at dispatch — not at hospital intake — so families can search before admission is even confirmed',
      'Routing engine locks a bed/ICU/OT hold before the ambulance arrives, with auto-expiry and re-routing if a hospital rejects or the hold times out',
      'Live network dashboard pushed over WebSocket, not polling — bed counts and assignments update across every connected screen within seconds',
      'Public reunification portal needs no auth and exposes status only, never medical details or full identity — privacy by design, not bolted on',
      'Coordinators can override any auto-assignment — the routing engine proposes, a human confirms',
    ],
    challenge:
      'The hard part was the routing logic itself: it has to reconcile live bed counts, predicted shortfalls, and hold expiry in real time, then handle the failure path (hospital rejects, hold expires) without leaving a patient stuck in limbo.',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'WebSocket', 'TanStack Start'],
    status: 'Live build — core routing + reunification flows in place',
    links: { github: '', demo: '' },
  },
  {
    id: '02',
    name: 'LearnTrack',
    tag: 'Learning Platform',
    accent: 'indigo',
    summary:
      'A full-stack LMS for students, teachers, and admins with role-based access, a real-time scoring quiz engine, and a REST API backing a responsive React frontend.',
    role:
      'Built the FastAPI backend and Supabase-based auth/data layer, and the React + Tailwind frontend consuming it.',
    highlights: [
      'Role-based access split across student, teacher, and admin views on the same codebase',
      'Quiz engine scores in real time as students answer, not on submit',
      'GitHub Actions CI/CD with push protection configured, so secrets can\u2019t land in the repo by accident',
      'Docker-ready backend for consistent deploys regardless of host',
    ],
    challenge:
      'Getting Supabase auth and role-based permissions to cleanly gate both API routes and frontend views, without duplicating the access logic in two places.',
    stack: ['FastAPI', 'Supabase', 'PostgreSQL', 'React', 'Vite', 'Tailwind'],
    status: 'Built — CI/CD configured, Docker-ready',
    links: { github: '', demo: '' },
  },
  {
    id: '03',
    name: 'Lecturelens',
    tag: 'AI Study Companion',
    accent: 'amber',
    summary:
      'Turns PDF lectures into interactive study material — hybrid OCR for image-heavy slides, AI-generated summaries and flashcards, and an interactive tutoring mode.',
    role:
      'Built the hybrid OCR pipeline (PyMuPDF + vision model fallback) and wired up parallel summary/flashcard generation plus the tutoring chat.',
    highlights: [
      'Hybrid OCR: fast PyMuPDF extraction for text-heavy slides, falls back to NVIDIA Llama 3.2 Vision for image-heavy ones — so it doesn\u2019t burn a vision-model call on every page',
      'Summaries and flashcards generate in parallel via NVIDIA Qwen 80B rather than sequentially, cutting wait time',
      'Tutoring mode runs on either Gemini 2.0 or Amazon Nova, swappable per session',
      '3D flashcards with a physical flip animation and torn-paper edge detail',
      'Every pipeline stage also runs as a standalone CLI script, so each part can be tested without spinning up the UI',
    ],
    challenge:
      'Deciding when to escalate from cheap OCR to the vision model without a manual toggle — the hybrid approach needed a reliable enough heuristic to trust automatically.',
    stack: ['FastAPI', 'SQLAlchemy', 'React', 'NVIDIA NIM', 'Gemini 2.0'],
    status: 'Built — includes standalone CLI scripts for testing',
    links: { github: '', demo: '' },
  },
  {
    id: '04',
    name: 'Cosmera',
    tag: 'AI Astronomy',
    accent: 'violet',
    summary:
      'Classifies cosmic objects — galaxies, nebulae, stars, asteroids — from a custom-trained CNN, with an AI layer that explains what it found in plain language.',
    role:
      'Trained the PyTorch CNN classifier and built the FastAPI backend serving predictions alongside context-aware AI explanations.',
    highlights: [
      'Custom-trained CNN classifier, not a pretrained model bolted on',
      'AI explanation layer remembers what was scanned, so follow-up questions stay in context instead of resetting each time',
      'Cross-analysis mode compares two scanned objects\u2019 signatures side by side',
      'Glassmorphic UI with typing-effect AI responses and a feedback rating on each explanation',
    ],
    challenge:
      'Balancing classifier accuracy against inference speed enough to keep the UI\u2019s live typing-response feel snappy rather than laggy.',
    stack: ['PyTorch', 'FastAPI', 'NVIDIA NIM'],
    status: 'Built',
    links: { github: '', demo: '' },
  },
  {
    id: '05',
    name: 'Blueprint-X',
    tag: 'Floor Plan to 3D',
    accent: 'emerald',
    summary:
      'A desktop app that turns architectural floor-plan images into 3D building models, detecting walls, doors, windows and room labels and exporting models for Unity and Blender.',
    role: '',
    highlights: [
      'YOLO11 detects doors, windows and furniture, OpenCV finds the walls, and EasyOCR reads the room labels',
      'A geometry graph and topology engine work out how rooms connect before anything is exported',
      'Exports JSON (schema v2.0) plus .obj and .glb files for Unity and Blender',
      'Covered by a 103-test suite across the pipeline, geometry and wall-detector modules',
    ],
    challenge: '',
    stack: ['Python', 'PySide6', 'OpenCV', 'YOLO11', 'EasyOCR', 'Shapely', 'trimesh'],
    status: 'In development — currently at Milestone 2',
    links: { github: '', demo: '' },
  },
];

export const HACKATHONS = [
  {
    id: 'hack-1',
    name: 'SquidHack 2026',
    result: 'Finalist — top team out of 300+',
    detail:
      'Built UrHealth, a unified AI-first emergency orchestration and predictive resource management platform, backed by a full proposal, competitor analysis, and technical architecture.',
  },
  {
    id: 'hack-2',
    name: 'Brainwave 2026',
    result: 'Finalist — top team out of 500+',
    detail:
      'Competed among 500+ teams with an end-to-end AI system architecture and live prototype.',
  },
];

export const ACHIEVEMENTS = [
  '900+ problems solved on Skillrack',
  '100+ problems solved on CodeChef',
  '100+ problems solved on LeetCode',
  'Top 10 finish, Internal Hackathon',
  'First place, Creatathon',
];

export const SKILLS = [
  {
    group: 'Languages',
    items: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    group: 'AI / ML',
    items: ['PyTorch', 'Computer Vision', 'NVIDIA NIM APIs', 'Gemini'],
  },
  {
    group: 'Frontend',
    items: ['React', 'HTML/CSS', 'Tailwind'],
  },
  {
    group: 'Backend',
    items: ['FastAPI', 'Supabase', 'PostgreSQL'],
  },
  {
    group: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Blender', 'Docker'],
  },
];

export const EDUCATION = [
  {
    id: 'edu-1',
    school: 'Sri Eshwar College of Engineering, Coimbatore',
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    period: '2025 — 2029',
    detail: 'Second-year',
  },
];

export const CERTIFICATIONS = [
  {
    name: 'C Programming Basics',
    status: '2025',
    note: 'Infosys Springboard',
  },
  {
    name: 'Pointers and Functions in C',
    status: '2025',
    note: 'Infosys Springboard',
  },
  {
    name: 'Python Programming',
    status: '85%',
    note: 'NPTEL',
  },
];

export const SECTIONS = [
  { id: 'hero', label: 'Intro', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'work', label: 'Work', index: '03' },
  { id: 'hackathons', label: 'Hackathons', index: '04' },
  { id: 'education', label: 'Education', index: '05' },
  { id: 'skills', label: 'Skills', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
];
