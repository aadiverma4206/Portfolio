import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ChevronRight, ExternalLink } from "lucide-react";
import { TriangleDownIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { HERO_PILLS } from "@/data/portfolio";
import { cn, scrollTo } from "@/lib/utils";
import styles from "@/styles/Home.module.css";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
      Loading 3D scene...
    </div>
  ),
});

export function HeroSection() {
  const splineContainerRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSplineInView, setIsSplineInView] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = splineContainerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsSplineInView(entry.isIntersecting);
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      className="mt-32 flex w-full flex-col items-center xl:mt-0 xl:min-h-screen xl:flex-row xl:justify-between"
    >
      <div className={styles.intro}>
        <div className="ios-water-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          <span>Available for Full Stack &amp; Mobile Roles</span>
        </div>

        <div className="flex flex-row flex-wrap items-center gap-1.5">
          {HERO_PILLS.map((pill) => (
            <span key={pill} className={styles.pill}>
              {pill}
            </span>
          ))}
        </div>

        <div>
          <h1>
            <span className="text-5xl tracking-tighter text-foreground sm:text-6xl 2xl:text-8xl">
              Hello, I&apos;m
              <br />
            </span>
            <span className="clash-grotesk text-gradient text-5xl sm:text-6xl 2xl:text-8xl">
              Aditya Kumar.
            </span>
          </h1>
          <p className="mt-2 max-w-lg tracking-tight text-muted-foreground 2xl:text-xl">
            Full Stack Developer with 2 years of hands-on experience in
            government and private organizations, building secure REST APIs,
            responsive web &amp; mobile applications, and scalable systems.
          </p>
        </div>

        <span className="flex flex-row flex-wrap items-center gap-2 pt-4">
          <Link href="mailto:aadiverma4206@gmail.com" passHref>
            <Button className="rounded-full">
              Get in touch <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
          <Link
            href="https://github.com/aadiverma4206"
            target="_blank"
            passHref
          >
            <Button variant="outline" className="ios-water-pill rounded-full">
              GitHub <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </Link>
          <Button
            variant="ghost"
            className="rounded-full"
            onClick={() => scrollTo(document.querySelector("#about"))}
          >
            Learn more
          </Button>
        </span>

        {/* Luxury Quick-Stats Glass Strip */}
        <div className="ios-glass mt-4 grid w-full max-w-lg grid-cols-3 divide-x divide-border/60 rounded-2xl p-3.5 text-center">
          <div className="px-2">
            <p className="clash-grotesk text-gradient text-xl font-bold sm:text-2xl">
              2+ Yrs
            </p>
            <p className="text-[11px] font-medium text-muted-foreground">
              Experience
            </p>
          </div>
          <div className="px-2">
            <p className="clash-grotesk text-gradient text-xl font-bold sm:text-2xl">
              11+ Apps
            </p>
            <p className="text-[11px] font-medium text-muted-foreground">
              Web &amp; Mobile
            </p>
          </div>
          <div className="px-2">
            <p className="clash-grotesk text-gradient text-xl font-bold sm:text-2xl">
              NIC &amp; LLP
            </p>
            <p className="text-[11px] font-medium text-muted-foreground">
              Govt &amp; Private
            </p>
          </div>
        </div>

        <div
          className={cn(styles.scroll, isScrolled && styles["scroll--hidden"])}
        >
          Scroll to discover{" "}
          <TriangleDownIcon className="mt-1 animate-bounce" />
        </div>
      </div>

      {/* Apple Studio Display Glass Bezel for 3D Canvas */}
      <div className="ios-glass relative mt-14 w-full rounded-[36px] p-3 xl:mt-0 xl:w-auto">
        <div className="ios-water-pill absolute left-6 top-6 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium text-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span>Interactive 3D • Drag to explore</span>
        </div>
        <div
          ref={splineContainerRef}
          id={styles["canvas-container"]}
          className="h-full w-full !border-0"
        >
          {isSplineInView ? (
            <Spline scene="/assets/scene.splinecode" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
              3D Scene paused while scrolling
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
