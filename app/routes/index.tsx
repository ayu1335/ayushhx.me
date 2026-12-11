import { SocialLink } from "@/components/social-link";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";
import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/container";
import { ExperienceSection } from "@/components/experience-section";
import {
  ProjectsSection,
  SkillsSection,
} from "@/components/portfolio-sections";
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

function Home() {
  return (
    <Container className="space-y-10 pt-8 pb-8 sm:pt-10">
      <section aria-labelledby="profile-name">
        <div className="flex items-center gap-5 sm:gap-7">
          <img
            src="/ayush-pic.jpg"
            alt=""
            width={80}
            height={80}
            className="size-16 shrink-0 rounded-xl object-cover"
          />
          <div className="min-w-0">
            <h1
              id="profile-name"
              className="text-primary text-xl leading-tight font-bold sm:text-2xl"
            >
              {SITE_NAME}
            </h1>
            <p className="text-muted-foreground mt-0.5 text-sm sm:text-base">
              Software Engineer
            </p>
          </div>
        </div>

        <p className="text-muted-foreground mt-7 max-w-xl text-base leading-relaxed font-normal">
          I enjoy building products and experimenting with new technologies. I
          work with React, Next.js, and Node.js, and I’m interested in system
          design.
        </p>

        <ul
          aria-label="Social profiles"
          className="text-muted-foreground mt-3 flex items-center gap-1"
        >
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <SocialLink
                href={href}
                label={label}
                Icon={Icon}
                className="hover:text-primary grid size-8 place-items-center rounded-md transition-colors"
              />
            </li>
          ))}
        </ul>
      </section>

      <ExperienceSection />

      <SkillsSection />
      <ProjectsSection />
    </Container>
  );
}
