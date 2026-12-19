import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { SectionBackdrop } from "./SectionBackdrop";

export function ContactSection() {
  return (
    <section id="contact" className="my-28">
      <div className="ios-glass relative flex flex-col items-center justify-center overflow-hidden rounded-[36px] px-8 py-16 text-center xl:py-24">
        <SectionBackdrop
          src="/assets/backdrops/amber-spheres.jpg"
          alt="Apple Amber Spheres backdrop"
        />
        <div
          aria-hidden="true"
          className="ios-ring pointer-events-none absolute h-[460px] w-[460px] opacity-60"
        />
        <div
          aria-hidden="true"
          className="ios-ring pointer-events-none absolute h-[310px] w-[310px] opacity-80"
        />
        <h2 className="relative z-10 text-4xl font-medium tracking-tighter text-foreground xl:text-6xl">
          Let&apos;s work{" "}
          <span className="text-gradient clash-grotesk">together.</span>
        </h2>
        <p className="relative z-10 mt-2 max-w-xl text-base tracking-tight text-muted-foreground xl:text-lg">
          Open to full-time roles, freelance projects, and building scalable web
          &amp; mobile products.
        </p>
        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link href="mailto:aadiverma4206@gmail.com" passHref>
            <Button className="rounded-full">
              <Mail className="mr-2 h-4 w-4" />
              aadiverma4206@gmail.com
            </Button>
          </Link>
          <Link href="tel:+919754313585" passHref>
            <Button variant="outline" className="ios-water-pill rounded-full">
              <Phone className="mr-2 h-4 w-4" />
              +91 9754313585
            </Button>
          </Link>
        </div>
        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-2">
          {SOCIAL_LINKS.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              target="_blank"
              passHref
              className="ios-water-pill rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground transition hover:border-primary/50"
            >
              {social.label}: {social.handle}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
