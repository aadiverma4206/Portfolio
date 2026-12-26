import type { SVGProps } from "react";

export type IconName =
  | "arrow-right"
  | "arrow-left"
  | "arrow-up-right"
  | "check"
  | "copy"
  | "dice"
  | "pencil"
  | "pin"
  | "smile"
  | "mail"
  | "calendar"
  | "rotate-ccw"
  | "palette"
  | "github"
  | "linkedin"
  | "x"
  | "instagram"
  | "reddit"
  | "facebook"
  | "youtube"
  | "snapchat"
  | "globe";

type IconProps = Omit<SVGProps<SVGSVGElement>, "name"> & {
  name: IconName;
  strokeWidth?: number;
  /** Apply the project's hand-drawn wobble filter for sketchier moments. */
  wobble?: boolean;
};

/**
 * Theme-matched stroke icons authored on a 24×24 grid to sit cleanly beside
 * Geist typography, the handwritten Caveat/hand labels, and the ink doodles.
 */
export function Icon({
  name,
  className = "h-4 w-4",
  strokeWidth = 1.9,
  wobble = false,
  ...props
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <g filter={wobble ? "url(#wobble)" : undefined}>{renderPaths(name)}</g>
    </svg>
  );
}

function renderPaths(name: IconName) {
  switch (name) {
    case "arrow-right":
      return (
        <>
          <path d="M5 12h14" />
          <path d="M13 6l6 6-6 6" />
        </>
      );
    case "arrow-left":
      return (
        <>
          <path d="M19 12H5" />
          <path d="M11 6l-6 6 6 6" />
        </>
      );
    case "arrow-up-right":
      return (
        <>
          <path d="M7 17L17 7" />
          <path d="M8 7h9v9" />
        </>
      );
    case "check":
      return <path d="M5 12.5l4.5 4.5L19 7.5" />;
    case "copy":
      return (
        <>
          <rect x="9" y="9" width="11" height="11" rx="2.5" />
          <path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9" />
        </>
      );
    case "dice":
      return (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
          <circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
        </>
      );
    case "pencil":
      return (
        <>
          <path d="M4 20l2-6L16.5 3.5a1.8 1.8 0 0 1 2.5 0l1.5 1.5a1.8 1.8 0 0 1 0 2.5L10 18z" />
          <path d="M14.5 5.5l4 4" />
        </>
      );
    case "pin":
      return (
        <>
          <path d="M12 17v5" />
          <path d="M8.5 4.5h7l-1 5 2.5 3v1.5H7v-1.5l2.5-3z" />
        </>
      );
    case "smile":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 14.2c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3" />
          <circle cx="9" cy="9.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="15" cy="9.5" r="1" fill="currentColor" stroke="none" />
        </>
      );
    case "mail":
      return (
        <>
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
          <path d="M3.5 7l8.5 6 8.5-6" />
        </>
      );
    case "calendar":
      return (
        <>
          <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
          <path d="M8 3v4M16 3v4M3.5 10h17" />
        </>
      );
    case "rotate-ccw":
      return (
        <>
          <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" />
          <path d="M4.5 4.5V9H9" />
        </>
      );
    case "palette":
      return (
        <>
          <path d="M12 3.5c-4.9 0-8.5 3.6-8.5 8 0 4.3 3.4 8.5 7.6 8.5 1.6 0 2-1 1.6-2.2-.5-1.4.3-2.6 1.8-2.6h2.2c2.4 0 4.3-1.6 4.3-4.2 0-4.1-4-7.5-9-7.5Z" />
          <circle cx="8" cy="10.5" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="11.5" cy="7.5" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="8.5" r="1.3" fill="var(--cobalt)" stroke="none" />
        </>
      );
    case "github":
      return (
        <path d="M9 19c-4 1.3-4-2-6-2.5m12 4.5v-3.5a3 3 0 0 0-.9-2.3c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.5s-1.1-.4-3.7 1.4a12.7 12.7 0 0 0-6.8 0C5.6 1 4.5 1.4 4.5 1.4a4.8 4.8 0 0 0-.1 3.5A5.2 5.2 0 0 0 3 8.5c0 5.2 3.1 6.4 6.1 6.7a3 3 0 0 0-.9 2.3V21" />
      );
    case "linkedin":
      return (
        <>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </>
      );
    case "x":
      return (
        <>
          <path d="M4 4l16 16" />
          <path d="M20 4L4 20" />
        </>
      );
    case "instagram":
      return (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </>
      );
    case "reddit":
      return (
        <>
          <circle cx="12" cy="13.5" r="7" />
          <path d="M12 6.5l1.2-3.5 3.8 1" />
          <circle cx="18" cy="4.2" r="1.3" />
          <circle cx="9.2" cy="12.8" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="14.8" cy="12.8" r="1.1" fill="currentColor" stroke="none" />
          <path d="M9.5 16c1.4 1.1 3.6 1.1 5 0" />
          <path d="M5.4 11.4a2 2 0 1 0 .2 3.1M18.6 11.4a2 2 0 1 1-.2 3.1" />
        </>
      );
    case "facebook":
      return <path d="M16 3.5h-2.5A4.5 4.5 0 0 0 9 8v3H6.5v3.5H9V21h3.5v-6.5h3l.5-3.5h-3.5V8a1 1 0 0 1 1-1H16z" />;
    case "youtube":
      return (
        <>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="M10.2 9.4l4.8 2.6-4.8 2.6z" fill="currentColor" stroke="none" />
        </>
      );
    case "snapchat":
      return (
        <path d="M12 3.5c-3 0-4.8 2.2-4.8 5v2c-.9.3-1.7.7-1.7 1.3s.9.8 1.5 1c-.4 1.6-1.4 2.7-2.8 3.2.2.8 1.2 1.2 2.2 1.4.4.1.6.5.8 1 .8-.3 1.7-.4 2.6-.1.7.2 1.4.7 2.2.7s1.5-.5 2.2-.7c.9-.3 1.8-.2 2.6.1.2-.5.4-.9.8-1 1-.2 2-.6 2.2-1.4-1.4-.5-2.4-1.6-2.8-3.2.6-.2 1.5-.4 1.5-1s-.8-1-1.7-1.3v-2c0-2.8-1.8-5-4.8-5Z" />
      );
    case "globe":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 12h17" />
          <path d="M12 3c2.6 2.6 4 5.8 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.8-4-9s1.4-6.4 4-9Z" />
        </>
      );
  }
}

export function socialIconName(label: string): IconName {
  const key = label.toLowerCase();
  if (key.includes("github")) return "github";
  if (key.includes("linkedin")) return "linkedin";
  if (key.includes("twitter") || key === "x" || key.startsWith("x /")) return "x";
  if (key.includes("instagram")) return "instagram";
  if (key.includes("reddit")) return "reddit";
  if (key.includes("facebook")) return "facebook";
  if (key.includes("youtube")) return "youtube";
  if (key.includes("snapchat")) return "snapchat";
  return "globe";
}
