"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Doodle } from "@/components/doodle/doodle";
import { Icon } from "@/components/doodle/icon";
import { useSound } from "@/components/providers/sound";

/** Type "chai" anywhere (outside inputs) for a little surprise. */
export function EasterEgg() {
  const [count, setCount] = useState(0);
  const found = count > 0;
  const { play } = useSound();

  useEffect(() => {
    let buf = "";
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      if (e.target instanceof Element && e.target.closest("input, textarea, [contenteditable]")) return;
      buf = (buf + e.key.toLowerCase()).slice(-4);
      if (buf === "chai") {
        setCount((n) => n + 1);
        window.dispatchEvent(new CustomEvent("easter:chai"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!count) return;
    play("pop");
    const id = setTimeout(() => setCount(0), 4200);
    return () => clearTimeout(id);
  }, [count, play]);

  return (
    <AnimatePresence>
      {found && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, transition: { duration: 0.18 } }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.25 }}
          className="fixed bottom-24 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-ink py-2.5 pl-2.5 pr-4 text-paper"
        >
          <Doodle name="cup" className="h-10 w-10 text-paper" draw />
          <span className="inline-flex items-center gap-1.5 text-sm">
            You found the secret chai.
            <span className="font-hand inline-flex items-center gap-1 text-lg text-cobalt-soft">
              cheers
              <Icon name="smile" className="h-4 w-4" wobble />
            </span>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
