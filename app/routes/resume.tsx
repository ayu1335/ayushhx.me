import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/container";
import { pageTitle, SITE_URL } from "@/lib/site";

const resumeUrl = "/AYUSH_Resume.pdf";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [{ title: pageTitle("Resume") }],
    links: [{ rel: "canonical", href: `${SITE_URL}/resume` }],
  }),
  component: Resume,
});

function Resume() {
  return (
    <Container className="max-w-5xl pt-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-primary text-2xl font-medium">Resume</h1>
        <div className="flex flex-wrap gap-3 text-sm">
          <a href={resumeUrl} className="underline underline-offset-4">
            Open PDF
          </a>
          <a href={resumeUrl} download className="underline underline-offset-4">
            Download PDF
          </a>
        </div>
      </div>
      <object
        aria-label="Ayush Thakur's resume"
        data={resumeUrl}
        type="application/pdf"
        className="bg-card h-[75dvh] min-h-96 w-full rounded-lg border"
      >
        <p className="p-4">
          <a href={resumeUrl} className="underline">
            Open the resume PDF
          </a>
        </p>
      </object>
    </Container>
  );
}
