"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { SiteInfo } from "@/content/site";

function useClock(tz: string) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });
    const tick = () => setNow(f.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [tz]);
  return now;
}

export function TopBar({ site }: { site: Pick<SiteInfo, "name" | "handle" | "timezone" | "available" | "location"> }) {
  const time = useClock(site.timezone);
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 md:px-8">
      <Link href="/" className="press font-hand text-[30px] leading-none" aria-label={`${site.name}, home`}>
        {site.handle}
        <span className="text-cobalt">.</span>
      </Link>
      <div className="flex items-center gap-3 rounded-full bg-paper/80 px-3.5 py-2 text-[13px] text-ink-2 backdrop-blur-md">
        {site.available && (
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-50 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt" />
            </span>
            Open to work
          </span>
        )}
        <span className="hidden text-ink-3 sm:inline" suppressHydrationWarning>
          {time ? `${time} in ${site.location.split(",")[0]}` : " "}
        </span>
      </div>
    </header>
  );
}
