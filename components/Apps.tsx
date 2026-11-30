"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Lightbulb, Maximize2, ChevronLeft, ChevronRight, MessagesSquare } from "lucide-react";
import { Section, Tag, Flow, Label, Status, Prose, LaptopFrame, BrowserFrame, PhoneFrame, SourceLink } from "./ui";
import Lightbox from "./Lightbox";
import { nlShots, moms, MOMS_REPO, NOTELEARNING_REPO, type Shot } from "@/lib/content";
import { useT } from "@/lib/i18n";

/* ---------- NoteLearning ---------- */

const nlSteps = [
  { shot: nlShots.signin, title: { en: "Sign in", ko: "로그인" },
    body: { en: "Every student has their own account, so their notes stay theirs. I used Firebase Authentication for sign-up and login.",
      ko: "학생마다 자기 계정이 있어서, 노트는 본인만 볼 수 있습니다. 회원가입과 로그인은 Firebase Authentication으로 만들었습니다." } },
  { shot: nlShots.home, title: { en: "Your notes", ko: "내 노트" },
    body: { en: "The home screen lists your notebooks with their dates. You can search them, and bookmarked ones show up under the Bookmark tab. The mic button starts a new note.",
      ko: "홈 화면에 노트북이 날짜와 함께 보입니다. 검색할 수 있고, 북마크한 노트는 Bookmark 탭에 모입니다. 마이크 버튼을 누르면 새 노트를 시작합니다." } },
  { shot: nlShots.tab, title: { en: "Organize with tabs", ko: "탭으로 정리하기" },
    body: { en: "Besides the home tab, you can add your own notebook tabs, for example one per subject.",
      ko: "홈 탭 말고도 과목별처럼 원하는 노트북 탭을 직접 만들 수 있습니다." } },
  { shot: nlShots.record, title: { en: "Record the lesson", ko: "수업 녹음하기" },
    body: { en: "I used Android's SpeechRecognizer to turn speech into text as the teacher talks, so you don't have to type everything yourself.",
      ko: "Android의 SpeechRecognizer로 선생님 말씀을 실시간으로 텍스트로 바꿔서, 전부 직접 받아 적지 않아도 됩니다." } },
  { shot: nlShots.transcript, title: { en: "Fix the transcript", ko: "받아쓴 내용 고치기" },
    body: { en: "Speech recognition isn't perfect, so I made the transcript editable before you save it as a note.",
      ko: "음성 인식이 완벽하지는 않아서, 노트로 저장하기 전에 내용을 고칠 수 있게 했습니다." } },
  { shot: nlShots.summary, title: { en: "Get a summary", ko: "요약 받기" },
    body: { en: "GPT-3.5 Turbo turns a saved note into a shorter summary you can review later.",
      ko: "저장한 노트를 GPT-3.5 Turbo가 나중에 복습하기 좋은 짧은 요약으로 만들어 줍니다." } },
  { shot: nlShots.vocab, title: { en: "Vocabulary list", ko: "단어장" },
    body: { en: "GPT-3.5 Turbo can also pull vocabulary out of a note into a list for review. This screenshot shows the list before any words were added.",
      ko: "GPT-3.5 Turbo로 노트에서 단어를 뽑아 복습용 목록을 만들 수도 있습니다. 이 화면은 아직 단어를 추가하기 전의 빈 목록입니다." } },
];

/** Large selected screenshot, selectable thumbnails, back/next, a caption and a lightbox. Nothing is cropped. */
function PhoneGallery() {
  const { t, p } = useT();
  const [i, setI] = useState(0); const [lb, setLb] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const n = nlSteps.length; const s = nlSteps[i]; const go = (k: number) => setI((k + n) % n);
  return (
    <div className="rounded-2xl border border-line bg-wash/70 p-3 sm:p-5">
      <div className="grid items-start gap-6 md:grid-cols-[minmax(0,280px)_1fr] md:gap-10">
        <div className="mx-auto w-full max-w-[220px] md:max-w-[280px]">
          <PhoneFrame>
            <button type="button" onClick={() => setLb(i)} aria-label={`${t("Enlarge", "크게 보기")}: ${s.shot.alt}`} className="group relative block w-full">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={i} {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.18 } })} className="relative aspect-[720/1760] w-full">
                  <Image src={s.shot.src} alt={s.shot.alt} fill sizes="280px" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              <span className="absolute right-2 top-2 rounded-md bg-ink/70 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden><Maximize2 size={14} /></span>
            </button>
          </PhoneFrame>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-mute tabular-nums">{i + 1} / {n}</p>
          <p className="mt-1 text-xl font-semibold">{p(s.title)}</p>
          <p className="mt-2 min-h-[4.5rem] leading-relaxed text-ink/85" aria-live="polite">{p(s.body)}</p>
          <div className="mt-4 flex items-center gap-2">
            <button type="button" onClick={() => go(i - 1)} className="inline-flex items-center gap-1 rounded-md border border-line bg-white px-3 py-1.5 text-sm hover:border-accent"><ChevronLeft size={15} />{t("Back", "이전")}</button>
            <button type="button" onClick={() => go(i + 1)} className="inline-flex items-center gap-1 rounded-md bg-ink px-3 py-1.5 text-sm text-white hover:bg-ink/90">{t("Next", "다음")}<ChevronRight size={15} /></button>
          </div>
          <ol className="mt-6 grid grid-cols-7 gap-1.5 sm:gap-2" aria-label={t("NoteLearning screenshots", "NoteLearning 화면")}>
            {nlSteps.map((x, k) => (
              <li key={k}>
                <button type="button" onClick={() => setI(k)} aria-current={k === i ? "true" : undefined} aria-label={`${k + 1}. ${p(x.title)}`}
                  className={`block w-full overflow-hidden rounded-md border-2 bg-white transition ${k === i ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"}`}>
                  <span className="relative block aspect-[720/1760] w-full"><Image src={x.shot.src} alt="" fill sizes="64px" className="object-contain" /></span>
                </button>
                <span className={`mt-1 hidden text-center text-[11px] leading-tight lg:block ${k === i ? "font-medium text-ink" : "text-mute"}`}>{p(x.title)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Lightbox shots={nlSteps.map((x) => ({ ...x.shot, caption: p(x.title) }))} index={lb} onClose={() => setLb(null)} onIndex={(k) => { setLb(k); setI(k); }} />
    </div>
  );
}

const nlFeatures = [
  { en: "Live speech-to-text while the teacher talks", ko: "선생님 말씀을 실시간으로 텍스트로 변환" },
  { en: "Editable transcripts you can save as notes", ko: "변환된 내용을 고쳐서 노트로 저장" },
  { en: "A home tab plus your own notebook tabs", ko: "홈 탭과 직접 만드는 노트북 탭" },
  { en: "Search and bookmarks", ko: "검색과 북마크" },
  { en: "GPT-3.5 Turbo summaries and vocabulary lists", ko: "GPT-3.5 Turbo로 요약과 단어장 만들기" },
];

/** Same style and placement for both app repos. With no sanitized URL yet, a clear placeholder instead of a link. */
function RepoLink({ href }: { href: string | null }) {
  const { t } = useT();
  if (href) return <SourceLink href={href}>{t("View source on GitHub", "GitHub에서 코드 보기")}</SourceLink>;
  return <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-line bg-white/60 px-3 py-2 text-sm text-mute">{t("Source code link coming soon", "소스 코드 링크 준비 중")}</span>;
}

export function NoteLearning() {
  const { t, p } = useT();
  return (
    <Section id="notelearning" title={t("NoteLearning: an Android app I built for my own classes", "NoteLearning: 제 수업을 위해 만든 Android 앱")}
      sub={<span className="flex flex-wrap items-center gap-2"><Status kind="solo">{t("Built independently", "직접 개발")}</Status>{t("Android · June–November 2023", "Android · 2023년 6월–11월")}</span>}>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Prose>
            <p>{t("When I was in eleventh grade, my high school didn't use textbooks for some subjects, including English and Physics. Our teachers shared slideshows instead, but taking notes was still a big part of class. I often felt like I was spending more time writing things down than actually listening to what the teacher was saying.",
              "11학년 때 다니던 고등학교는 영어와 물리를 비롯한 몇몇 과목에서 교과서를 쓰지 않았습니다. 선생님들이 슬라이드를 대신 나눠 주셨지만, 수업에서 필기가 차지하는 비중은 여전히 컸습니다. 선생님 말씀을 듣는 것보다 받아 적는 데 더 많은 시간을 쓰고 있다는 느낌이 자주 들었습니다.")}</p>
            <p>{t("That gave me an idea: what if an app could capture my notes automatically, so I could spend more time paying attention to the lesson?",
              "그러다 이런 생각이 들었습니다. 필기를 앱이 알아서 해 준다면, 수업 자체에 더 집중할 수 있지 않을까?")}</p>
            <p>{t("I built NoteLearning for students at my school, and I ended up using it myself. It worked well for my own note-taking, and I shared it with a few friends. Unfortunately, the cost of running the AI features through API tokens made it hard to give it out more widely.",
              "그렇게 학교 친구들이 쓸 수 있도록 NoteLearning을 만들었고, 결국 제가 직접 수업에서 썼습니다. 제 필기에는 꽤 잘 맞았고 친구 몇 명과도 나눠 썼습니다. 다만 AI 기능에 드는 API 토큰 비용 때문에 더 많은 사람에게 배포하기는 어려웠습니다.")}</p>
          </Prose>
          <div className="mt-6"><RepoLink href={NOTELEARNING_REPO} /></div>
        </div>
        <div className="self-start rounded-xl border border-line bg-white p-5">
          <Label>{t("What it does", "주요 기능")}</Label>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink/85">{nlFeatures.map((x) => <li key={x.en}>{p(x)}</li>)}</ul>
          <div className="mt-5"><Label>{t("How it's built", "구조")}</Label></div>
          <p className="mt-2 text-sm leading-relaxed text-ink/85">{t("I designed and wrote the whole app myself in Java with the Android SDK and AndroidX. There's no custom backend: the app talks directly to Firebase Authentication for accounts, Firebase Realtime Database for notes (stored under each user's ID), and the OpenAI Chat Completions API (GPT-3.5 Turbo) for summaries and vocabulary.",
            "앱 전체를 Java, Android SDK, AndroidX로 직접 설계하고 개발했습니다. 별도의 백엔드 서버는 없습니다. 앱이 계정은 Firebase Authentication, 노트는 Firebase Realtime Database(사용자 ID별로 저장), 요약과 단어장은 OpenAI Chat Completions API(GPT-3.5 Turbo)와 직접 통신합니다.")}</p>
          <div className="mt-4"><Flow nodes={[{ t: t("Record", "녹음") }, { t: "SpeechRecognizer" }, { t: t("Edit", "편집") }, { t: "GPT-3.5 Turbo" }, { t: "Firebase Realtime Database" }]} /></div>
          <p className="mt-4 flex gap-2 rounded-md bg-wash p-3 text-sm leading-relaxed text-mute"><Lightbulb size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />{t("Looking back: the app called OpenAI directly from the phone, which meant the API key lived inside the app. If I built it again, I'd put that call behind a small server.",
            "돌아보면, 앱이 휴대폰에서 OpenAI를 바로 호출했기 때문에 API 키가 앱 안에 들어 있었습니다. 다시 만든다면 이 호출을 작은 서버 뒤로 옮길 것 같습니다.")}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">{["Java", "Android SDK", "AndroidX", "Android SpeechRecognizer", "OpenAI Chat Completions API", "GPT-3.5 Turbo", "Firebase Authentication", "Firebase Realtime Database"].map((x) => <Tag key={x}>{x}</Tag>)}</div>
        </div>
      </div>
      <div className="mt-12">
        <p className="text-lg font-semibold">{t("Walk through the app", "앱 둘러보기")}</p>
        <p className="mt-1 text-mute">{t("Real screenshots from my phone. Pick a thumbnail or use Back and Next.", "제 휴대폰에서 찍은 실제 화면입니다. 썸네일을 누르거나 이전·다음 버튼으로 넘겨 보세요.")}</p>
        <div className="mt-4"><PhoneGallery /></div>
      </div>
    </Section>
  );
}

/* ---------- MOMS Group ---------- */

const stages = [
  { key: { en: "Low fidelity", ko: "Lo-fi" },
    note: { en: "Black-and-white layouts so we could agree on structure first: what goes on the home page, and how the forum works.",
      ko: "구조부터 맞추기 위한 흑백 레이아웃입니다. 홈 화면에 무엇을 둘지, 포럼은 어떻게 동작할지 먼저 정했습니다." },
    pages: [moms.lofiHome, moms.lofiForum] },
  { key: { en: "Mid fidelity", ko: "Mid-fi" },
    note: { en: "Real photos and a calm, uplifting visual style, which is what the group's founder, Tina Ford, wanted. There was no About page yet.",
      ko: "실제 사진과 차분하고 따뜻한 분위기를 입혔습니다. 모임을 만든 Tina Ford가 원했던 느낌입니다. 이때는 아직 About 페이지가 없었습니다." },
    pages: [moms.midfiHome, moms.midfiForum] },
  { key: { en: "High fidelity", ko: "Hi-fi" },
    note: { en: "The final design after user testing: a new About page, the mission moved up on the home page, and a clearer Create Post button.",
      ko: "사용자 테스트를 반영한 최종 디자인입니다. About 페이지를 새로 만들고, 홈 화면에서 미션을 위쪽으로 올리고, Create Post 버튼을 더 잘 보이게 했습니다." },
    pages: [moms.hifiHome, moms.hifiForum, moms.hifiAbout] },
  { key: { en: "Final website", ko: "최종 웹사이트" },
    note: { en: "The website I coded from those designs, with HTML, CSS, JavaScript and Bootstrap. These are screenshots of the code in the GitHub repo, running in a browser.",
      ko: "이 디자인을 바탕으로 제가 HTML, CSS, JavaScript, Bootstrap으로 구현한 웹사이트입니다. GitHub 저장소의 코드를 브라우저에서 실행해 찍은 화면입니다." },
    pages: [moms.finalHome, moms.finalForum] },
];
const pageName = (s: Shot) => /forum/.test(s.src) ? { en: "Forum", ko: "포럼" } : /about/.test(s.src) ? { en: "About", ko: "소개" } : { en: "Home", ko: "홈" };

function Fidelity() {
  const { t, p: pick } = useT();
  const [k, setK] = useState(0); const [p, setP] = useState(0); const [lb, setLb] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const st = stages[k]; const page = st.pages[Math.min(p, st.pages.length - 1)];
  return (
    <div className="rounded-2xl border border-line bg-white/70 p-3 sm:p-5">
      <div role="tablist" aria-label={t("Design stage", "디자인 단계")} className="flex flex-wrap items-center gap-1 sm:gap-2">
        {stages.map((s, i) => (
          <div key={s.key.en} className="flex items-center">
            <button type="button" role="tab" aria-selected={i === k} onClick={() => { setK(i); setP(0); }}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${i === k ? "bg-ink text-white" : "text-mute hover:bg-wash hover:text-ink"}`}>{pick(s.key)}</button>
            {i < stages.length - 1 && <ArrowRight size={14} className="mx-0.5 text-mute" aria-hidden />}
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink/85">{pick(st.note)}</p>
      <div className="mt-3 flex gap-1.5">
        {st.pages.map((s, i) => <button key={s.src} type="button" onClick={() => setP(i)} aria-pressed={i === p} className={`rounded-md border px-2.5 py-1 text-xs font-medium ${i === p ? "border-accent bg-accent/10 text-accent" : "border-line text-mute hover:text-ink"}`}>{pick(pageName(s))}</button>)}
      </div>
      <div className="mx-auto mt-3 max-w-3xl">
        <BrowserFrame label={`${pick(st.key)} · ${pick(pageName(page))}`}>
          <div className="relative max-h-[70vh] overflow-y-auto" tabIndex={0} aria-label={`${page.alt}. ${t("Scroll to see the whole page.", "스크롤하면 전체 페이지를 볼 수 있습니다.")}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={page.src} {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.18 } })}>
                <Image src={page.src} alt={page.alt} width={page.w} height={page.h} sizes="(min-width:800px) 768px, 100vw" className="h-auto w-full" />
              </motion.div>
            </AnimatePresence>
          </div>
        </BrowserFrame>
        <div className="mt-2 flex items-center justify-between gap-3 text-xs text-mute">
          <span>{page.h > page.w * 1.1 ? t("Scroll inside the frame to see the full page.", "프레임 안에서 스크롤하면 전체 페이지를 볼 수 있습니다.") : " "}</span>
          <button type="button" onClick={() => setLb(Math.min(p, st.pages.length - 1))} className="inline-flex shrink-0 items-center gap-1 text-accent hover:underline"><Maximize2 size={12} />{t("Open larger", "크게 보기")}</button>
        </div>
      </div>
      <Lightbox shots={st.pages.map((s) => ({ ...s, caption: `${pick(st.key)}: ${pick(pageName(s))}` }))} index={lb} onClose={() => setLb(null)} onIndex={(i) => { setLb(i); setP(i); }} />
    </div>
  );
}

const testing = [
  { problem: { en: "Users had trouble finding the button to create a post.", ko: "글쓰기 버튼을 찾기 어려워했습니다." },
    change: { en: "We made Create Post more visible and moved it next to the forum search.", ko: "Create Post 버튼을 더 눈에 띄게 만들고, 포럼 검색창 옆으로 옮겼습니다." } },
  { problem: { en: "Social workers we tested with suggested an About page, so the site would feel more credible.", ko: "테스트에 참여한 사회복지사분들이 사이트가 더 신뢰감 있게 보이도록 About 페이지를 제안했습니다." },
    change: { en: "We added an About page and made MOMS Group and its mission more prominent on the home page.", ko: "About 페이지를 추가하고, 홈 화면에서 MOMS Group과 미션이 더 잘 보이게 했습니다." } },
  { problem: { en: "A separate “add resources to the website” feature confused people.", ko: "따로 있던 ‘웹사이트에 자료 추가하기’ 기능을 헷갈려 했습니다." },
    change: { en: "We removed it and let people share resources through the forum instead.", ko: "이 기능을 없애고, 자료는 포럼에서 공유하도록 바꿨습니다." } },
];

export function Moms() {
  const { t, p } = useT();
  const [lb, setLb] = useState<number | null>(null);
  return (
    <Section id="moms" tone="wash" title={t("MOMS Group: designing with users, then building it", "MOMS Group: 사용자와 함께 설계하고, 직접 구현하기")}
      sub={<span className="flex flex-wrap items-center gap-2"><Status kind="existing">{t("Team project", "팀 프로젝트")}</Status>{t("Web · September–December 2024", "웹 · 2024년 9월–12월")}</span>}>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <button type="button" onClick={() => setLb(0)} aria-label={t("Enlarge: the finished MOMS Group website", "크게 보기: 완성된 MOMS Group 웹사이트")} className="mx-auto block w-full max-w-xl">
          <LaptopFrame><Image src={moms.finalHome.src} alt={moms.finalHome.alt} width={moms.finalHome.w} height={moms.finalHome.h} sizes="(min-width:1024px) 640px, 100vw" className="h-auto w-full" /></LaptopFrame>
        </button>
        <div>
          <Prose>
            <p>{t("MOMS (Mothers of Murdered Sons) Group is a support group in Clairton, Pennsylvania, for and by mothers who have lost children to gun violence. For a university course, our team designed and built them a website with information about the group, a peer-support forum and resources.",
              "MOMS(Mothers of Murdered Sons) Group은 펜실베이니아주 클레어턴에서 총기 폭력으로 자녀를 잃은 어머니들이 서로를 지지하기 위해 만든 모임입니다. 대학 수업 프로젝트로 저희 팀이 이 모임을 위한 웹사이트를 디자인하고 개발했습니다. 단체 소개, 서로 도움을 주고받는 포럼, 그리고 지원 정보를 담았습니다.")}</p>
            <p>{t("Most of the wireframe design was led by my teammate, who studied design. I worked closely with her throughout the process, sharing ideas, discussing improvements, and bringing feedback from user testing into our design discussions. I then took responsibility for implementing the website's frontend.",
              "와이어프레임 디자인은 디자인을 전공한 팀원이 대부분 주도했습니다. 저는 과정 내내 함께 아이디어를 내고 개선점을 논의했고, 사용자 테스트에서 받은 피드백을 디자인 논의에 가져왔습니다. 그리고 웹사이트 프론트엔드 구현을 맡았습니다.")}</p>
          </Prose>
          <div className="mt-6"><RepoLink href={MOMS_REPO} /></div>
        </div>
      </div>

      <div className="mt-16 grid items-start gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Label>{t("Before designing anything", "디자인을 시작하기 전에")}</Label>
          <p className="mt-2 text-lg font-semibold">{t("We looked at what already existed", "이미 있는 것들부터 살펴봤습니다")}</p>
          <Prose className="mt-3 text-base">
            <p>{t("We wanted to know why the group needed its own site at all, so we compared existing resources on things like a community forum, resources sorted by state, and pages honoring each member's legacy. What we took away:",
              "이 모임에 왜 별도의 사이트가 필요한지부터 알고 싶었습니다. 그래서 커뮤니티 포럼, 주(州)별 지원 정보, 한 사람 한 사람을 기리는 페이지 같은 기준으로 기존 서비스들을 비교했습니다. 정리하면 이렇습니다.")}</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>{t("Most lacked a space where mothers could ask their own questions and talk to each other.", "어머니들이 직접 질문하고 서로 이야기를 나눌 공간이 대부분 없었습니다.")}</li>
              <li>{t("They often felt impersonal and didn't honor individual stories.", "한 사람 한 사람의 이야기를 담기보다는 사무적인 느낌이 강했습니다.")}</li>
              <li>{t("Facebook wasn't really tailored to what MOMS Group needed.", "Facebook은 MOMS Group에 꼭 맞는 공간이 아니었습니다.")}</li>
              <li>{t("Resources were too general for the group's specific situation.", "지원 정보가 너무 일반적이라 이 모임의 상황에는 잘 맞지 않았습니다.")}</li>
            </ul>
          </Prose>
        </div>
        <figure>
          <button type="button" onClick={() => setLb(1)} aria-label={`${t("Enlarge", "크게 보기")}: ${moms.competitive.alt}`} className="block w-full overflow-hidden rounded-xl border border-line bg-white">
            <Image src={moms.competitive.src} alt={moms.competitive.alt} width={moms.competitive.w} height={moms.competitive.h} sizes="(min-width:1024px) 640px, 100vw" className="h-auto w-full" />
          </button>
          <figcaption className="mt-2 text-xs text-mute">{t("Our competitive analysis, from the team presentation.", "팀 발표 자료에 넣었던 경쟁 분석표입니다.")}</figcaption>
        </figure>
      </div>

      <div className="mt-16">
        <Label>{t("How the design evolved", "디자인이 발전한 과정")}</Label>
        <p className="mt-2 text-lg font-semibold">{t("From sketches to a working website", "스케치에서 실제 웹사이트까지")}</p>
        <p className="mt-1 max-w-3xl text-mute">{t("This was a team effort: my teammate led the wireframes and I gave feedback along the way, then I built the final step. Click through each stage and switch pages.",
          "팀이 함께 만든 결과물입니다. 와이어프레임은 팀원이 주도했고 저는 단계마다 의견을 보탰으며, 마지막 단계인 구현을 맡았습니다. 단계와 페이지를 바꿔 가며 살펴보세요.")}</p>
        <div className="mt-5"><Fidelity /></div>
      </div>

      <div className="mt-16">
        <Label>{t("User testing", "사용자 테스트")}</Label>
        <p className="mt-2 text-lg font-semibold">{t("What we heard, and what we changed", "들은 것, 그리고 바꾼 것")}</p>
        <p className="mt-1 max-w-3xl text-mute">{t("As a team, we ran eight user tests with people from different user groups. Everyone liked the calm, uplifting tone, and most actions felt clear. These three things didn't:",
          "팀으로 여러 사용자 그룹의 참가자들과 8번의 사용자 테스트를 진행했습니다. 모두 차분하고 따뜻한 분위기를 좋아했고 대부분의 기능도 어렵지 않게 썼지만, 아래 세 가지는 달랐습니다.")}</p>
        <ol className="mt-5 space-y-3">
          {testing.map((x, i) => (
            <li key={i} className="grid gap-3 rounded-xl border border-line bg-white p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:p-5">
              <div><p className="text-xs font-medium text-mute">{t("What we heard", "들은 것")}</p><p className="mt-1 text-ink/85">{p(x.problem)}</p></div>
              <ArrowRight className="hidden text-accent sm:block" aria-hidden />
              <div><p className="text-xs font-medium text-accent">{t("What we changed", "바꾼 것")}</p><p className="mt-1">{p(x.change)}</p></div>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-xl border border-line bg-white p-5 sm:p-6">
          <p className="flex items-center gap-2 text-sm font-semibold"><MessagesSquare size={16} className="shrink-0 text-accent" aria-hidden />{t("The About page took a conversation", "About 페이지는 대화 끝에 생겼습니다")}</p>
          <Prose className="mt-3 text-base">
            <p>{t("Tina Ford, who founded MOMS Group, was clear from the start that she didn't want the site to feel like a donation page or like it was promoting the group. What mattered most to her was the resources.",
              "MOMS Group을 만든 Tina Ford는 처음부터 사이트가 기부 페이지처럼 보이거나 단체를 홍보하는 느낌이 나지 않기를 바랐습니다. 무엇보다 중요한 건 지원 정보라고 했습니다.")}</p>
            <p>{t("Then, in user testing, social workers told us an About page would make the site feel more credible. Both points were fair. As a team we talked it through, and explained to Tina that introducing the group's mission could build trust without taking attention away from the community. She agreed, and we added the About page you can see in the high-fidelity designs above.",
              "그런데 사용자 테스트에서 사회복지사분들이 About 페이지가 있으면 사이트가 더 믿음직해 보일 것 같다고 했습니다. 두 의견 모두 일리가 있었습니다. 팀에서 충분히 이야기를 나눈 뒤, 단체의 미션을 소개하는 것이 커뮤니티에서 시선을 빼앗지 않으면서도 신뢰를 줄 수 있다고 Tina에게 설명했습니다. Tina도 공감해 주었고, 그렇게 위의 Hi-fi 디자인에 보이는 About 페이지를 추가했습니다.")}</p>
          </Prose>
        </div>
      </div>
      <Lightbox shots={[{ ...moms.finalHome, caption: t("The finished website", "완성된 웹사이트") }, { ...moms.competitive, caption: t("Competitive analysis", "경쟁 분석") }]} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </Section>
  );
}
