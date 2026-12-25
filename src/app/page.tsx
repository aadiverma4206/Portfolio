import { TopBar } from "@/components/chrome/top-bar";
import { Hero } from "@/components/hero";
import { StitchSection } from "@/components/stitch/stitch-section";
import { WorkSection } from "@/components/work/work-section";
import { ExperienceSection } from "@/components/experience/experience-section";
import { StackSection } from "@/components/stack-section";
import { Guestbook } from "@/components/guestbook";
import { Contact } from "@/components/contact";
import { FooterDetails } from "@/components/footer-details";

import { jobs, projects, site, stack } from "@/content/site";

export default function Home() {
  return (
    <main>
      <TopBar site={site} />
      <Hero site={site} />
      <StitchSection story={site.stitchStory} />
      <WorkSection projects={projects} />
      <ExperienceSection jobs={jobs} />
      <StackSection stack={stack} />
      <Guestbook />
      <Contact site={site}>
        <FooterDetails />
      </Contact>
    </main>
  );
}
