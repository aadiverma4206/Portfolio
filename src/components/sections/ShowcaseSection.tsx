import { useState } from "react";
import Image from "next/image";
import { ExternalLink, RotateCw, Share2, Sparkles } from "lucide-react";
import { SHOWCASE_ITEMS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { SectionBackdrop } from "./SectionBackdrop";

type ShowcaseFilter = "all" | "website" | "app";

const FILTER_TABS: { key: ShowcaseFilter; label: string }[] = [
  { key: "all", label: "All Designs" },
  { key: "website", label: "Websites" },
  { key: "app", label: "iPhone App UI" },
];

export function ShowcaseSection() {
  const [filter, setFilter] = useState<ShowcaseFilter>("all");

  const websites = SHOWCASE_ITEMS.filter((item) => item.kind === "website");
  const apps = SHOWCASE_ITEMS.filter((item) => item.kind === "app");

  return (
    <section
      id="showcase"
      className="relative my-24 overflow-hidden rounded-[36px] px-4 py-10 sm:px-8"
    >
      <SectionBackdrop
        src="/assets/backdrops/chrome-arcs.jpg"
        alt="Apple Chrome Titanium Arcs backdrop"
      />
      <div className="relative z-10 space-y-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-gradient clash-grotesk text-sm font-semibold tracking-tighter">
              📱 Pure iPhone Liquid Glass UI
            </span>
            <h2 className="mt-2 text-4xl font-semibold tracking-tighter text-foreground xl:text-5xl">
              Website &amp; App Design Examples.
            </h2>
            <p className="mt-1.5 max-w-2xl text-base tracking-tight text-muted-foreground xl:text-lg">
              Interactive iOS water-transparency &amp; glassy browser previews
              across my web and mobile applications.
            </p>
          </div>

          <div className="ios-water-pill inline-flex w-fit items-center gap-1 rounded-full p-1.5">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm",
                  filter === tab.key
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {(filter === "all" || filter === "website") && (
          <div className="space-y-4">
            <h3 className="clash-grotesk text-xl font-semibold text-foreground">
              Website Examples
            </h3>
            <div className="grid gap-6 md:grid-cols-2">
              {websites.map((site) => (
                <div
                  key={site.id}
                  className="ios-glass group overflow-hidden rounded-[28px] p-3.5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="mb-3 flex items-center justify-between gap-2.5 px-1.5 pt-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-3 w-3 rounded-full bg-rose-400 shadow-sm" />
                      <span className="h-3 w-3 rounded-full bg-amber-400 shadow-sm" />
                      <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-sm" />
                    </div>
                    <div className="ios-water-pill flex flex-1 items-center justify-between gap-2 truncate rounded-full px-3.5 py-1 text-[11px] font-medium text-muted-foreground">
                      <span className="truncate">
                        https://{site.urlOrPlatform}
                      </span>
                      <RotateCw className="h-3 w-3 shrink-0 opacity-70" />
                    </div>
                    <div className="ios-circle flex h-7 w-7 shrink-0 items-center justify-center text-foreground">
                      <Share2 className="h-3 w-3" />
                    </div>
                  </div>

                  <div className="relative h-64 w-full overflow-hidden rounded-[20px] border border-white/25">
                    <Image
                      src={site.image}
                      alt={site.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />

                    <div className="ios-water-pill absolute inset-x-3 top-3 flex items-center justify-between rounded-full px-3.5 py-1.5">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        <span className="text-[11px] font-semibold text-foreground">
                          {site.title}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium text-primary">
                        <Sparkles className="h-3 w-3" />
                        {site.metric}
                      </span>
                    </div>

                    <div className="ios-glass absolute inset-x-3 bottom-3 rounded-2xl p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h4 className="clash-grotesk text-base font-semibold text-foreground">
                            {site.title}
                          </h4>
                          <p className="text-xs text-muted-foreground">
                            {site.subtitle}
                          </p>
                        </div>
                        <div className="ios-circle flex h-9 w-9 shrink-0 items-center justify-center text-primary">
                          <ExternalLink className="h-4 w-4" />
                        </div>
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {site.stack.map((tech) => (
                          <span
                            key={tech}
                            className="ios-water-pill rounded-full px-2.5 py-0.5 text-[11px] font-medium text-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(filter === "all" || filter === "app") && (
          <div className="space-y-4 pt-2">
            <h3 className="clash-grotesk text-xl font-semibold text-foreground">
              iPhone App Design Examples
            </h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {apps.map((app) => (
                <div
                  key={app.id}
                  className="ios-glass group relative mx-auto flex w-full max-w-[320px] flex-col overflow-hidden rounded-[44px] p-3 transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <div className="relative h-[430px] w-full overflow-hidden rounded-[34px] border border-white/25">
                    <Image
                      src={app.image}
                      alt={app.title}
                      fill
                      unoptimized
                      sizes="320px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/70" />

                    <div className="relative z-10 flex items-center justify-between px-5 pt-3 text-[11px] font-semibold text-white">
                      <span>9:41</span>
                      <div className="flex h-6 w-24 items-center justify-end rounded-full bg-black/90 px-2.5 shadow-inner ring-1 ring-white/15">
                        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                      </div>
                      <span>5G 100%</span>
                    </div>

                    <div className="relative z-10 mt-3 flex justify-center">
                      <span className="ios-water-pill rounded-full px-3 py-1 text-[10px] font-semibold tracking-wide text-foreground">
                        {app.urlOrPlatform}
                      </span>
                    </div>

                    <div className="ios-glass absolute inset-x-3 bottom-3 z-10 rounded-[26px] p-4">
                      <h4 className="clash-grotesk text-lg font-semibold text-foreground">
                        {app.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {app.subtitle}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {app.stack.map((tech) => (
                          <span
                            key={tech}
                            className="ios-water-pill rounded-full px-2.5 py-0.5 text-[10px] font-medium text-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="mx-auto mt-3.5 h-1 w-24 rounded-full bg-foreground/40" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
