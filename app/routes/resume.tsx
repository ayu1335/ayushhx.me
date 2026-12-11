import { IconDownload } from "@tabler/icons-react";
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
    <Container className="pt-8 sm:pt-10">
      <header>
        <h1 className="text-primary text-3xl font-bold">Resume</h1>
        <p className="text-muted-foreground mt-1">
          View and download my professional resume.
        </p>
      </header>
      <hr className="border-border mt-12 mb-7 sm:mt-14" />
      <div className="bg-card relative overflow-hidden rounded-lg border">
        <object
          aria-label="Ayush Thakur's resume"
          data={`${resumeUrl}#toolbar=0&navpanes=0`}
          type="application/pdf"
          className="block h-[75dvh] min-h-96 w-full"
        >
          <p className="p-4">
            <a href={resumeUrl} className="underline">
              Open the resume PDF
            </a>
          </p>
        </object>
        <a
          href={resumeUrl}
          download
          aria-label="Download resume PDF"
          title="Download resume PDF"
          className="absolute top-3 right-5 grid size-10 place-items-center rounded-md bg-black/80 text-white hover:bg-black"
        >
          <IconDownload aria-hidden size={20} />
        </a>
      </div>
    </Container>
  );
}
