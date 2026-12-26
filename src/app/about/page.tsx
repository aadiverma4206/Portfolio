import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { TopBar } from "@/components/chrome/top-bar";
import { Contact } from "@/components/contact";
import { FooterDetails } from "@/components/footer-details";
import { AboutPortrait } from "@/components/about-portrait";
import { Annotation } from "@/components/doodle/annotation";
import { Doodle } from "@/components/doodle/doodle";
import { DrawOnView } from "@/components/doodle/draw-on-view";
import { Icon } from "@/components/doodle/icon";
import { education, site, stack } from "@/content/site";
import { BeliefNotes, EducationNotebook } from "@/components/about-notes";

export const metadata: Metadata = { title: "About", description: `About ${site.name}` };

const NOW = [
  { text: "Open to Full Stack, Flutter, React & .NET Core roles", done: true },
  { text: "Shipping live web & mobile apps at Botivate Services LLP", done: true },
  { text: "Completing M.Sc. in Information Technology at PRSU", done: true },
  { text: "Building secure REST APIs & role-based systems", done: true },
  { text: "Drinking too much chai", done: false },
];
const BELIEFS = [
  { doodle: "pencil" as const, title: "Clean architecture", body: "Clear role-based access, predictable APIs, and schemas that scale." },
  { doodle: "spark" as const, title: "Fast and responsive", body: "Whether Flutter mobile or React web, performance comes first." },
  { doodle: "cup" as const, title: "Ship real products", body: "From NIC Raipur to PlayStore and App Store, software belongs in users' hands." },
];

export default function About() {
  return (
    <main>
      <TopBar site={site} />
      <section className="px-5 pt-28 md:px-8 md:pt-36">
        <div className="mx-auto grid max-w-[1180px] gap-14 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="font-hand fade-in text-[28px] text-cobalt">a bit more about me...</p>
            <h1 className="mt-2 text-[clamp(36px,6vw,92px)] font-medium leading-[0.94] tracking-[-0.045em] sm:text-[clamp(44px,6vw,92px)]">
              <span className="rise-line">
                <span style={{ "--delay": "80ms" } as CSSProperties}>Developer by trade,</span>
              </span>
              <span className="rise-line">
                <span style={{ "--delay": "180ms" } as CSSProperties}>doodler by nature.</span>
              </span>
            </h1>
            <div className="fade-up mt-8 max-w-[52ch] space-y-5 text-[18px] leading-relaxed text-ink-2" style={{ "--delay": "380ms" } as CSSProperties}>
              <p>
                I&apos;m {site.fullName}, a full-stack developer from {site.location} pursuing an M.Sc. in Information
                Technology at PRSU. With 2 years of hands-on experience across government and private organizations, I&apos;ve
                shipped production web and mobile apps at Botivate Services LLP, NIC State Centre Mantralay, Raipur C.G., and Adyant
                Softech.
              </p>
              <p>
                My everyday stack spans ASP.NET Core MVC, Flutter, React.js, Angular, Node.js, and Express.js, backed by
                MySQL, PostgreSQL, Firebase, and Supabase—building secure REST APIs, role-based systems, and scalable
                applications.
              </p>
            </div>
            <div className="fade-up mt-8 flex flex-wrap gap-3 sm:mt-9" style={{ "--delay": "480ms" } as CSSProperties}>
              <a
                href={site.calUrl}
                target={site.calUrl.startsWith("mailto:") ? undefined : "_blank"}
                rel={site.calUrl.startsWith("mailto:") ? undefined : "noreferrer"}
                className="press inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] text-paper hover:bg-ink-2"
              >
                <Icon name="calendar" className="h-4 w-4 text-paper/85" />
                Book a call
                <Icon name="arrow-up-right" className="h-4 w-4 text-paper/75" />
              </a>
              <Link href="/#work" className="press rounded-full border border-ink/15 px-5 py-3 text-[15px] hover:border-ink/40">
                See work
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[420px]">
            <Annotation arrow="down-left" delay={1600} rotate={5} className="absolute right-0 -top-16 hidden md:flex lg:-right-6" arrowFirst arrowClassName="h-14 w-14 mt-4">
              still me
            </Annotation>
            <AboutPortrait />
          </div>
        </div>
      </section>

      <section className="px-5 py-32 md:px-8">
        <div className="mx-auto grid max-w-[1180px] gap-16 md:grid-cols-2">
          <div>
            <h2 className="relative inline-block text-[clamp(30px,3.4vw,48px)] font-medium tracking-[-0.035em]">
              What I&apos;m up to now
              <DrawOnView className="absolute -bottom-2 left-0 h-3 w-full text-cobalt" d="M2 8 C 40 2 90 10 150 5 S 230 3 238 7" viewBox="0 0 240 12" />
            </h2>
            <ul className="mt-8 space-y-4">
              {NOW.map((n) => (
                <li key={n.text} className="flex items-start gap-3 text-[18px] text-ink-2">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0 text-ink" fill="none" aria-hidden>
                    <path d="M4 5 C 9 4 15 4 20 5 C 20 10 20 15 19 20 C 14 20 9 20 4 19 C 4 14 4 9 4 5 Z" stroke="currentColor" strokeWidth="1.6" filter="url(#wobble)" />
                    {n.done && <path d="M8 12 L11 15 L17 8" stroke="#2B3BE6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}
                  </svg>
                  {n.text}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="relative inline-block text-[clamp(30px,3.4vw,48px)] font-medium tracking-[-0.035em]">
              My toolbox
              <span className="font-hand ml-2.5 inline-block rotate-[-6deg] text-[20px] font-normal tracking-normal text-cobalt sm:absolute sm:-right-4 sm:-top-5 sm:ml-0 sm:translate-x-full sm:text-[22px]">
                (well-worn)
              </span>
            </h2>
            <dl className="mt-8 flex flex-col gap-5">
              {stack.map((g) => (
                <div key={g.label} className="grid grid-cols-1 items-baseline gap-1.5 sm:grid-cols-[120px_1fr] sm:gap-4">
                  <dt className={`font-mono text-[11px] tracking-[0.2em] uppercase ${g.exploring ? "text-cobalt" : "text-ink-3"}`}>{g.label}</dt>
                  <dd className="flex flex-wrap gap-x-1 gap-y-1.5 text-[16px] leading-snug">
                    {g.items.map((t, i) => (
                      <span key={t} className={g.exploring ? "text-cobalt" : "text-ink"}>
                        <span className={g.exploring ? "border-b border-dashed border-cobalt/60" : ""}>{t}</span>
                        {i < g.items.length - 1 && <span className="font-hand px-1 text-ink-3">·</span>}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="font-hand mt-6 text-[20px] text-ink-3">dashed = still learning</p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-32 md:px-8">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-14 flex flex-col items-center text-center">
            <Doodle name="pencil" className="h-12 w-12 text-ink" boil />
            <h2 className="mt-4 text-[clamp(36px,4.6vw,64px)] font-medium leading-[0.95] tracking-[-0.04em]">Education &amp; certificates</h2>
            <p className="font-hand mt-2 text-[26px] text-cobalt">the homework years</p>
          </div>
          <EducationNotebook education={education} />
        </div>
      </section>

      <section className="px-5 pb-36 md:px-8">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-16 flex flex-col items-center text-center">
            <Doodle name="spark" className="h-12 w-12 text-ink" boil />
            <h2 className="mt-4 text-[clamp(36px,4.6vw,64px)] font-medium leading-[0.95] tracking-[-0.04em]">Things I believe</h2>
            <p className="font-hand mt-2 text-[26px] text-cobalt">stuck on the wall above my desk</p>
          </div>
          <BeliefNotes beliefs={BELIEFS} />
        </div>
      </section>
      <Contact site={site}>
        <FooterDetails />
      </Contact>
    </main>
  );
}
