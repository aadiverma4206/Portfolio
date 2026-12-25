import Image from "next/image";
import { Doodle } from "@/components/doodle/doodle";
import type { Project } from "@/content/site";

/**
 * Project cover: the screenshot inside a hand-drawn browser window, sitting
 * on the project's colour with a faint stitched grid. Falls back to the doodle.
 */
export function Cover({ project, className, big = false }: { project: Project; className?: string; big?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className ?? ""}`} style={{ background: project.tone, color: project.ink }}>
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.14]"
        style={{ backgroundImage: `radial-gradient(currentColor 1px, transparent 1.4px)`, backgroundSize: "14px 14px" }}
      />
      {project.image ? (
        <div className={`absolute inset-x-[7%] bottom-0 ${big ? "top-[10%]" : "top-[12%]"}`}>
          <div className="relative h-full overflow-hidden rounded-t-[14px] border-[2.5px] border-b-0 border-ink bg-ink shadow-[0_-10px_40px_-20px_rgba(0,0,0,.5)]">
            <div className="flex h-7 items-center gap-1.5 bg-paper px-3">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-ink" />
              <span className="h-2.5 w-2.5 rounded-full border-2 border-ink" />
              <span className="h-2.5 w-2.5 rounded-full border-2 border-ink bg-cobalt" />
              <span className="ml-3 h-3 flex-1 rounded-full bg-paper-3" />
            </div>
            <div className="relative h-[calc(100%-1.75rem)]">
              <Image
                src={big ? project.image : (project.thumb ?? project.image)}
                alt={`${project.title} screenshot`}
                fill
                sizes={big ? "(min-width: 1200px) 1100px, 100vw" : "(min-width: 768px) 700px, 100vw"}
                className="object-cover"
                style={{ objectPosition: project.focus ?? "center top" }}
              />
            </div>
          </div>
        </div>
      ) : (
        <Doodle
          name={project.doodle}
          stroke="currentColor"
          strokeWidth={big ? 2.2 : 2.6}
          className="absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2"
          boil={big}
        />
      )}
      <Doodle
        name={project.doodle}
        stroke="currentColor"
        strokeWidth={3}
        boil
        className={`absolute right-[3%] top-[2%] h-[16%] w-[16%] rotate-12 ${project.image ? "" : "hidden"}`}
      />
    </div>
  );
}
