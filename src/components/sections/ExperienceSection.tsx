import { Briefcase } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { SectionBackdrop } from "./SectionBackdrop";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative my-24 overflow-hidden rounded-[36px] px-4 py-10 sm:px-8"
    >
      <SectionBackdrop
        src="/assets/backdrops/indigo-waves.jpg"
        alt="Apple Indigo Titanium Waves backdrop"
      />
      <div className="relative z-10 flex max-w-6xl flex-col space-y-8">
        <div>
          <span className="text-gradient clash-grotesk text-sm font-semibold tracking-tighter">
            💼 Experience
          </span>
          <h2 className="mt-2 text-4xl font-semibold tracking-tighter text-foreground xl:text-5xl">
            Professional Journey.
          </h2>
          <p className="mt-1.5 text-base tracking-tight text-muted-foreground xl:text-lg">
            Hands-on full-stack and mobile engineering across private product
            teams and government institutions.
          </p>
        </div>

        <div className="grid gap-6">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={`${exp.company}-${exp.role}`}
              className="ios-glass rounded-[28px] p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <div className="ios-circle flex h-12 w-12 shrink-0 items-center justify-center text-primary">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="ios-water-pill rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider text-primary">
                        0{idx + 1}
                      </span>
                      <h3 className="text-lg font-semibold text-foreground">
                        {exp.role}
                      </h3>
                    </div>
                    <p className="text-sm font-medium text-primary">
                      {exp.company}
                    </p>
                  </div>
                </div>
                <span className="ios-water-pill w-fit rounded-full px-3.5 py-1 text-xs font-medium text-foreground">
                  {exp.period}
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
