"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Lightbulb, Maximize2, ChevronLeft, ChevronRight, MessagesSquare } from "lucide-react";
import { Section, Tag, Flow, Label, Status, Prose, LaptopFrame, BrowserFrame, PhoneFrame, SourceLink } from "./ui";
import Lightbox from "./Lightbox";
import { nlShots, moms, MOMS_REPO, NOTELEARNING_REPO, type Shot } from "@/lib/content";

/* ---------- NoteLearning ---------- */

const nlSteps = [
  { title: "Sign in", shot: nlShots.signin, body: "Every student has their own account, so their notes stay theirs. I used Firebase Authentication for sign-up and login." },
  { title: "Your notes", shot: nlShots.home, body: "The home screen lists your notebooks with their dates. You can search them, and bookmarked ones show up under the Bookmark tab. The mic button starts a new note." },
  { title: "Organize with tabs", shot: nlShots.tab, body: "Besides the home tab, you can add your own notebook tabs, for example one per subject." },
  { title: "Record the lesson", shot: nlShots.record, body: "I used Android's SpeechRecognizer to turn speech into text as the teacher talks, so you don't have to type everything yourself." },
  { title: "Fix the transcript", shot: nlShots.transcript, body: "Speech recognition isn't perfect, so I made the transcript editable before you save it as a note." },
  { title: "Get a summary", shot: nlShots.summary, body: "GPT-3.5 Turbo turns a saved note into a shorter summary you can review later." },
  { title: "Vocabulary list", shot: nlShots.vocab, body: "GPT-3.5 Turbo can also pull vocabulary out of a note into a list for review. This screenshot shows the list before any words were added." },
];

/** Large selected screenshot, selectable thumbnails, back/next, a caption and a lightbox. Nothing is cropped. */
function PhoneGallery() {
  const [i, setI] = useState(0); const [lb, setLb] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const n = nlSteps.length; const s = nlSteps[i]; const go = (k: number) => setI((k + n) % n);
  return (
    <div className="rounded-2xl border border-line bg-wash/70 p-3 sm:p-5">
      <div className="grid items-start gap-6 md:grid-cols-[minmax(0,280px)_1fr] md:gap-10">
        <div className="mx-auto w-full max-w-[220px] md:max-w-[280px]">
          <PhoneFrame>
            <button type="button" onClick={() => setLb(i)} aria-label={`Enlarge: ${s.shot.alt}`} className="group relative block w-full">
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
          <p className="mt-1 text-xl font-semibold">{s.title}</p>
          <p className="mt-2 min-h-[4.5rem] leading-relaxed text-ink/85" aria-live="polite">{s.body}</p>
          <div className="mt-4 flex items-center gap-2">
            <button type="button" onClick={() => go(i - 1)} className="inline-flex items-center gap-1 rounded-md border border-line bg-white px-3 py-1.5 text-sm hover:border-accent"><ChevronLeft size={15} />Back</button>
            <button type="button" onClick={() => go(i + 1)} className="inline-flex items-center gap-1 rounded-md bg-ink px-3 py-1.5 text-sm text-white hover:bg-ink/90">Next<ChevronRight size={15} /></button>
          </div>
          <ol className="mt-6 grid grid-cols-7 gap-1.5 sm:gap-2" aria-label="NoteLearning screenshots">
            {nlSteps.map((x, k) => (
              <li key={k}>
                <button type="button" onClick={() => setI(k)} aria-current={k === i ? "true" : undefined} aria-label={`${k + 1}. ${x.title}`}
                  className={`block w-full overflow-hidden rounded-md border-2 bg-white transition ${k === i ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"}`}>
                  <span className="relative block aspect-[720/1760] w-full"><Image src={x.shot.src} alt="" fill sizes="64px" className="object-contain" /></span>
                </button>
                <span className={`mt-1 hidden text-center text-[11px] leading-tight lg:block ${k === i ? "font-medium text-ink" : "text-mute"}`}>{x.title}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Lightbox shots={nlSteps.map((x) => ({ ...x.shot, caption: x.title }))} index={lb} onClose={() => setLb(null)} onIndex={(k) => { setLb(k); setI(k); }} />
    </div>
  );
}

const nlFeatures = [
  "Live speech-to-text while the teacher talks",
  "Editable transcripts you can save as notes",
  "A home tab plus your own notebook tabs",
  "Search and bookmarks",
  "GPT-3.5 Turbo summaries and vocabulary lists",
];

export function NoteLearning() {
  return (
    <Section id="notelearning" title="NoteLearning: an Android app I built for my own classes"
      sub={<span className="flex flex-wrap items-center gap-2"><Status kind="solo">Built independently</Status>Android · June–November 2023</span>}>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Prose>
            <p>When I was in eleventh grade, my high school didn&apos;t use textbooks for some subjects, including English and Physics. Our teachers shared slideshows instead, but taking notes was still a big part of class. I often felt like I was spending more time writing things down than actually listening to what the teacher was saying.</p>
            <p>That gave me an idea: what if an app could capture my notes automatically, so I could spend more time paying attention to the lesson?</p>
            <p>I built NoteLearning for students at my school, and I ended up using it myself. It worked well for my own note-taking, and I shared it with a few friends. Unfortunately, the cost of running the AI features through API tokens made it hard to give it out more widely.</p>
          </Prose>
          <div className="mt-6"><RepoLink href={NOTELEARNING_REPO} /></div>
        </div>
        <div className="self-start rounded-xl border border-line bg-white p-5">
          <Label>What it does</Label>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink/85">{nlFeatures.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="mt-5"><Label>How it&apos;s built</Label></div>
          <p className="mt-2 text-sm leading-relaxed text-ink/85">I designed and wrote the whole app myself in Java with the Android SDK and AndroidX. There&apos;s no custom backend: the app talks directly to Firebase Authentication for accounts, Firebase Realtime Database for notes (stored under each user&apos;s ID), and the OpenAI Chat Completions API (GPT-3.5 Turbo) for summaries and vocabulary.</p>
          <div className="mt-4"><Flow nodes={[{ t: "Record" }, { t: "SpeechRecognizer" }, { t: "Edit" }, { t: "GPT-3.5 Turbo" }, { t: "Firebase Realtime Database" }]} /></div>
          <p className="mt-4 flex gap-2 rounded-md bg-wash p-3 text-sm leading-relaxed text-mute"><Lightbulb size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />Looking back: the app called OpenAI directly from the phone, which meant the API key lived inside the app. If I built it again, I&apos;d put that call behind a small server.</p>
          <div className="mt-4 flex flex-wrap gap-1.5">{["Java", "Android SDK", "AndroidX", "Android SpeechRecognizer", "OpenAI Chat Completions API", "GPT-3.5 Turbo", "Firebase Authentication", "Firebase Realtime Database"].map((x) => <Tag key={x}>{x}</Tag>)}</div>
        </div>
      </div>
      <div className="mt-12">
        <p className="text-lg font-semibold">Walk through the app</p>
        <p className="mt-1 text-mute">Real screenshots from my phone. Pick a thumbnail or use Back and Next.</p>
        <div className="mt-4"><PhoneGallery /></div>
      </div>
    </Section>
  );
}

/** Same style and placement for both app repos. With no sanitized URL yet, a clear placeholder instead of a link. */
function RepoLink({ href }: { href: string | null }) {
  if (href) return <SourceLink href={href} />;
  return <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-line bg-white/60 px-3 py-2 text-sm text-mute">Source code link coming soon</span>;
}

/* ---------- MOMS Group ---------- */

const stages = [
  { key: "Low fidelity", note: "Black-and-white layouts so we could agree on structure first: what goes on the home page, and how the forum works.", pages: [moms.lofiHome, moms.lofiForum] },
  { key: "Mid fidelity", note: "Real photos and a calm, uplifting visual style, which is what our client wanted. There was no About page yet.", pages: [moms.midfiHome, moms.midfiForum] },
  { key: "High fidelity", note: "The final design after user testing: a new About page, the mission moved up on the home page, and a clearer Create Post button.", pages: [moms.hifiHome, moms.hifiForum, moms.hifiAbout] },
  { key: "Final website", note: "The website I coded from those designs, with HTML, CSS, JavaScript and Bootstrap. These are screenshots of the code in the GitHub repo, running in a browser.", pages: [moms.finalHome, moms.finalForum] },
];
const pageName = (s: Shot) => /forum/.test(s.src) ? "Forum" : /about/.test(s.src) ? "About" : "Home";

function Fidelity() {
  const [k, setK] = useState(0); const [p, setP] = useState(0); const [lb, setLb] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const st = stages[k]; const page = st.pages[Math.min(p, st.pages.length - 1)];
  return (
    <div className="rounded-2xl border border-line bg-white/70 p-3 sm:p-5">
      <div role="tablist" aria-label="Design stage" className="flex flex-wrap items-center gap-1 sm:gap-2">
        {stages.map((s, i) => (
          <div key={s.key} className="flex items-center">
            <button type="button" role="tab" aria-selected={i === k} onClick={() => { setK(i); setP(0); }}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${i === k ? "bg-ink text-white" : "text-mute hover:bg-wash hover:text-ink"}`}>{s.key}</button>
            {i < stages.length - 1 && <ArrowRight size={14} className="mx-0.5 text-mute" aria-hidden />}
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink/85">{st.note}</p>
      <div className="mt-3 flex gap-1.5">
        {st.pages.map((s, i) => <button key={s.src} type="button" onClick={() => setP(i)} aria-pressed={i === p} className={`rounded-md border px-2.5 py-1 text-xs font-medium ${i === p ? "border-accent bg-accent/10 text-accent" : "border-line text-mute hover:text-ink"}`}>{pageName(s)}</button>)}
      </div>
      <div className="mx-auto mt-3 max-w-3xl">
        <BrowserFrame label={`${st.key} · ${pageName(page)}`}>
          <div className="relative max-h-[70vh] overflow-y-auto" tabIndex={0} aria-label={`${page.alt}. Scroll to see the whole page.`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={page.src} {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.18 } })}>
                <Image src={page.src} alt={page.alt} width={page.w} height={page.h} sizes="(min-width:800px) 768px, 100vw" className="h-auto w-full" />
              </motion.div>
            </AnimatePresence>
          </div>
        </BrowserFrame>
        <div className="mt-2 flex items-center justify-between text-xs text-mute">
          <span>{page.h > page.w * 1.1 ? "Scroll inside the frame to see the full page." : " "}</span>
          <button type="button" onClick={() => setLb(Math.min(p, st.pages.length - 1))} className="inline-flex items-center gap-1 text-accent hover:underline"><Maximize2 size={12} />Open larger</button>
        </div>
      </div>
      <Lightbox shots={st.pages.map((s) => ({ ...s, caption: `${st.key}: ${pageName(s)}` }))} index={lb} onClose={() => setLb(null)} onIndex={(i) => { setLb(i); setP(i); }} />
    </div>
  );
}

const testing = [
  { problem: "Users had trouble finding the button to create a post.", change: "We made Create Post more visible and moved it next to the forum search." },
  { problem: "Social workers we tested with suggested an About page, so the site would feel more credible.", change: "We added an About page and made MOMS Group and its mission more prominent on the home page." },
  { problem: "A separate “add resources to the website” feature confused people.", change: "We removed it and let people share resources through the forum instead." },
];

export function Moms() {
  const [lb, setLb] = useState<number | null>(null);
  return (
    <Section id="moms" tone="wash" title="MOMS Group: designing with users, then building it"
      sub={<span className="flex flex-wrap items-center gap-2"><Status kind="existing">Team project</Status>Web · September–December 2024</span>}>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <button type="button" onClick={() => setLb(0)} aria-label="Enlarge: the finished MOMS Group website" className="mx-auto block w-full max-w-xl">
          <LaptopFrame><Image src={moms.finalHome.src} alt={moms.finalHome.alt} width={moms.finalHome.w} height={moms.finalHome.h} sizes="(min-width:1024px) 640px, 100vw" className="h-auto w-full" /></LaptopFrame>
        </button>
        <div>
        <Prose>
          <p>MOMS (Mothers of Murdered Sons) Group is a support group in Clairton, Pennsylvania, for and by mothers who have lost children to gun violence. For a university course, our team designed and built them a website with information about the group, a peer-support forum and resources.</p>
          <p>Most of the wireframe design was led by my teammate, who studied design. I worked closely with her throughout the process, sharing ideas, discussing improvements, and bringing feedback from user testing into our design discussions. I then took responsibility for implementing the website&apos;s frontend.</p>
        </Prose>
        <div className="mt-6"><RepoLink href={MOMS_REPO} /></div>
        </div>
      </div>

      <div className="mt-16 grid items-start gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Label>Before designing anything</Label>
          <p className="mt-2 text-lg font-semibold">We looked at what already existed</p>
          <Prose className="mt-3 text-base">
            <p>We wanted to know why the group needed its own site at all, so we compared existing resources on things like a community forum, resources sorted by state, and pages honoring each member&apos;s legacy. What we took away:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Most lacked a space where mothers could ask their own questions and talk to each other.</li>
              <li>They often felt impersonal and didn&apos;t honor individual stories.</li>
              <li>Facebook wasn&apos;t really tailored to what MOMS Group needed.</li>
              <li>Resources were too general for the group&apos;s specific situation.</li>
            </ul>
          </Prose>
        </div>
        <figure>
          <button type="button" onClick={() => setLb(1)} aria-label={`Enlarge: ${moms.competitive.alt}`} className="block w-full overflow-hidden rounded-xl border border-line bg-white">
            <Image src={moms.competitive.src} alt={moms.competitive.alt} width={moms.competitive.w} height={moms.competitive.h} sizes="(min-width:1024px) 640px, 100vw" className="h-auto w-full" />
          </button>
          <figcaption className="mt-2 text-xs text-mute">Our competitive analysis, from the team presentation.</figcaption>
        </figure>
      </div>

      <div className="mt-16">
        <Label>How the design evolved</Label>
        <p className="mt-2 text-lg font-semibold">From sketches to a working website</p>
        <p className="mt-1 max-w-3xl text-mute">This was a team effort: my teammate led the wireframes and I gave feedback along the way, then I built the final step. Click through each stage and switch pages.</p>
        <div className="mt-5"><Fidelity /></div>
      </div>

      <div className="mt-16">
        <Label>User testing</Label>
        <p className="mt-2 text-lg font-semibold">What we heard, and what we changed</p>
        <p className="mt-1 max-w-3xl text-mute">As a team, we ran eight user tests with people from different user groups. Everyone liked the calm, uplifting tone, and most actions felt clear. These three things didn&apos;t:</p>
        <ol className="mt-5 space-y-3">
          {testing.map((t, i) => (
            <li key={i} className="grid gap-3 rounded-xl border border-line bg-white p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:p-5">
              <div><p className="text-xs font-medium text-mute">What we heard</p><p className="mt-1 text-ink/85">{t.problem}</p></div>
              <ArrowRight className="hidden text-accent sm:block" aria-hidden />
              <div><p className="text-xs font-medium text-accent">What we changed</p><p className="mt-1">{t.change}</p></div>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-xl border border-line bg-white p-5 sm:p-6">
          <p className="flex items-center gap-2 text-sm font-semibold"><MessagesSquare size={16} className="text-accent" aria-hidden />The About page took a conversation</p>
          <Prose className="mt-3 text-base">
            <p>Our client, Tina Ford, was clear from the start that she didn&apos;t want the site to feel like a donation page or like it was promoting the group. What mattered most to her was the resources.</p>
            <p>Then, in user testing, social workers told us an About page would make the site feel more credible. Both points were fair. As a team we talked it through, and explained to Tina that introducing the group&apos;s mission could build trust without taking attention away from the community. She agreed, and we added the About page you can see in the high-fidelity designs above.</p>
          </Prose>
        </div>
      </div>
      <Lightbox shots={[{ ...moms.finalHome, caption: "The finished website" }, { ...moms.competitive, caption: "Competitive analysis" }]} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
    </Section>
  );
}
