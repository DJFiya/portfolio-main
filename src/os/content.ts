export type Project = {
  id: string
  name: string
  event: string
  // Winner, Semifinalist, or empty when the project placed nowhere or was not built at a hackathon
  award: string
  prize: string
  line: string
  points: string[]
  stack: string[]
  links: [string, string][]
}

export type Role = {
  id: string
  role: string
  org: string
  place: string
  when: string
  kind: string
  points: string[]
}

export const PROJECTS: Project[] = [
  { id: 'avesia', name: 'Avesia', event: 'NexHacks', award: 'Winner', prize: '$1k New York trip and a billboard', line: 'No-code platform for composing and deploying real-time AI surveillance pipelines.',
    points: ['Full-stack React + FastAPI + MongoDB app with a Gemini-powered vision agent and REST API.', 'OpenCV motion detection gates vision API calls to frames with movement.'],
    stack: ['React', 'FastAPI', 'Python', 'MongoDB', 'OpenCV', 'Tailwind'], links: [['Devpost', 'https://devpost.com/software/avesia']] },
  { id: 'compass', name: 'Compass', event: 'QHacks', award: 'Winner', prize: '', line: 'AI civic dashboard that queries 137k+ service requests and writes data-backed analytical reports.',
    points: ['RAG pipeline on FastAPI, Supabase and pgvector, with a Gemini agent for trend analysis.', 'UMAP projects 768-dimension embeddings into an interactive 3D cluster view.'],
    stack: ['FastAPI', 'pgvector', 'Supabase', 'PostgreSQL', 'React', 'scikit-learn'], links: [['Live site', 'https://compass-queens.vercel.app']] },
  { id: 'blurr', name: 'Blurr', event: 'Hack the North', award: 'Semifinalist', prize: '', line: 'Real-time privacy shield that detects and blurs sensitive information in live video streams.',
    points: ['Low-latency YOLOv8, OpenCV and WebRTC pipeline with sub-100ms in-memory redaction.'],
    stack: ['FastAPI', 'OpenCV', 'WebRTC', 'React', 'Python', 'TypeScript'], links: [['Devpost', 'https://devpost.com/software/blurr']] },
  { id: 'solari', name: 'Solari', event: 'Hack the 6ix', award: '', prize: '', line: 'AI assistive wearable with real-time audio and haptic feedback for people who are visually impaired.',
    points: ['Multimodal pipeline with TwelveLabs and Gemini for real-time scene analysis and narration.', 'Dual Raspberry Pi system isolating QNX for sensors and Linux for AI inference.'],
    stack: ['Python', 'C', 'QNX', 'TwelveLabs', 'Embedded'], links: [['Devpost', 'https://devpost.com/software/aura-gpnklq']] },
  { id: 'platformer', name: 'AI Platformer', event: 'Side project', award: '', prize: '', line: '2D platformer with a C++/LibTorch reinforcement learning agent that learns to beat parkour levels.',
    points: ['Trained an agent with separate outputs for jump and movement decisions.', 'Redesigned the reward function to discourage repetitive movements and reward progress through the level.'],
    stack: ['LibTorch', 'C++', 'SFML'], links: [['GitHub', 'https://github.com/DJFiya/Droid-Drifter']] },
]

// Newest first, as the Career sidebar lists them; the degree sits under Education
export const ROLES: Role[] = [
  { id: 'courtyard', role: 'Software Engineer', org: 'Courtyard AI', place: 'Toronto, ON', when: 'Sep 2026 – Present', kind: 'Current role', points: ['Built isolated per-user Modal sandboxes so a text-message AI agent can safely run code and edit files.', 'Designed the durable scheduling engine that runs the agent’s recurring tasks unattended for under 6¢ each.', 'Shipped native QuickBooks, Shopify, Google and Meta Ads integrations so the agent can send invoices and run ads.', 'Created the observability console the engineering team uses to debug every production conversation, job and failure.'] },
  { id: 'relay', role: 'QA Engineer', org: 'Relay Financial', place: 'Toronto, ON', when: 'Jan 2026 – Apr 2026', kind: 'Co-op', points: ['Engineered an AWS Lambda test account generator with DynamoDB and S3, saving $25K in annual testing costs.', 'Developed a React/Vue.js/TypeScript platform powering bug bashes and release workflows for 80+ engineers.'] },
  { id: 'rideco', role: 'Software Engineer in Test', org: 'RideCo On-Demand Transit', place: 'Waterloo, ON', when: 'May 2025 – Aug 2025', kind: 'Co-op', points: ['Built an LLM eval framework (simulated users, LLM judge, tool-call judge) that gated agent changes before release.', 'Shipped Python/Django features for a production AI transit agent across behaviour, routing, and admin configuration.', 'Reduced LLM costs by 70% via dynamic model routing, prompt token optimization, and context window tuning.'] },
  { id: 'biomech', role: 'Machine Learning Engineer', org: 'Biomechatronic Design Team', place: 'Waterloo, ON', when: 'Sep 2024 – Apr 2025', kind: 'Design team', points: ['Built a TensorFlow pipeline that denoised EMG with wavelets and classified 8 hand gestures at 91.6% test accuracy.', 'Developed a Matplotlib + Tkinter tool for real-time EMG signal visualization, used by the team for debugging.'] },
  { id: 'waterloo', role: 'BASc Biomedical Engineering, Software Engineering option', org: 'University of Waterloo', place: 'Waterloo, ON', when: 'Sep 2024 – Present', kind: 'Degree', points: ['3.9 GPA.', 'President’s Scholarship of Distinction.'] },
]

export const EMAIL = 'daevikjain@gmail.com'

// [label, display text, href]
export const CONTACTS: [string, string, string][] = [
  ['Email', EMAIL, `mailto:${EMAIL}`],
  ['GitHub', 'github.com/DJFiya', 'https://github.com/DJFiya'],
  ['LinkedIn', 'linkedin.com/in/daevik-jain', 'https://linkedin.com/in/daevik-jain'],
  ['Devpost', 'devpost.com/daevikjain', 'https://devpost.com/daevikjain'],
]

export const RESUME_PDF = '/resume/swe_resume.pdf'
export const RESUME_PNG = '/resume/swe_resume.png'

// The first is the default
export const WALLS: [string, string][] = [
  ['Slate Blue', '#3C4C6E'], ['Ink', '#1D2742'], ['Harbor', '#24505E'], ['Moss', '#2E4A3A'], ['Olive', '#4A4A2C'],
  ['Dusk', '#4B3F6B'], ['Plum', '#3A2438'], ['Rosewood', '#6A3540'], ['Clay', '#5A3B2B'], ['Graphite', '#2B3036'],
]
