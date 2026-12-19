import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { PROJECTS } from "@/data/portfolio";
import { SectionBackdrop } from "./SectionBackdrop";

export function ProjectsSection() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!carouselApi) return;

    setCount(carouselApi.scrollSnapList().length);
    setCurrent(carouselApi.selectedScrollSnap() + 1);

    carouselApi.on("select", () => {
      setCurrent(carouselApi.selectedScrollSnap() + 1);
    });
  }, [carouselApi]);

  return (
    <section
      id="projects"
      className="relative my-24 overflow-hidden rounded-[36px] px-4 py-10 sm:px-8"
    >
      <SectionBackdrop
        src="/assets/backdrops/titanium-silk.png"
        alt="Apple Titanium Silk backdrop"
      />
      <div className="relative z-10">
        <span className="text-gradient clash-grotesk text-sm font-semibold tracking-tighter">
        ✨ Projects
      </span>
      <h2 className="mt-3 text-4xl font-semibold tracking-tighter text-foreground xl:text-6xl">
        Production &amp; Featured Work.
      </h2>
      <p className="mt-1.5 text-base tracking-tight text-muted-foreground xl:text-lg">
        11 web and mobile applications built across Flutter, React, Angular,
        ASP.NET Core MVC, and Node.js.
      </p>

      <div className="mt-12">
        <Carousel setApi={setCarouselApi} className="w-full">
          <CarouselContent>
            {PROJECTS.map((project) => (
              <CarouselItem
                key={project.title}
                className="md:basis-1/2 lg:basis-1/2"
              >
                <Card className="ios-glass flex h-full flex-col justify-between rounded-[28px] transition-transform duration-200 hover:-translate-y-1">
                  <CardHeader className="space-y-3 p-6 pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="ios-water-pill rounded-full px-2.5 py-0.5 text-xs font-medium text-primary">
                        {project.badge}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {project.org}
                      </span>
                    </div>
                    <CardTitle className="clash-grotesk text-2xl font-semibold tracking-tight text-foreground">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between space-y-5 p-6 pt-0">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="ios-water-pill rounded-full px-2.5 py-0.5 text-xs font-medium text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <div className="py-3 text-center text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">
            {current} / {count}
          </span>{" "}
          projects
        </div>
      </div>
      </div>
    </section>
  );
}
