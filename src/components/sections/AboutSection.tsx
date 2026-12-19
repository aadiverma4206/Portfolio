import { Award, GraduationCap } from "lucide-react";
import { ABOUT_STATS, CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { SectionBackdrop } from "./SectionBackdrop";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden rounded-[36px] px-4 py-8 sm:px-8"
    >
      <SectionBackdrop
        src="/assets/backdrops/titanium-silk.png"
        alt="Apple Titanium Silk backdrop"
      />
      <div className="relative z-10 my-10 flex max-w-6xl flex-col justify-start space-y-12">
        <h2 className="pb-2 pt-8 text-2xl font-light leading-normal tracking-tighter text-foreground sm:text-3xl xl:text-[38px]">
          I&apos;m a Full Stack Developer specializing in{" "}
          <span className="font-medium underline decoration-primary/60 underline-offset-4">
            ASP.NET Core MVC, Flutter, React.js, Angular, Node.js, Express.js,
            and MySQL
          </span>
          . I build secure REST APIs, role-based systems, and scalable
          database-driven web and mobile applications across government (NIC)
          and private organizations.
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {ABOUT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="ios-glass flex items-center gap-4 rounded-full px-5 py-4 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="ios-circle flex h-16 w-16 shrink-0 items-center justify-center">
                <span className="clash-grotesk text-gradient text-2xl font-bold tracking-tight">
                  {stat.value}
                </span>
              </div>
              <span className="text-sm font-medium tracking-tight text-muted-foreground xl:text-base">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div className="grid gap-6 pt-4 md:grid-cols-2">
          <div className="ios-glass rounded-[28px] p-6">
            <div className="mb-4 flex items-center gap-3 text-primary">
              <div className="ios-circle flex h-10 w-10 items-center justify-center">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="clash-grotesk text-xl font-semibold text-foreground">
                Education
              </h3>
            </div>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex items-start justify-between gap-4 border-b border-border/60 pb-3 last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-foreground">{edu.degree}</p>
                    <p className="text-sm text-muted-foreground">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="ios-water-pill inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold text-primary">
                      {edu.year}
                    </span>
                    <p className="mt-1 text-xs font-medium text-muted-foreground">
                      {edu.score}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ios-glass rounded-[28px] p-6">
            <div className="mb-4 flex items-center gap-3 text-primary">
              <div className="ios-circle flex h-10 w-10 items-center justify-center">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="clash-grotesk text-xl font-semibold text-foreground">
                Certifications &amp; Internships
              </h3>
            </div>
            <ul className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert}
                  className="flex items-center gap-2.5 text-sm text-muted-foreground"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-foreground">{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
