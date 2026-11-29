# Changes in this pass (2026-11-29)

## Accuracy fixes
- PDF Chat: removed "no second S3 fetch" / "no redundant S3 download". The fast summary path now reads S3 → PyMuPDF → GPT-4o.
- PDF Chat upload flow now includes the browser notifying Django over HTTP after the S3 upload; Django records metadata and creates the Assistant thread.
- Removed unverified claims: "PyMuPDF about 2–3× faster" and "the team was working toward incorporating it". Removed pdfplumber from the original flow.
- Concept Canvas: diagram loop now says Claude (Opus) writes LaTeX/TikZ with a self-healing correction loop (previously "GPT repairs").
- Concept Canvas tags no longer list technologies not in the source facts.
- MOMS Group: role wording now matches the brief (wireframes, front-end, UX improvements informed by team user testing); "Figma" tag and "high-fidelity" removed; findings rewritten from the team deck.
- NoteLearning: "Search" removed (not in the report); no-backend architecture stated; client-side OpenAI call noted as a limitation, no key shown.

## Content hierarchy
- Hero: four numbered items mapping to the four things a recruiter should take away, each linking to its evidence.
- QiMeta: "What I built" table (role + status) up front; Concept Canvas split into Problem / What I built / Hardest part; product screenshot gallery; PDF Chat architecture in three labeled stages; teacher–student details shown, not hidden.

## Features
- English/Korean toggle (English default, saved per browser, sets <html lang>).
- 4 new actual QiMeta screenshots (in-product panel, text choice, Pythagorean and photosynthesis diagrams). Dashboard and code screenshots deliberately not used.
- Lightbox: focus moves in, is trapped, and returns on close; scrollbar shift fixed.
- Links hidden until configured (no hello@example.com, no 404 resume).
- Favicon, Open Graph image, skip link, Korean line-breaking, reduced-motion respected for charts and autoplay.
- Flow diagrams stack vertically on phones.

## Follow-up: personal-info rule and resume
- Removed email entirely (and the copy button). No phone, photo or address anywhere on the site.
- Added resume (public/resume.pdf), GitHub and LinkedIn links from the CV.
- Facts confirmed by the CV and restored: pdfplumber → PyMuPDF; OpenAI used alongside Claude in Concept Canvas; MOMS used Figma, JavaScript, HTML, CSS; teacher/student dashboards; NoteLearning built for a school with limited textbook access.
