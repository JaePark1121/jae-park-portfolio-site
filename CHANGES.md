# Changes

## 2026-11-30: personal, visual refinement
- English only: removed the Korean toggle, translations and language provider.
- Rewrote all copy in Jae's own first-person voice; removed corporate phrasing.
- Hero "What I've built" now introduces the three sides: AI/backend (QiMeta), an app of my own (NoteLearning), front-end with a team (MOMS).
- Project previews: real QiMeta product screenshot in a browser frame, NoteLearning screens in phone frames, MOMS site in a laptop frame.
- QiMeta: click-through walkthrough of the prototype (start, article, grade), a Text / Image / Diagram output selector using the prototype screenshots, a plain-English "under the hood" section (Claude/Opus writes TikZ, GPT fixes compile errors, DALL·E images, refinement), a prototype → product comparison, and a walkthrough of Concept Canvas on the real QiMeta website. PDF Chat and teacher–student copy rewritten.
- NoteLearning: Jae's real story, and a 7-step phone walkthrough (sign in → vocabulary list).
- MOMS: laptop hero of the coded site, competitive analysis, Low → Mid → High fidelity → Final website viewer (rendered from the team's wireframe PDFs; final site rendered from the MOMS-Website repo), honest role description, and user-testing problem → change rows. GitHub link added.
- Shared `Walkthrough` component; browser, phone and laptop frames.

## Notes
- "Final website" screenshots were rendered from github.com/JaePark1121/MOMS-Website with two local fixes so it displays on Linux: an `images` → `Images` folder alias (case-sensitive paths) and Bootstrap 5.3.1 loaded locally instead of from the CDN. No visual changes to the site.
- NoteLearning "View source" link is hidden until `NOTELEARNING_REPO` is set in lib/content.ts.

## 2026-11-30 · Final refinement: accuracy, storytelling, Korean

English corrections first (separate commit), then Korean written from the corrected copy.

- QiMeta: overview of the three workstreams. Concept Canvas has a 7-step pipeline (OpenAI terms during RAG indexing → context-grounded explanation → representation choice → OpenAI prepares instructions → Claude writes LaTeX/TikZ, chosen by testing → LaTeX rendering library → on failure OpenAI interprets the error for Claude, which revises; re-render) and a self-healing loop diagram. Labels "My Prototype — Before Integration" / "Integrated into QiMeta — Actual Product". Removed the grade-adaptation claim and the DALL·E name.
- PDF Chat: the requested upload wording, the 6,000-character / five-bullet GPT-4o / latency-saved summary path, Assistants API v2 with managed File Search, one thread per document, PyMuPDF about 2–3x faster than pdfplumber. Teacher–student: the nine data models. Exact confidentiality note.
- NoteLearning: features list, AndroidX, Chat Completions API, a thumbnail gallery (large shot, 7 thumbnails, back/next, caption, lightbox). Source link shows "Source code link coming soon" until NEXT_PUBLIC_NOTELEARNING_REPO_URL / NOTELEARNING_REPO is set to a sanitized repo.
- MOMS: client story (Tina Ford, About page), same GitHub link placement as NoteLearning, smaller laptop mockup.
- EN / 한국어 toggle in the nav (lib/i18n.tsx). English default, choice saved in localStorage, html lang updated, no remounting, and the reader's position is kept when the language changes. Korean CSS: keep-all line breaking, Korean font fallbacks.
