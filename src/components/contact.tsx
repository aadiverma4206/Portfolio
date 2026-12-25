"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Avatar } from "@/components/avatar/avatar";
import { useAvatar } from "@/components/avatar/store";
import { useSound } from "@/components/providers/sound";
import type { Job, SiteInfo } from "@/content/site";

export function Contact({ site, jobs }: { site: Pick<SiteInfo, "name" | "email" | "socials">; jobs: Job[] }) {
  const config = useAvatar();
  const [copied, setCopied] = useState(false);
  const { play } = useSound();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      play("pop");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden px-5 pb-36 pt-28 md:px-8">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
        <div className="relative h-40 w-40 overflow-hidden rounded-full bg-paper-2">
          <Avatar config={{ ...config, item: "chai" }} viewBox="50 30 320 320" className="h-full w-full" />
        </div>
        <h2 className="mt-8 max-w-[15ch] text-[clamp(40px,6vw,92px)] font-medium leading-[0.92] tracking-[-0.045em]">
          Got an idea? Let&apos;s make it <span className="font-hand tracking-normal text-cobalt">a little more human.</span>
        </h2>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={copy}
            data-cursor="copy"
            className="press relative max-w-full rounded-full bg-ink px-6 py-3.5 text-[16px] text-paper hover:bg-ink-2"
          >
            <span className="break-all">{site.email}</span>
            <AnimatePresence>
              {copied && (
                <motion.span
                  initial={{ opacity: 0, y: 6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
                  className="font-hand absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[24px] text-cobalt"
                >
                  copied! ✓
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <a href={`mailto:${site.email}`} className="press rounded-full border border-ink/15 px-6 py-3.5 text-[16px] hover:border-ink/40">
            Open mail app
          </a>
        </div>

        <ul className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[15px]">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="squiggle">
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-14 w-full max-w-[960px] border-t border-dashed border-ink/15 pt-10 sm:mt-16 sm:pt-12">
          <p className="font-mono text-xs tracking-[0.2em] text-ink-3">(WHERE I&apos;VE WORKED)</p>
          <ul className="mt-6 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <li
                key={job.company}
                className="flex flex-col justify-between rounded-[20px] border border-ink/10 bg-paper-2/60 p-5"
              >
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-ink-3">
                    {job.when}
                    {job.where ? ` · ${job.where}` : ""}
                  </p>
                  <h3 className="mt-2 text-[17px] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {job.company}
                  </h3>
                  <p className="font-hand mt-0.5 text-[22px] leading-none text-cobalt">{job.role}</p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-ink-2">{job.blurb}</p>
                </div>
                <p className="mt-4 font-mono text-[11px] text-ink-3">{job.tags.slice(0, 4).join(" · ")}</p>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-14 text-[13px] text-ink-3">
          Drawn &amp; built by hand by {site.name} · 2026 ·{" "}
          <span className="font-hand text-[17px]">psst, type “chai”</span>
        </p>
      </div>
    </footer>
  );
}
