import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/container";
import { ProjectGrid } from "@/components/portfolio-sections";
import { pageTitle, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [{ title: pageTitle("Projects") }],
    links: [{ rel: "canonical", href: `${SITE_URL}/projects` }],
  }),
  component: Projects,
});

function Projects() {
  return (
    <Container className="py-8 sm:py-10">
      <header className="mb-8 sm:mb-10">
        <h1 className="text-primary text-3xl font-bold">Projects</h1>
        <p className="text-muted-foreground mt-1">
          Things I have built, newest first.
        </p>
      </header>
      <ProjectGrid heading="h2" />
    </Container>
  );
}
