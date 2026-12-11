import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
  IconCode,
  IconNotebook,
} from "@tabler/icons-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import Container from "@/components/container";
import { CACHE_HEADERS, SITE_NAME, SITE_URL, SOCIALS } from "@/lib/site";

export const Route = createFileRoute("/")({
  headers: () => CACHE_HEADERS,
  head: () => ({
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Home,
});

const socials = [
  { ...SOCIALS.x, Icon: IconBrandX },
  { ...SOCIALS.linkedin, Icon: IconBrandLinkedin },
  { ...SOCIALS.github, Icon: IconBrandGithub },
];

const projects = [
  {
    name: "Real-Time Collaborative Coding Platform",
    description:
      "A browser-based IDE with shared rooms, live editing, cursor tracking, and chat.",
    stack: "React · Monaco Editor · WebSocket · PostgreSQL",
    Icon: IconCode,
  },
  {
    name: "Personal Knowledge & Task Management System",
    description:
      "A second brain for notes, tasks, and ideas, with tagging and backlinks between entries.",
    stack: "React · Node.js · Express · MongoDB",
    Icon: IconNotebook,
  },
];

function Home() {
  return (
    <Container className="pt-12 pb-8 sm:pt-16">
      <section aria-labelledby="profile-name">
        <div className="flex items-center gap-5 sm:gap-7">
          <img
            src="/ayush-pic.jpg"
            alt=""
            width={80}
            height={80}
            className="size-16 shrink-0 rounded-2xl object-cover sm:size-20"
          />
          <div className="min-w-0">
            <h1
              id="profile-name"
              className="text-primary text-2xl leading-tight font-semibold tracking-tight sm:text-3xl"
            >
              {SITE_NAME}
            </h1>
            <p className="text-muted-foreground mt-1 text-sm sm:text-lg">
              Software Engineer
            </p>
          </div>
        </div>

        <p className="text-foreground mt-8 max-w-xl text-base leading-relaxed sm:mt-10">
          I enjoy building products and experimenting with new technologies. I
          work with React, Next.js, and Node.js, and I’m interested in system
          design.
        </p>

        <ul
          aria-label="Social profiles"
          className="text-muted-foreground mt-5 flex items-center gap-2"
        >
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label={label}
                className="hover:text-primary grid size-8 place-items-center rounded-md transition-colors"
              >
                <Icon aria-hidden size={21} stroke={1.65} />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="mt-14 scroll-mt-28"
      >
        <h2
          id="experience-heading"
          className="text-primary text-2xl font-semibold tracking-tight"
        >
          Experience
        </h2>
        <article className="mt-5 grid gap-2 sm:grid-cols-[1fr_auto] sm:gap-x-8">
          <div>
            <h3 className="text-primary text-xl font-semibold">OOCPL</h3>
            <p className="text-muted-foreground mt-1">
              Software Engineer Intern
            </p>
          </div>
          <div className="text-muted-foreground sm:text-right">
            <p>Apr 2026 – Jan 2027</p>
            <p>Kharar, on-site</p>
          </div>
          <p className="text-foreground mt-2 max-w-xl leading-relaxed sm:col-span-2">
            Migrated Laravel and Blade applications to Inertia.js and Vue.js and
            contributed to logistics, insurance, and CRM features.
          </p>
        </article>
        <div className="mt-6 text-center">
          <Link
            to="/resume"
            className="text-primary hover:bg-muted inline-flex rounded-lg border px-4 py-2 text-sm font-medium transition-colors"
          >
            View résumé
          </Link>
        </div>
      </section>

      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="mt-12 scroll-mt-28"
      >
        <h2
          id="projects-heading"
          className="text-primary text-2xl font-semibold tracking-tight"
        >
          Projects
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {projects.map(({ name, description, stack, Icon }) => (
            <article key={name} className="bg-card rounded-2xl border p-5">
              <Icon
                aria-hidden
                className="text-muted-foreground size-6"
                stroke={1.6}
              />
              <h3 className="text-primary mt-4 text-lg leading-snug font-semibold">
                {name}
              </h3>
              <p className="text-foreground mt-2 text-sm leading-relaxed">
                {description}
              </p>
              <p className="text-muted-foreground mt-4 text-xs leading-relaxed">
                {stack}
              </p>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
}
