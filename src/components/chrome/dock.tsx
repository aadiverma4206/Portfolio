"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { useSound } from "@/components/providers/sound";
import { useLenis } from "@/components/providers/smooth-scroll";

const ICONS = {
  home: "M4 11.5 12 5l8 6.5M6.5 10v9h4v-5h3v5h4v-9",
  work: "M5 8.5h14v10H5zM8 8.5V6h8v2.5M5 12.5h14",
  about: "M12 11.5a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2ZM5 20c.8-3.8 3.6-5.6 7-5.6s6.2 1.8 7 5.6",
  stack: "M12 4 4 8l8 4 8-4zM4 12l8 4 8-4M4 16l8 4 8-4",
  contact: "M4 6.5h16v11H4zM4.5 7l7.5 6.5L19.5 7",
  soundOn: "M5 9.5h3l4-3.5v12l-4-3.5H5zM15.5 9c1.2 1.6 1.2 4.4 0 6M18 6.5c2.4 3 2.4 8 0 11",
  soundOff: "M5 9.5h3l4-3.5v12l-4-3.5H5zM16 9.5l4 5M20 9.5l-4 5",
};

type Entry = { key: string; label: string; icon: keyof typeof ICONS; href?: string; target?: string; external?: boolean };

export function Dock() {
  const mouseX = useMotionValue(Infinity);
  const { enabled, toggle, play } = useSound();
  const lenisRef = useLenis();
  const pathname = usePathname();
  const router = useRouter();
  const [tipState, setTipState] = useState<{ label: string | null; path: string }>({ label: null, path: pathname });
  const tip = tipState.path === pathname ? tipState.label : null;
  const setTip = (label: string | null) => setTipState({ label, path: pathname });
  const warm = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(timer.current);
      warm.current = false;
    };
  }, [pathname]);

  const scrollToId = (id: string) => {
    if (pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }
    const matches = Array.from(document.querySelectorAll<HTMLElement>(`#${CSS.escape(id)}`));
    const el = matches.find((node) => node.getClientRects().length > 0) ?? matches[0];
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: id === "top" ? -200 : -20, duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const entries: Entry[] = [
    { key: "home", label: "Home", icon: "home", target: "top" },
    { key: "work", label: "Work", icon: "work", target: "work" },
    { key: "about", label: "About", icon: "about", href: "/about" },
    { key: "stack", label: "Tech stack", icon: "stack", target: "stack" },
    { key: "contact", label: "Say hi", icon: "contact", target: "contact" },
  ];

  // Tooltips: wait before the first one, then open instantly while the pointer stays on the dock.
  const show = (label: string) => {
    window.clearTimeout(timer.current);
    if (warm.current) setTip(label);
    else
      timer.current = window.setTimeout(() => {
        warm.current = true;
        setTip(label);
      }, 350);
    play("tick");
  };

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-2 sm:px-3"
      onPointerLeave={() => {
        window.clearTimeout(timer.current);
        warm.current = false;
        setTip(null);
        mouseX.set(Infinity);
      }}
    >
      <div
        onPointerMove={(e) => e.pointerType === "mouse" && mouseX.set(e.clientX)}
        className="flex items-end gap-1 rounded-[22px] border border-ink/[0.07] bg-paper/85 p-1 shadow-[0_12px_40px_-12px_rgba(17,17,17,.25)] backdrop-blur-xl sm:gap-1.5 sm:p-1.5"
      >
        {entries.map((e) => (
          <DockItem
            key={e.key}
            entry={e}
            mouseX={mouseX}
            tip={tip === e.label}
            onHover={(pointerType) => {
              if (pointerType === "mouse") show(e.label);
            }}
            onBlur={() => {
              window.clearTimeout(timer.current);
              setTip(null);
            }}
            onClick={() => {
              window.clearTimeout(timer.current);
              setTip(null);
              if (e.target) scrollToId(e.target);
            }}
          />
        ))}
        <span className="mx-0.5 mb-3 h-6 w-px self-center bg-ink/10 sm:mx-1" aria-hidden />
        <DockItem
          entry={{ key: "sound", label: enabled ? "Sound on" : "Sound off", icon: enabled ? "soundOn" : "soundOff" }}
          onClick={() => {
            window.clearTimeout(timer.current);
            setTip(null);
            toggle();
          }}
          mouseX={mouseX}
          tip={tip === (enabled ? "Sound on" : "Sound off")}
          onHover={(pointerType) => {
            if (pointerType === "mouse") show(enabled ? "Sound on" : "Sound off");
          }}
          onBlur={() => {
            window.clearTimeout(timer.current);
            setTip(null);
          }}
          pressed={enabled}
        />
      </div>
    </nav>
  );
}

function DockItem({
  entry,
  mouseX,
  tip,
  onHover,
  onBlur,
  onClick,
  pressed,
}: {
  entry: Entry;
  mouseX: MotionValue<number>;
  tip: boolean;
  onHover: (pointerType: string) => void;
  onBlur: () => void;
  onClick?: () => void;
  pressed?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const distance = useTransform(mouseX, (x) => {
    const b = ref.current?.getBoundingClientRect();
    return b ? x - (b.x + b.width / 2) : Infinity;
  });
  const sizeT = useTransform(distance, [-120, 0, 120], [44, 58, 44]);
  const size = useSpring(sizeT, { stiffness: 320, damping: 24, mass: 0.6 });

  const inner = (
    <motion.div
      ref={ref}
      style={{ width: size, height: size }}
      className="press relative grid place-items-center rounded-2xl bg-paper-2 text-ink transition-colors duration-150 hover:bg-paper-3"
    >
      <svg viewBox="0 0 24 24" className="h-[46%] w-[46%]" fill="none" aria-hidden>
        <path d={ICONS[entry.icon]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {tip && (
        <span
          role="tooltip"
          className="swap-enter pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-xs text-paper"
          style={{ animationDuration: "160ms" }}
        >
          {entry.label}
        </span>
      )}
    </motion.div>
  );

  const common = {
    onPointerEnter: (e: React.PointerEvent) => onHover(e.pointerType),
    onFocus: (e: React.FocusEvent) => {
      if (e.currentTarget.matches(":focus-visible")) onHover("mouse");
    },
    onBlur,
    "aria-label": entry.label,
  } as const;
  if (entry.href && entry.external)
    return (
      <a href={entry.href} target="_blank" rel="noreferrer" {...common}>
        {inner}
      </a>
    );
  if (entry.href)
    return (
      <Link href={entry.href} {...common}>
        {inner}
      </Link>
    );
  return (
    <button type="button" onClick={onClick} aria-pressed={pressed} {...common}>
      {inner}
    </button>
  );
}
