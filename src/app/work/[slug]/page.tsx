import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { projects, site } from "@/content/site";
import { TopBar } from "@/components/chrome/top-bar";
import { Cover } from "@/components/work/cover";
import { DrawOnView } from "@/components/doodle/draw-on-view";
import { Icon } from "@/components/doodle/icon";
import { Contact } from "@/components/contact";
import { FooterDetails } from "@/components/footer-details";

/** Pages are prerendered per slug; blocking keeps the cover morph in one commit. */
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.blurb } : {};
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <main>
      <TopBar site={site} />
      <article className="px-5 pt-28 md:px-8 md:pt-32">
        <div className="mx-auto max-w-[1180px]">
          <Link href="/#work" className="press inline-flex items-center gap-2 text-sm text-ink-2 hover:text-ink">
            <Icon name="arrow-left" className="h-4 w-4" />
            All work
          </Link>

          <header className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div>
              <p className="fade-up font-mono text-xs tracking-[0.2em] text-ink-3">
                {p.kind.toUpperCase()}
                {p.year ? ` · ${p.year}` : ""}
              </p>
              <h1 className="mt-4 text-[clamp(36px,8vw,128px)] font-medium leading-[0.9] tracking-[-0.05em] sm:text-[clamp(52px,8vw,128px)]">
                <span className="rise-line">
                  <span style={{ "--delay": "60ms" } as React.CSSProperties}>{p.title}</span>
                </span>
              </h1>
            </div>
            <p className="fade-up text-[19px] leading-relaxed text-ink-2" style={{ "--delay": "180ms" } as React.CSSProperties}>
              {p.blurb}
            </p>
          </header>

          <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">
            <div className="mt-12 overflow-hidden rounded-[var(--radius-card)]">
              <Cover project={p} big className="aspect-[4/3] w-full md:aspect-[16/8]" />
            </div>
          </ViewTransition>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-y border-ink/10 py-6 sm:grid-cols-2 md:grid-cols-4 md:py-8">
            <div>
              <dt className="font-mono text-[11px] tracking-[0.2em] text-ink-3">ROLE</dt>
              <dd className="mt-2 text-[15px]">{p.role}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-[11px] tracking-[0.2em] text-ink-3">STACK</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <span key={t} className="rounded-full bg-paper-2 px-2.5 py-1 text-[13px]">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.2em] text-ink-3">LINKS</dt>
              <dd className="mt-2 flex flex-col gap-1 text-[15px]">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="squiggle inline-flex w-fit items-center gap-1.5">
                    <Icon name="globe" className="h-4 w-4 text-ink-2" />
                    Live site
                    <Icon name="arrow-up-right" className="h-3.5 w-3.5 text-ink-3" />
                  </a>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" className="squiggle inline-flex w-fit items-center gap-1.5">
                    <Icon name="github" className="h-4 w-4 text-ink-2" />
                    Code on GitHub
                    <Icon name="arrow-up-right" className="h-3.5 w-3.5 text-ink-3" />
                  </a>
                )}
              </dd>
            </div>
          </dl>

          <p className="mt-16 max-w-[60ch] text-[clamp(22px,2.2vw,30px)] leading-snug tracking-[-0.015em]">{p.description}</p>

          <div className="mt-24 flex flex-col gap-24">
            {p.sections.map((s, n) => (
              <section key={s.heading} className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
                <div>
                  <p className="font-mono text-xs tracking-[0.2em] text-ink-3">{String(n + 1).padStart(2, "0")}</p>
                  <h2 className="relative mt-2 inline-block text-[clamp(28px,3vw,40px)] font-medium tracking-[-0.03em]">
                    {s.heading}
                    <DrawOnView className="absolute -bottom-2 left-0 h-3 w-full text-cobalt" d="M2 8 C 40 2 90 10 150 5 S 230 3 238 7" viewBox="0 0 240 12" />
                  </h2>
                </div>
                <div>
                  <p className="text-[19px] leading-relaxed text-ink-2">{s.body}</p>
                  {/* TODO: drop more screenshots / clips of this step here */}
                </div>
              </section>
            ))}
          </div>

          <Link
            href={`/work/${next.slug}`}
            data-cursor="next case"
            className="group mt-32 grid items-center gap-6 rounded-[var(--radius-card)] bg-paper-2 p-4 md:grid-cols-[1fr_280px] md:p-6"
          >
            <div className="p-2 md:p-4">
              <p className="font-hand inline-flex items-center gap-1.5 text-[24px] text-cobalt">
                next up
                <Icon name="arrow-right" className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1" strokeWidth={2.2} />
              </p>
              <p className="mt-1 text-[clamp(36px,5vw,72px)] font-medium leading-none tracking-[-0.045em]">{next.title}</p>
            </div>
            <ViewTransition name={`cover-${next.slug}`} share="morph" default="none">
              <div className="overflow-hidden rounded-[20px]">
                <Cover project={next} className="aspect-[4/3] w-full transition-transform duration-500 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.04]" />
              </div>
            </ViewTransition>
          </Link>
        </div>
      </article>
      <Contact site={site}>
        <FooterDetails />
      </Contact>
    </main>
  );
}
