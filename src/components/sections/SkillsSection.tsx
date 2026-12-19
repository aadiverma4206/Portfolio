import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionBackdrop } from "./SectionBackdrop";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative my-24 overflow-hidden rounded-[36px] px-4 py-10 sm:px-8"
    >
      <SectionBackdrop
        src="/assets/backdrops/chrome-arcs.jpg"
        alt="Apple Chrome Titanium Arcs backdrop"
      />
      <div className="relative z-10 flex flex-col justify-start space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true, amount: 0.15 }}
          className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          <div className="flex flex-col justify-center py-6 xl:p-6">
            <span className="text-gradient clash-grotesk text-sm font-semibold tracking-tighter">
              🛠️ Technical Arsenal
            </span>
            <h2 className="mt-2 text-4xl font-medium tracking-tight text-foreground">
              Skills &amp;
              <br />
              <span className="text-gradient clash-grotesk tracking-normal">
                Tech Stack.
              </span>
            </h2>
            <p className="mt-2 tracking-tight text-muted-foreground">
              Full-stack technologies, databases, cloud platforms, and AI tools
              I use to ship production software.
            </p>
          </div>
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="ios-glass flex flex-col items-start rounded-[28px] p-7 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="ios-circle flex h-10 w-10 items-center justify-center text-primary">
                  <category.icon size={18} />
                </div>
                <span className="text-lg font-medium tracking-tight text-foreground">
                  {category.title}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="ios-water-pill rounded-full px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
