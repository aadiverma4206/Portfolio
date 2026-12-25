import { education, jobs } from "@/content/site";
import { FooterShowcase } from "@/components/footer-showcase";

export function FooterDetails() {
  return <FooterShowcase jobs={jobs} education={education} />;
}
