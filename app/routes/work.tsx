import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/container";
import { ExperienceSection } from "@/components/experience-section";
import { pageTitle, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [{ title: pageTitle("Work") }],
    links: [{ rel: "canonical", href: `${SITE_URL}/work` }],
  }),
  component: Work,
});

function Work() {
  return (
    <Container className="py-8 sm:py-10">
      <ExperienceSection fullPage />
    </Container>
  );
}
