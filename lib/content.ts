// Shared data: links, screenshots and measurements. Copy that belongs to one section lives in that section's component.
// Every screenshot here is a real capture from the project. Don't swap in mockups or stock images.

export type Shot = { src: string; w: number; h: number; alt: string; caption: string };

// This branch is the general version of the site, with LinkedIn and the resume. Don't merge it into main:
// main is the NAVER version, which must not link to either. Neither version shows an email or phone. Env vars can override these defaults.
const env = (v: string | undefined, d: string | null) => (v && v.trim() ? v.trim() : d);
export const GITHUB = env(process.env.NEXT_PUBLIC_GITHUB_URL, "https://github.com/JaePark1121/Jae-Park-Portfolio")!;
export const LINKEDIN = env(process.env.NEXT_PUBLIC_LINKEDIN_URL, "https://www.linkedin.com/in/jae-park-365359348/")!;
export const RESUME = env(process.env.NEXT_PUBLIC_RESUME_URL, "/resume.pdf")!;
// English-only PDF portfolio, built from pdf/portfolio.html with `npm run pdf`.
export const PORTFOLIO_PDF = "/Jaeyoung_Park_Portfolio_EN.pdf";
export const MOMS_REPO = env(process.env.NEXT_PUBLIC_MOMS_REPO_URL, "https://github.com/JaePark1121/MOMS-Website");
// Added at Jae's request (2026-12-01). The old OpenAI key in that repo has been revoked.
export const NOTELEARNING_REPO = env(process.env.NEXT_PUBLIC_NOTELEARNING_REPO_URL, "https://github.com/JaePark1121/notelearning");

export const NAME = "Jaeyoung (Jae) Park";

const q = (f: string, w: number, h: number, alt: string, caption = "") => ({ src: `/images/qimeta/${f}.jpg`, w, h, alt, caption });

/** QiMeta prototype I built, in the order of the workflow. */
export const proto = {
  start: q("proto-1-start", 1265, 625, "Concept Canvas prototype start screen with a concept box and a student background selector"),
  article: q("proto-2-article", 1232, 845, "A materials science abstract pasted into the prototype"),
  grade: q("proto-3-grade", 1386, 892, "Grade level dropdown from Grade 1 to Grade 12"),
  diagram: q("proto-4-diagram", 1800, 1069, "Prototype output: a generated photosynthesis diagram next to the definition"),
  text: q("proto-5-text", 1090, 567, "Prototype output switched to a text explanation of photosynthesis"),
  image: q("proto-6-image", 1461, 748, "Prototype output: an image of the Grand Canyon made with GPT-4o image generation with the definition and the reason for choosing an image"),
};

/** The same feature inside the actual QiMeta website. */
export const product = {
  dashboard: q("product-1-dashboard", 1800, 1125, "The QiMeta website's My Articles page"),
  canvas: q("product-2-canvas", 1800, 524, "QiMeta Concept Canvas panel with a description box and grade selector"),
  text: q("product-3-text", 1800, 1125, "QiMeta Concept Canvas explaining palinopsia in text"),
  generating: q("product-4-generating", 1800, 1116, "QiMeta Concept Canvas generating a diagram after switching to Diagram"),
  diagram: q("product-5-diagram", 1800, 867, "QiMeta Concept Canvas showing a generated palinopsia diagram next to the definition"),
};

const nl = (f: string, alt: string) => ({ src: `/images/nl/${f}.jpg`, w: 720, h: 1760, alt, caption: "" });
export const nlShots = {
  signin: nl("1-signin", "NoteLearning sign-in screen"),
  home: nl("2-home", "NoteLearning notes home screen with a notebook and a microphone button"),
  tab: nl("3-new-tab", "Add New Tab dialog"),
  record: nl("4-record", "Recording screen with a live transcript"),
  transcript: nl("5-transcript", "Editable transcribed note"),
  summary: nl("6-summary", "AI summary of a note"),
  vocab: nl("7-vocab", "My Vocab List screen with saved words and their definitions"),
};

const m = (f: string, w: number, h: number, alt: string, caption = "") => ({ src: `/images/moms/${f}.jpg`, w, h, alt, caption });
export const moms = {
  finalHome: m("final-home", 1440, 900, "The MOMS Group website home page"),
  finalForum: m("final-forum", 1440, 900, "The MOMS Group website forum page"),
  competitive: m("competitive-analysis", 1800, 1012, "Competitive analysis table comparing existing resources on accessible resources, state-sorted resources, a community forum, post vetting, legacy pages and fit for MOMS Group"),
  lofiHome: m("lofi-home", 1200, 3325, "Low-fidelity wireframe of the home page"),
  lofiForum: m("lofi-forum", 1200, 1860, "Low-fidelity wireframe of the discussions page"),
  midfiHome: m("midfi-home", 1200, 2292, "Mid-fidelity wireframe of the home page"),
  midfiForum: m("midfi-forum", 1200, 2164, "Mid-fidelity wireframe of the discussions page"),
  hifiHome: m("hifi-home", 1200, 2392, "High-fidelity design of the home page"),
  hifiForum: m("hifi-forum", 1200, 1760, "High-fidelity design of the forum page"),
  hifiAbout: m("hifi-about", 1200, 1508, "High-fidelity design of the new About page"),
};

// Locust, 10 concurrent users, mean seconds. `before` is end-to-end; `upload` and `summary` were measured separately.
export const perf = [
  { pages: 3, before: 24.5, upload: 2.1, summary: 6.2 },
  { pages: 6, before: 17.0, upload: 1.8, summary: 5.6 },
  { pages: 10, before: 19.2, upload: 1.4, summary: 5.8 },
  { pages: 16, before: 19.6, upload: 1.9, summary: 6.1 },
  { pages: 21, before: 21.9, upload: 2.2, summary: 5.9 },
];
