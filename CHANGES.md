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
