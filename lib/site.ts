export const SITE_URL = "https://ayushhx.me";
export const SITE_NAME = "Ayush Thakur";
export const SITE_PAGES = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/projects", label: "Projects" },
  { to: "/gallery", label: "Gallery" },
  { to: "/resume", label: "Resume" },
] as const;

export const DEFAULT_TITLE = "Ayush Thakur | Software Engineer";
export const DEFAULT_DESCRIPTION =
  "Ayush Thakur's software engineering portfolio.";

export const pageTitle = (title: string) => title + " | " + SITE_NAME;

export const CACHE_HEADERS = {
  "Cache-Control":
    "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
};

export const SOCIALS = {
  x: { label: "X", href: "https://x.com/ayush1335" },
  github: {
    label: "GitHub",
    href: "https://github.com/ayu1335",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ayush-thakur-ab3526274/",
  },
} as const;
