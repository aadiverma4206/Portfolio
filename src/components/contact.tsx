"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Avatar } from "@/components/avatar/avatar";
import { useAvatar } from "@/components/avatar/store";
import { Icon, socialIconName } from "@/components/doodle/icon";
import { useSound } from "@/components/providers/sound";
import type { SiteInfo } from "@/content/site";

export function Contact({
  site,
  children,
}: {
  site: Pick<SiteInfo, "name" | "email" | "socials">;
  children?: ReactNode;
}) {
  const config = useAvatar();
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);
  const { play } = useSound();

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      play("pop");
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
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
            className="press relative inline-flex max-w-full items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[16px] text-paper hover:bg-ink-2"
          >
            <Icon name={copied ? "check" : "copy"} className="h-4 w-4 text-paper/80" />
            <span className="break-all">{site.email}</span>
            <AnimatePresence>
              {copied && (
                <motion.span
                  initial={{ opacity: 0, y: 6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
                  className="font-hand absolute -top-10 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap text-[24px] text-cobalt"
                >
                  copied!
                  <Icon name="check" className="h-4 w-4" strokeWidth={2.5} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <a href={`mailto:${site.email}`} className="press inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 text-[16px] hover:border-ink/40">
            <Icon name="mail" className="h-4 w-4 text-ink-2" />
            Open mail app
          </a>
        </div>

        <ul className="mt-14 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[15px]">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="squiggle inline-flex items-center gap-1.5">
                <Icon name={socialIconName(s.label)} className="h-4 w-4 text-ink-2" strokeWidth={1.8} />
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        {children}

        <p className="mt-14 text-[13px] text-ink-3">
          Drawn &amp; built by hand by {site.name} · 2026 ·{" "}
          <span className="font-hand text-[17px]">psst, type “chai”</span>
        </p>
      </div>
    </footer>
  );
}
