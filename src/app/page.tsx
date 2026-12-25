import { TopBar } from "@/components/chrome/top-bar";
import { Hero } from "@/components/hero";
import { StitchSection } from "@/components/stitch/stitch-section";
import { WorkSection } from "@/components/work/work-section";
import { ExperienceSection } from "@/components/experience/experience-section";
import { StackSection } from "@/components/stack-section";
import { Guestbook } from "@/components/guestbook";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <main>
      <TopBar />
      <Hero />
      <StitchSection />
      <WorkSection />
      <ExperienceSection />
      <StackSection />
      <Guestbook />
      <Contact />
    </main>
  );
}
