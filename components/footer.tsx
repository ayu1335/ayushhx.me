import { SocialLink } from "@/components/social-link";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SITE_NAME, SITE_PAGES, SOCIALS } from "@/lib/site";
import Container from "./container";

const profiles = [
  { ...SOCIALS.x, Icon: IconBrandX },
  { ...SOCIALS.linkedin, Icon: IconBrandLinkedin },
  { ...SOCIALS.github, Icon: IconBrandGithub },
];

export const Footer = () => {
  return (
    <footer className="mt-8">
      <Container className="py-8">
        <Signature />
      </Container>
      <div className="border-t">
        <Container className="py-10 sm:py-12">
          <div className="grid gap-8 sm:grid-cols-[2fr_1fr]">
            <nav aria-labelledby="footer-navigate">
              <h2
                id="footer-navigate"
                className="text-muted-foreground text-xs font-semibold tracking-wide uppercase"
              >
                Navigate
              </h2>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {SITE_PAGES.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      activeOptions={{ exact: true }}
                      className="text-muted-foreground hover:text-primary aria-[current=page]:text-primary transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2
                id="footer-connect"
                className="text-muted-foreground text-xs font-semibold tracking-wide uppercase"
              >
                Connect
              </h2>
              <ul
                aria-labelledby="footer-connect"
                className="mt-4 flex flex-wrap gap-2"
              >
                {profiles.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <SocialLink
                      href={href}
                      label={label}
                      Icon={Icon}
                      className="text-muted-foreground hover:bg-muted hover:text-primary grid size-10 place-items-center rounded-lg border transition-colors"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-muted-foreground mt-8 border-t pt-6 text-sm">
            © {new Date().getUTCFullYear()} {SITE_NAME}. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
};

const Signature = () => (
  <motion.svg
    role="img"
    aria-label="Ayush"
    viewBox="0 0 184 58"
    className="mx-auto h-8 text-red-600 dark:text-red-400"
  >
    {[
      "M4 43 C14 36 25 13 34 7 C42 3 34 28 37 41 M13 31 Q28 27 42 28",
      "M51 22 Q43 39 54 38 Q60 38 67 23 C62 40 57 55 49 54 Q40 50 60 44",
      "M82 22 Q74 37 81 39 Q88 42 97 22 Q90 39 97 39",
      "M124 22 Q110 21 111 29 Q112 32 118 33 Q125 39 108 41",
      "M136 40 C147 25 158 4 152 5 C145 6 141 30 138 40 C147 27 158 20 158 27 C156 34 151 43 164 38 L178 31",
    ].map((path, index) => (
      <motion.path
        key={path}
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          pathLength: { duration: 0.8, delay: index * 0.4, ease: "easeInOut" },
          opacity: { duration: 0.1, delay: index * 0.4 },
        }}
      />
    ))}
  </motion.svg>
);
