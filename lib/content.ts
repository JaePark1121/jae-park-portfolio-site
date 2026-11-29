// All site copy lives here, side by side in English and Korean, so facts can be reviewed in one place.
// Keep every claim traceable to the project materials: no invented metrics, features or technologies.

export type Lang = "en" | "ko";
export type L = { en: string; ko: string };
export type Shot = { src: string; w: number; h: number; alt: L; caption: L };

// Public links only. The NAVER application forbids personal contact details (email, phone, photo, address),
// so the site intentionally has no email or phone. Env vars can override these defaults.
const env = (v: string | undefined, d: string) => (v && v.trim() ? v.trim() : d);
export const GITHUB = env(process.env.NEXT_PUBLIC_GITHUB_URL, "https://github.com/JaePark1121/Jae-Park-Portfolio");
export const LINKEDIN = env(process.env.NEXT_PUBLIC_LINKEDIN_URL, "https://www.linkedin.com/in/jae-park-365359348/");
export const RESUME = env(process.env.NEXT_PUBLIC_RESUME_URL, "/resume.pdf");

export const NAME = "Jaeyoung (Jae) Park";

export const shots = {
  qimeta: [
    { src: "/images/qimeta-canvas.jpg", w: 2048, h: 1006,
      alt: { en: "Concept Canvas in QiMeta showing a generated palinopsia diagram beside its definition", ko: "QiMeta의 Concept Canvas: 팔리놉시아 정의 옆에 생성된 다이어그램" },
      caption: { en: "Concept Canvas in QiMeta: a generated diagram beside the contextual explanation, with representation and refine controls.", ko: "QiMeta의 Concept Canvas: 문맥 설명 옆에 생성된 다이어그램과 표현 방식 선택, 수정 요청 기능." } },
    { src: "/images/qimeta-generating.jpg", w: 1800, h: 1101,
      alt: { en: "QiMeta Concept Canvas panel generating a diagram for palinopsia", ko: "QiMeta Concept Canvas 패널에서 팔리놉시아 다이어그램을 생성하는 화면" },
      caption: { en: "The Concept Canvas panel inside QiMeta while a diagram is being generated.", ko: "QiMeta 안의 Concept Canvas 패널에서 다이어그램을 생성하는 중인 화면." } },
    { src: "/images/qimeta-text-choice.jpg", w: 1360, h: 710,
      alt: { en: "Concept Canvas choosing a text explanation for palinopsia and stating why", ko: "Concept Canvas가 팔리놉시아에 텍스트 설명을 선택하고 이유를 제시하는 화면" },
      caption: { en: "Representation choice: for this concept the pipeline picked Text (C) and explained why a visual was not needed.", ko: "표현 방식 선택: 이 개념에는 텍스트(C)를 선택하고, 시각 자료가 필요 없는 이유를 함께 제시합니다." } },
    { src: "/images/qimeta-pythagoras.jpg", w: 1800, h: 1045,
      alt: { en: "Generated LaTeX/TikZ diagram of the Pythagorean theorem", ko: "LaTeX/TikZ로 생성된 피타고라스 정리 다이어그램" },
      caption: { en: "Diagram (B) chosen for the Pythagorean theorem: a labeled right triangle generated as LaTeX/TikZ.", ko: "피타고라스 정리에는 다이어그램(B)을 선택: LaTeX/TikZ로 생성한 라벨 있는 직각삼각형." } },
    { src: "/images/qimeta-photosynthesis.jpg", w: 1800, h: 1033,
      alt: { en: "Generated photosynthesis diagram with inputs, outputs and the chemical equation", ko: "입력, 출력, 화학식이 포함된 광합성 다이어그램" },
      caption: { en: "A generated photosynthesis diagram showing inputs, outputs and the balanced equation.", ko: "입력과 출력, 화학 반응식을 보여주는 광합성 다이어그램." } },
    { src: "/images/qimeta-select.jpg", w: 961, h: 525,
      alt: { en: "Learner override buttons: Image, Diagram, Text and Undo", ko: "학습자 선택 버튼: 이미지, 다이어그램, 텍스트, 되돌리기" },
      caption: { en: "Learners can override the choice (Image, Diagram or Text) and undo it.", ko: "학습자는 이미지, 다이어그램, 텍스트 중 직접 선택하고 되돌릴 수 있습니다." } },
  ],
  nl: [
    { src: "/images/nl-record.jpg", w: 344, h: 618,
      alt: { en: "NoteLearning recording screen with live transcript", ko: "실시간 받아쓰기가 표시된 NoteLearning 녹음 화면" },
      caption: { en: "Record: speech is transcribed live with Android SpeechRecognizer.", ko: "녹음: Android SpeechRecognizer로 음성을 실시간으로 텍스트로 변환합니다." } },
    { src: "/images/nl-edit.jpg", w: 344, h: 618,
      alt: { en: "NoteLearning editable transcript screen", ko: "NoteLearning 텍스트 편집 화면" },
      caption: { en: "Edit: fix recognition errors before saving.", ko: "편집: 저장 전에 인식 오류를 수정합니다." } },
    { src: "/images/nl-summary.jpg", w: 344, h: 619,
      alt: { en: "NoteLearning AI summary screen", ko: "NoteLearning AI 요약 화면" },
      caption: { en: "Summary generated with GPT-3.5 Turbo.", ko: "GPT-3.5 Turbo로 생성한 요약." } },
  ],
  moms: [
    { src: "/images/moms-home.jpg", w: 892, h: 609,
      alt: { en: "MOMS Group home page with mission statement", ko: "미션 문구가 있는 MOMS Group 홈페이지" },
      caption: { en: "Home: the organization and its mission made more prominent.", ko: "홈: 단체와 미션을 더 눈에 띄게 배치." } },
    { src: "/images/moms-forum.jpg", w: 892, h: 609,
      alt: { en: "MOMS Group forum with a visible Create Post button", ko: "게시글 작성 버튼이 잘 보이는 MOMS Group 포럼" },
      caption: { en: "Forum: contributions consolidated here, Create Post easier to find.", ko: "포럼: 자료 제안을 포럼으로 통합하고 게시글 작성 버튼을 찾기 쉽게 개선." } },
  ],
} satisfies Record<string, Shot[]>;

// Locust, 10 concurrent users, mean seconds. `before` is end-to-end; `upload` and `summary` were measured separately.
export const perf = [
  { pages: 3, before: 24.5, upload: 2.1, summary: 6.2 },
  { pages: 6, before: 17.0, upload: 1.8, summary: 5.6 },
  { pages: 10, before: 19.2, upload: 1.4, summary: 5.8 },
  { pages: 16, before: 19.6, upload: 1.9, summary: 6.1 },
  { pages: 21, before: 21.9, upload: 2.2, summary: 5.9 },
];

type Node = { t: L; d?: L };
const n = (en: string, ko: string, den?: string, dko?: string): Node => ({ t: { en, ko }, ...(den ? { d: { en: den, ko: dko ?? den } } : {}) });

export const copy = {
  nav: {
    links: [["qimeta", { en: "QiMeta", ko: "QiMeta" }], ["notelearning", { en: "NoteLearning", ko: "NoteLearning" }], ["moms", { en: "MOMS Group", ko: "MOMS Group" }], ["contact", { en: "Resume", ko: "이력서" }]] as [string, L][],
    menu: { en: "Toggle menu", ko: "메뉴 열기/닫기" },
    lang: { en: "한국어로 보기", ko: "View in English" },
  },
  hero: {
    eyebrow: { en: "Software Engineering · AI Systems · Backend", ko: "소프트웨어 엔지니어링 · AI 시스템 · 백엔드" },
    school: { en: "Carnegie Mellon University · Statistics & Machine Learning", ko: "카네기멜론대학교 · 통계학 및 머신러닝" },
    lead: { en: "I design, build, debug and optimize real software systems, from an AI content pipeline running in a live product to backend services and a mobile app I built on my own.", ko: "실제 서비스에서 동작하는 AI 콘텐츠 파이프라인부터 백엔드 서비스, 혼자 만든 모바일 앱까지, 실제 소프트웨어 시스템을 설계하고 구현하고 디버깅하고 최적화합니다." },
    cta: { en: "See the work", ko: "프로젝트 보기" },
    contact: { en: "Contact", ko: "연락하기" },
    resume: { en: "Resume", ko: "이력서" },
    summary: { en: "What I've built", ko: "주요 작업" },
    facts: [
      { id: "qimeta", t: { en: "AI educational content pipeline", ko: "AI 교육 콘텐츠 파이프라인" }, s: "integrated", sl: { en: "Integrated into QiMeta", ko: "QiMeta에 통합" },
        d: { en: "Built Concept Canvas on my own: it turns a concept into a text explanation, an AI-generated image or a scientific diagram. Integrated into QiMeta and available to users.", ko: "Concept Canvas를 단독으로 개발했습니다. 개념을 텍스트 설명, AI 생성 이미지, 과학 다이어그램으로 만들어 주며, QiMeta에 통합되어 사용자에게 제공되었습니다." } },
      { id: "pdf-chat", t: { en: "Document-based AI assistant", ko: "문서 기반 AI 어시스턴트" }, s: "prototype", sl: { en: "Prototype", ko: "프로토타입" },
        d: { en: "Built PDF Chat on my own: upload a PDF, get a summary, ask questions. Django, PostgreSQL, AWS S3, OpenAI Assistants API and File Search.", ko: "PDF Chat을 단독으로 개발했습니다. PDF를 올리면 요약하고 질문에 답합니다. Django, PostgreSQL, AWS S3, OpenAI Assistants API, File Search 사용." } },
      { id: "backend", t: { en: "Backend architecture & performance", ko: "백엔드 아키텍처와 성능 최적화" }, s: "solo", sl: { en: "Backend", ko: "백엔드" },
        d: { en: "Moved PDF uploads to direct browser-to-S3 presigned POST and load-tested with Locust: 7.2–8.3s upload + summary at 10 concurrent users. Designed a teacher–student backend prototype.", ko: "PDF 업로드를 S3 presigned POST 직접 업로드로 바꾸고 Locust로 부하 테스트를 했습니다. 동시 사용자 10명 기준 업로드+요약 7.2–8.3초. 교사-학생 백엔드 프로토타입도 설계했습니다." } },
      { id: "notelearning", t: { en: "Android app, built solo", ko: "단독 개발 Android 앱" }, s: "solo", sl: { en: "Solo", ko: "단독 개발" },
        d: { en: "Designed and built NoteLearning end to end: live speech-to-text notes, GPT-3.5 Turbo summaries and vocabulary lists, Firebase accounts and storage.", ko: "NoteLearning을 처음부터 끝까지 설계하고 개발했습니다. 실시간 음성 받아쓰기, GPT-3.5 Turbo 요약과 단어장, Firebase 계정과 저장소." } },
    ],
  },
  projects: {
    title: { en: "Selected projects", ko: "주요 프로젝트" },
    sub: { en: "An AI feature integrated into a real product, a solo Android app, and a team UX redesign.", ko: "실제 서비스에 통합된 AI 기능, 혼자 만든 Android 앱, 팀 UX 리디자인." },
    view: { en: "Read case study", ko: "케이스 스터디 보기" },
    items: [
      { id: "qimeta", name: "QiMeta", kind: { en: "AI-powered educational technology", ko: "AI 기반 교육 기술" },
        desc: { en: "Concept Canvas (integrated into the product), a PDF Chat prototype and a teacher–student backend prototype.", ko: "Concept Canvas(서비스에 통합), PDF Chat 프로토타입, 교사-학생 백엔드 프로토타입." },
        tech: ["Python", "Django", "PostgreSQL", "OpenAI", "Claude", "LaTeX/TikZ", "AWS S3", "Locust"],
        role: { en: "Software Engineering Summer Associate", ko: "소프트웨어 엔지니어링 서머 어소시에이트" }, period: { en: "May–Sep 2025", ko: "2025년 5월–9월" }, shot: 0, big: true },
      { id: "notelearning", name: "NoteLearning", kind: { en: "AI-assisted Android note-taking app", ko: "AI 기반 Android 노트 앱" },
        desc: { en: "Turns spoken lectures into editable notes, summaries and vocabulary lists.", ko: "강의 음성을 편집 가능한 노트, 요약, 단어장으로 바꿉니다." },
        tech: ["Java", "Android SDK", "SpeechRecognizer", "GPT-3.5 Turbo", "Firebase Auth", "Realtime Database"],
        role: { en: "Independent developer", ko: "단독 개발" }, period: { en: "Jun–Nov 2023", ko: "2023년 6월–11월" }, shot: 0 },
      { id: "moms", name: "MOMS Group", kind: { en: "Community website redesign", ko: "커뮤니티 웹사이트 리디자인" },
        desc: { en: "Wireframes, front-end work and UX changes informed by the team's user testing.", ko: "와이어프레임, 프런트엔드, 팀 사용자 테스트를 반영한 UX 개선." },
        tech: ["Figma", "JavaScript", "HTML", "CSS", "User testing"],
        role: { en: "Team project", ko: "팀 프로젝트" }, period: { en: "Sep–Dec 2024", ko: "2024년 9월–12월" }, shot: 0 },
    ] as const,
  },
  qimeta: {
    title: { en: "QiMeta: AI-generated visual explanations in a real product", ko: "QiMeta: 실제 서비스에 들어간 AI 시각 설명 생성" },
    sub: { en: "Software Engineering Summer Associate · May–September 2025. QiMeta is an AI-powered educational platform that explains key concepts in learning materials.", ko: "소프트웨어 엔지니어링 서머 어소시에이트 · 2025년 5월–9월. QiMeta는 학습 자료 속 핵심 개념을 설명해 주는 AI 교육 플랫폼입니다." },
    tableTitle: { en: "What I built at QiMeta", ko: "QiMeta에서 만든 것" },
    cols: [{ en: "Work", ko: "작업" }, { en: "My role", ko: "역할" }, { en: "Status", ko: "상태" }],
    rows: [
      { href: "#concept-canvas", w: { en: "Concept Canvas", ko: "Concept Canvas" }, r: { en: "Designed and built independently", ko: "단독 설계 및 개발" }, s: "integrated", sl: { en: "Integrated into QiMeta, available to users", ko: "QiMeta에 통합되어 사용자에게 제공" } },
      { href: "#pdf-chat", w: { en: "PDF Chat", ko: "PDF Chat" }, r: { en: "Designed and built independently", ko: "단독 설계 및 개발" }, s: "prototype", sl: { en: "Prototype, not generally available", ko: "프로토타입 (정식 출시 아님)" } },
      { href: "#teacher-student", w: { en: "Teacher–student backend", ko: "교사-학생 백엔드" }, r: { en: "Designed and implemented", ko: "설계 및 구현" }, s: "prototype", sl: { en: "Architecture prototype", ko: "아키텍처 프로토타입" } },
    ],
    existing: { en: "Already in QiMeta before me: article-based RAG and contextual term explanations.", ko: "제가 합류하기 전부터 있던 기능: 기사 기반 RAG와 문맥 기반 용어 설명." },
    confidential: { en: "Some implementation details are generalized to respect company confidentiality. Everything described as my work was done by me during the internship.", ko: "회사 기밀 유지를 위해 일부 구현 세부 사항은 일반화했습니다. 제 작업으로 소개한 내용은 모두 인턴십 기간에 제가 직접 한 것입니다." },
  },
  canvas: {
    title: "Concept Canvas",
    badges: [["integrated", { en: "Integrated into QiMeta", ko: "QiMeta에 통합" }], ["solo", { en: "Built independently", ko: "단독 개발" }]] as [string, L][],
    problem: { en: "Problem", ko: "문제" },
    problemText: { en: "QiMeta already explained terms in text. For scientific and structural concepts, text alone often isn't enough: a learner needs to see the parts, the process or the relationship.", ko: "QiMeta는 이미 용어를 텍스트로 설명하고 있었습니다. 하지만 과학적이거나 구조적인 개념은 텍스트만으로 부족한 경우가 많습니다. 구성 요소, 과정, 관계를 눈으로 봐야 이해되기 때문입니다." },
    built: { en: "What I built", ko: "만든 것" },
    builtText: { en: "A pipeline that picks the best representation for each concept (text, an AI-generated image or a scientific diagram), generates it for the learner's grade level, and lets the learner override or refine it. It was integrated into the QiMeta product and made available to users.", ko: "개념마다 가장 알맞은 표현 방식(텍스트, AI 생성 이미지, 과학 다이어그램)을 고르고, 학습자의 학년에 맞게 생성하며, 학습자가 직접 바꾸거나 수정 요청을 할 수 있는 파이프라인입니다. QiMeta 서비스에 통합되어 사용자에게 제공되었습니다." },
    hard: { en: "Hardest part: reliable diagrams", ko: "가장 어려웠던 점: 다이어그램 안정성" },
    hardText: { en: "Scientific diagrams need exact labels and structure, so they are generated as LaTeX/TikZ code by Claude (Opus) and compiled. Generated code doesn't always compile, so I built a self-healing loop: compile errors are detected and corrected automatically, then the diagram is compiled again.", ko: "과학 다이어그램은 라벨과 구조가 정확해야 하므로 Claude(Opus)가 LaTeX/TikZ 코드를 생성하고 이를 컴파일합니다. 생성된 코드가 항상 컴파일되지는 않기 때문에, 컴파일 오류를 감지해 자동으로 고치고 다시 컴파일하는 자가 복구(self-healing) 루프를 만들었습니다." },
    pipeline: { en: "Pipeline", ko: "파이프라인" },
    play: { en: "Play", ko: "재생" }, pause: { en: "Pause", ko: "일시정지" },
    steps: [
      { t: { en: "Input", ko: "입력" }, d: { en: "A passage, sentence or single concept, plus the learner's grade level.", ko: "문단, 문장 또는 개념 하나와 학습자의 학년." } },
      { t: { en: "Extract terms", ko: "핵심 용어 추출" }, d: { en: "Important terms and their surrounding context are identified.", ko: "중요한 용어와 그 주변 문맥을 찾습니다." } },
      { t: { en: "Choose representation", ko: "표현 방식 선택" }, d: { en: "Text, image or diagram is chosen, with a short reason shown to the learner. The learner can override the choice and undo it.", ko: "텍스트, 이미지, 다이어그램 중 하나를 고르고 그 이유를 학습자에게 보여줍니다. 학습자는 선택을 바꾸거나 되돌릴 수 있습니다." } },
      { t: { en: "Generate", ko: "생성" }, d: { en: "Text: a grade-appropriate explanation. Image: an AI-generated image. Diagram: LaTeX/TikZ written by Claude, compiled, and repaired automatically if compilation fails.", ko: "텍스트: 학년에 맞는 설명. 이미지: AI 생성 이미지. 다이어그램: Claude가 작성한 LaTeX/TikZ를 컴파일하고, 실패하면 자동으로 고칩니다." } },
      { t: { en: "Refine", ko: "수정" }, d: { en: "The learner can ask for changes, such as adding labels, and regenerate.", ko: "학습자가 라벨 추가 같은 수정을 요청하고 다시 생성할 수 있습니다." } },
    ],
    loopLabel: { en: "Self-healing diagram loop", ko: "다이어그램 자가 복구 루프" },
    loop: [n("Claude writes LaTeX/TikZ", "Claude가 LaTeX/TikZ 작성"), n("Compile", "컴파일"), n("Detect error", "오류 감지"), n("Correct & retry", "수정 후 재시도")],
    repTitle: { en: "How the representation is chosen", ko: "표현 방식을 고르는 기준" },
    useWhen: { en: "Use when", ko: "사용하는 경우" },
    reps: [
      { k: { en: "Text", ko: "텍스트" }, c: "text", d: { en: "A concise explanation already communicates the concept.", ko: "짧은 설명만으로 개념이 충분히 전달될 때." }, shot: 2 },
      { k: { en: "Image", ko: "이미지" }, c: "image", d: { en: "Appearance or a real-world scene is what the learner needs to see.", ko: "생김새나 실제 장면을 보여주는 것이 중요할 때." }, shot: 5 },
      { k: { en: "Diagram", ko: "다이어그램" }, c: "diagram", d: { en: "Labels, structure, mechanisms or relationships must be precise.", ko: "라벨, 구조, 작동 원리, 관계를 정확히 보여줘야 할 때." }, shot: 3 },
    ],
    evidence: { en: "Product screenshots", ko: "실제 서비스 화면" },
    evidenceSub: { en: "Actual screenshots of Concept Canvas. Click any image to enlarge.", ko: "Concept Canvas의 실제 화면입니다. 이미지를 누르면 크게 볼 수 있습니다." },
  },
  pdf: {
    title: "PDF Chat",
    badges: [["prototype", { en: "Prototype", ko: "프로토타입" }], ["solo", { en: "Built independently", ko: "단독 개발" }]] as [string, L][],
    intro: { en: "A document-based AI assistant I built from scratch: upload a PDF, get a summary, and ask follow-up questions grounded in the document. It was a prototype, not a generally available production feature.", ko: "처음부터 직접 만든 문서 기반 AI 어시스턴트입니다. PDF를 올리면 요약을 받고, 문서 내용에 근거해 후속 질문을 할 수 있습니다. 정식 출시 기능이 아닌 프로토타입입니다." },
    arch: { en: "Architecture", ko: "아키텍처" },
    before: { en: "Original", ko: "기존" }, after: { en: "Optimized", ko: "최적화 후" },
    beforeFlow: [n("Browser", "브라우저", "uploads PDF", "PDF 업로드"), n("Django", "Django", "file passes through the server", "파일이 서버를 거침"), n("Amazon S3", "Amazon S3", "stores file", "파일 저장"), n("Django", "Django", "fetches it for parsing", "파싱을 위해 다시 가져옴"), n("pdfplumber", "pdfplumber", "text extraction", "텍스트 추출"), n("LLM", "LLM", "summary", "요약")],
    upload: { en: "1 · Upload", ko: "1 · 업로드" },
    uploadFlow: [n("Browser", "브라우저", "requests upload", "업로드 요청"), n("Django", "Django", "issues presigned POST", "presigned POST 발급"), n("Amazon S3", "Amazon S3", "browser uploads directly", "브라우저가 직접 업로드"), n("Django", "Django", "notified by the browser on completion", "업로드 완료 후 브라우저가 알림"), n("PostgreSQL + Assistant thread", "PostgreSQL + Assistant 스레드", "metadata recorded, thread created", "메타데이터 기록, 스레드 생성")],
    summary: { en: "2 · Fast summary path", ko: "2 · 빠른 요약 경로" },
    summaryFlow: [n("Amazon S3", "Amazon S3", "PDF retrieved", "PDF 가져오기"), n("PyMuPDF", "PyMuPDF", "text extraction", "텍스트 추출"), n("GPT-4o", "GPT-4o", "summary", "요약")],
    qa: { en: "3 · Questions", ko: "3 · 질문 답변" },
    qaFlow: [n("Assistants API", "Assistants API", "thread per document", "문서별 스레드"), n("File Search", "File Search", "retrieval", "검색"), n("Grounded answer", "문서 기반 답변")],
    beforeNote: { en: "Bottleneck: the whole file traveled through the Django server on its way to S3.", ko: "병목: 파일 전체가 Django 서버를 거쳐 S3로 전달되었습니다." },
    afterNote: { en: "Key change: the file no longer passes through Django. The browser uploads straight to S3 with a presigned POST, then notifies Django over HTTP. Django records the metadata and creates the Assistant thread. Text extraction moved from pdfplumber to PyMuPDF. Summaries use a separate fast path that retrieves the PDF from S3, extracts text with PyMuPDF and sends it to GPT-4o.", ko: "핵심 변경: 파일이 더 이상 Django를 거치지 않습니다. 브라우저가 presigned POST로 S3에 직접 올린 뒤 HTTP로 Django에 알리고, Django는 메타데이터를 기록하고 Assistant 스레드를 만듭니다. 텍스트 추출은 pdfplumber에서 PyMuPDF로 바꿨습니다. 요약은 별도의 빠른 경로로, S3에서 PDF를 가져와 PyMuPDF로 텍스트를 추출한 뒤 GPT-4o로 보냅니다." },
    perfTitle: { en: "Locust load test · 10 concurrent users · mean seconds", ko: "Locust 부하 테스트 · 동시 사용자 10명 · 평균 (초)" },
    showTable: { en: "Show table", ko: "표 보기" }, showChart: { en: "Show chart", ko: "차트 보기" },
    beforeLabel: { en: "Before: end-to-end", ko: "개선 전: 전체 소요 시간" },
    afterLabel: { en: "After: upload + summary", ko: "개선 후: 업로드 + 요약" },
    afterUp: { en: "After: upload", ko: "개선 후: 업로드" }, afterSum: { en: "After: summary", ko: "개선 후: 요약" },
    pages: { en: "pages", ko: "페이지" },
    th: [{ en: "PDF pages", ko: "PDF 페이지" }, { en: "Before (end-to-end)", ko: "개선 전 (전체)" }, { en: "After: upload", ko: "개선 후: 업로드" }, { en: "After: summary", ko: "개선 후: 요약" }, { en: "After: combined", ko: "개선 후: 합계" }],
    chartAria: { en: "Bar chart comparing end-to-end latency before optimization with upload and summary times after optimization, for 3 to 21 page PDFs", ko: "3–21페이지 PDF에 대해 개선 전 전체 소요 시간과 개선 후 업로드·요약 시간을 비교한 막대 차트" },
    caveat: { en: "The before figures are end-to-end latency; the after figures are upload and summary times measured separately. Because the measurement boundaries differ, read this as an indicative comparison, not an exact percentage improvement.", ko: "개선 전 수치는 전체 소요 시간이고, 개선 후 수치는 업로드와 요약을 따로 측정한 값입니다. 측정 범위가 다르므로 정확한 개선율이 아닌 참고용 비교로 봐 주세요." },
  },
  ts: {
    title: { en: "Teacher–student backend architecture", ko: "교사-학생 백엔드 아키텍처" },
    badge: { en: "Prototype", ko: "프로토타입" },
    intro: { en: "Supporting work: the backend for a multi-role learning platform, built with Django, PostgreSQL and django-allauth.", ko: "보조 작업: Django, PostgreSQL, django-allauth로 만든 다중 역할 학습 플랫폼 백엔드." },
    model: { en: "Data model", ko: "데이터 모델" },
    flow: [n("Organization", "기관"), n("Teacher", "교사"), n("Class", "반"), n("Student", "학생"), n("Article", "읽기 자료"), n("Reading session", "읽기 세션"), n("Test / score", "평가 / 점수")],
    did: { en: "What I implemented", ko: "구현한 것" },
    items: [
      { en: "Authentication and role-based navigation for teachers and students", ko: "교사와 학생을 위한 인증 및 역할별 화면 이동" },
      { en: "Organization-scoped data access and ownership checks", ko: "기관 단위 데이터 접근 제어와 소유권 확인" },
      { en: "Class management and teacher/student dashboards", ko: "반 관리와 교사/학생 대시보드" },
      { en: "Reading and assessment reporting", ko: "읽기 및 평가 리포트" },
      { en: "CSV gradebook import and export", ko: "CSV 성적부 가져오기/내보내기" },
    ],
  },
  nl: {
    title: { en: "NoteLearning: capture lectures without losing the thread", ko: "NoteLearning: 강의 흐름을 놓치지 않는 노트" },
    sub: { en: "Android app · designed and developed independently · June–November 2023", ko: "Android 앱 · 단독 설계 및 개발 · 2023년 6월–11월" },
    problem: { en: "Problem", ko: "문제" },
    problemText: { en: "Built for a school with limited textbook access, where lecture notes matter more. In fast lectures, writing notes competes with listening, and key points get lost.", ko: "교과서 접근이 어려워 강의 노트가 더 중요한 학교를 위해 만들었습니다. 빠른 강의에서는 필기와 듣기가 동시에 어려워 핵심 내용을 놓치기 쉽습니다." },
    solution: { en: "Solution", ko: "해결" },
    solutionText: { en: "An Android app that turns speech into editable notes, then uses AI to summarize them and pull out vocabulary for review.", ko: "음성을 편집 가능한 노트로 바꾸고, AI로 요약과 복습용 단어장을 만들어 주는 Android 앱." },
    features: [
      { en: "Live speech-to-text", ko: "실시간 음성 받아쓰기" }, { en: "Editable transcripts", ko: "받아쓴 텍스트 편집" },
      { en: "AI summaries", ko: "AI 요약" }, { en: "AI vocabulary lists", ko: "AI 단어장" },
      { en: "Tabs to organize notebooks", ko: "탭으로 노트 정리" }, { en: "Bookmarks", ko: "북마크" },
      { en: "Accounts and per-user notes", ko: "계정 및 사용자별 노트" }, { en: "Move notes between tabs", ko: "탭 간 노트 이동" },
    ],
    arch: { en: "Architecture", ko: "아키텍처" },
    flow: [n("Record", "녹음"), n("SpeechRecognizer", "SpeechRecognizer", "live transcript", "실시간 받아쓰기"), n("Edit", "편집"), n("GPT-3.5 Turbo", "GPT-3.5 Turbo", "summary, vocabulary", "요약, 단어장"), n("Firebase", "Firebase", "auth, Realtime Database", "인증, Realtime Database")],
    tech: { en: "Technical implementation", ko: "기술 구현" },
    techText: { en: "Written in Java on the Android SDK. There is no custom backend: the app uses Firebase Authentication for accounts, stores notes in Firebase Realtime Database under each user's ID, and calls the OpenAI API (GPT-3.5 Turbo) for summaries and vocabulary lists.", ko: "Android SDK 기반 Java로 작성했습니다. 별도 백엔드 없이 Firebase Authentication으로 계정을 관리하고, 노트는 사용자 ID별로 Firebase Realtime Database에 저장하며, 요약과 단어장은 OpenAI API(GPT-3.5 Turbo)를 호출해 만듭니다." },
    lesson: { en: "What I'd change: this student version called OpenAI directly from the app. A production release should move that call behind a server so the API credential never ships inside the client.", ko: "개선할 점: 이 버전은 앱에서 OpenAI를 직접 호출했습니다. 실제 배포라면 API 자격 증명이 클라이언트에 포함되지 않도록 이 호출을 서버 뒤로 옮겨야 합니다." },
    prev: { en: "Previous screen", ko: "이전 화면" }, next: { en: "Next screen", ko: "다음 화면" }, screen: { en: "Screen", ko: "화면" },
  },
  moms: {
    title: { en: "MOMS Group: turning user feedback into a clearer support site", ko: "MOMS Group: 사용자 피드백으로 더 명확해진 지원 사이트" },
    sub: { en: "Team project · September–December 2024", ko: "팀 프로젝트 · 2024년 9월–12월" },
    role: { en: "My contribution: wireframes, front-end implementation, and UX improvements informed by the team's user testing.", ko: "제 역할: 와이어프레임, 프런트엔드 구현, 팀 사용자 테스트를 반영한 UX 개선." },
    intro: { en: "A community website for MOMS (Mothers of Murdered Sons) Group, a support group for and by mothers who have lost children to gun violence. It offers resources, a forum for peer support, and information about the organization. The team ran eight user tests across different user groups.", ko: "총기 폭력으로 자녀를 잃은 어머니들이 함께 만든 지원 단체 MOMS(Mothers of Murdered Sons) Group의 커뮤니티 웹사이트입니다. 자료, 서로 지지하는 포럼, 단체 소개를 제공합니다. 팀은 여러 사용자 그룹을 대상으로 8번의 사용자 테스트를 진행했습니다." },
    found: { en: "User testing found", ko: "사용자 테스트 결과" }, resp: { en: "Design response", ko: "디자인 개선" },
    rows: [
      [{ en: "Users struggled to find the create-post button", ko: "게시글 작성 버튼을 찾기 어려워함" }, { en: "Made Create Post more visible and better placed", ko: "게시글 작성 버튼의 위치와 가시성 개선" }],
      [{ en: "Social workers suggested an About page for credibility", ko: "사회복지사들이 신뢰도를 위해 소개 페이지를 제안" }, { en: "Added an About page and made the mission more prominent on the homepage", ko: "소개 페이지 추가, 홈페이지에서 미션을 더 강조" }],
      [{ en: "A separate \"add resources\" feature confused users", ko: "별도의 '자료 추가' 기능이 혼란을 줌" }, { en: "Removed it and folded suggestions into the forum", ko: "해당 기능을 없애고 포럼으로 통합" }],
    ] as [L, L][],
    note: { en: "Screens are static captures from the team's presentation.", ko: "화면은 팀 발표 자료에서 가져온 정적 캡처입니다." },
  },
  contact: {
    title: { en: "Resume & links", ko: "이력서 및 링크" },
    sub: { en: "Open to software engineering internships. My resume and code are linked below.", ko: "소프트웨어 엔지니어링 인턴십 기회를 찾고 있습니다. 이력서와 코드는 아래에서 볼 수 있습니다." },
  },
  ui: {
    enlarge: { en: "Enlarge", ko: "크게 보기" }, close: { en: "Close", ko: "닫기" },
    prev: { en: "Previous", ko: "이전" }, next: { en: "Next", ko: "다음" },
    skip: { en: "Skip to content", ko: "본문으로 건너뛰기" },
  },
};
