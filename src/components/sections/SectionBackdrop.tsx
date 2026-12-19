import Image from "next/image";

export function GlobalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <Image
        src="/assets/backdrops/amber-spheres.jpg"
        alt=""
        fill
        priority
        unoptimized
        className="object-cover opacity-80 dark:opacity-90"
      />
      <div className="absolute inset-0 bg-white/35 backdrop-blur-[2px] dark:bg-black/40" />
    </div>
  );
}

export function SectionBackdrop({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[36px]"
    >
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        className="object-cover opacity-85 dark:opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/45 via-white/25 to-white/45 dark:from-black/45 dark:via-black/25 dark:to-black/50" />
    </div>
  );
}
