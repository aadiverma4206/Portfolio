import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { MailIcon, PhoneIcon } from "lucide-react";

export default function Footer() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setTime(
        date.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour12: true,
          hour: "numeric",
          minute: "numeric",
        }),
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative z-10 w-full border-t border-border/50 bg-gradient-to-t from-primary/[3%] to-transparent">
      <div className="container mx-auto flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <span className="flex flex-row flex-wrap items-center gap-4">
          <p className="text-xs text-muted-foreground">
            Built by{" "}
            <Link
              href="https://github.com/aadiverma4206"
              target="_blank"
              passHref
              className="font-medium text-foreground transition hover:text-primary"
            >
              Aditya Kumar
            </Link>
          </p>
          <hr className="hidden h-5 border-l border-border md:flex" />
          <span className="hidden flex-row items-center space-x-2 md:flex">
            <p className="text-xs text-muted-foreground">Local time:</p>
            <p className="text-sm font-semibold text-foreground">{time} IST</p>
          </span>
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="tel:+919754313585"
            passHref
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            <Button variant={"outline"} size="sm">
              <PhoneIcon className="h-4 w-4 md:mr-2" />
              <span className="hidden md:flex">+91 9754313585</span>
            </Button>
          </Link>
          <Link
            href="mailto:aadiverma4206@gmail.com"
            passHref
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            <Button variant={"outline"} size="sm">
              <MailIcon className="h-4 w-4 md:mr-2" />
              <span className="hidden md:flex">aadiverma4206@gmail.com</span>
            </Button>
          </Link>
        </div>
      </div>
      <div className="h-1 bg-[radial-gradient(closest-side,#fb923c,#9a3412,#fdba74,transparent)] opacity-60" />
    </footer>
  );
}
