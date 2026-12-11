import {
  IconBrandAws,
  IconBrandCpp,
  IconBrandDocker,
  IconBrandGit,
  IconBrandGithub,
  IconBrandJavascript,
  IconBrandMongodb,
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandPrisma,
  IconBrandPython,
  IconBrandReact,
  IconBrandTailwind,
  IconBrandTypescript,
  IconDatabase,
  IconServer,
  IconSql,
} from "@tabler/icons-react";
import { projects } from "@/data/portfolio";

const skills = [
  { name: "C++", Icon: IconBrandCpp },
  { name: "Python", Icon: IconBrandPython },
  { name: "JavaScript", Icon: IconBrandJavascript },
  { name: "TypeScript", Icon: IconBrandTypescript },
  { name: "SQL", Icon: IconSql },
  { name: "React", Icon: IconBrandReact },
  { name: "Next.js", Icon: IconBrandNextjs },
  { name: "Node.js", Icon: IconBrandNodejs },
  { name: "Express", Icon: IconServer },
  { name: "MongoDB", Icon: IconBrandMongodb },
  { name: "PostgreSQL", Icon: IconDatabase },
  { name: "Prisma", Icon: IconBrandPrisma },
  { name: "Tailwind CSS", Icon: IconBrandTailwind },
  { name: "Git", Icon: IconBrandGit },
  { name: "GitHub", Icon: IconBrandGithub },
  { name: "Docker (Basic)", Icon: IconBrandDocker },
  { name: "AWS", Icon: IconBrandAws },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24"
    >
      <h2 id="skills-heading" className="text-xl font-bold">
        Skills
      </h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {skills.map(({ name, Icon }) => (
          <li
            key={name}
            className="bg-background ring-border/20 text-muted-foreground flex h-8 items-center gap-2 rounded-xl border px-3 text-sm font-normal ring-2"
          >
            <Icon aria-hidden className="size-4 shrink-0" stroke={1.75} />
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 space-y-6"
    >
      <div className="flex items-center">
        <div className="via-border h-px flex-1 bg-linear-to-r from-transparent to-transparent" />
        <h2
          id="projects-heading"
          className="bg-primary text-background rounded-xl border px-4 py-1 text-sm font-medium"
        >
          My Projects
        </h2>
        <div className="via-border h-px flex-1 bg-linear-to-l from-transparent to-transparent" />
      </div>
      <ProjectGrid />
    </section>
  );
}

export function ProjectGrid({
  heading: Heading = "h3",
}: {
  heading?: "h2" | "h3";
}) {
  return (
    <div className="grid auto-rows-fr gap-3 sm:grid-cols-2">
      {projects.map(({ title, description, technologies }) => (
        <article
          key={title}
          className="bg-card flex flex-col gap-3 rounded-xl border p-6"
        >
          <Heading className="font-semibold">{title}</Heading>
          <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
            {description}
          </p>
          <ul className="mt-auto flex flex-wrap gap-1 pt-2">
            {technologies.map((technology) => (
              <li
                key={technology}
                className="text-muted-foreground rounded-md border px-2 py-1 text-[11px] font-normal"
              >
                {technology}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
