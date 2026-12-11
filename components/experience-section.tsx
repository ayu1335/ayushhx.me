import { Link } from "@tanstack/react-router";

export function ExperienceSection({
  fullPage = false,
}: {
  fullPage?: boolean;
}) {
  const CompanyHeading = fullPage ? "h2" : "h3";

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24"
    >
      {fullPage ? (
        <>
          <header>
            <h1
              id="experience-heading"
              className="text-primary text-3xl font-bold"
            >
              Work Experience
            </h1>
            <p className="text-muted-foreground mt-1">
              My work experiences across different companies and roles.
            </p>
          </header>
          <hr className="border-border mt-8 mb-7" />
        </>
      ) : (
        <h2 id="experience-heading" className="text-primary text-xl font-bold">
          Experience
        </h2>
      )}
      <article className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto] sm:gap-x-8">
        <div>
          <CompanyHeading className="text-primary text-lg font-bold">
            OOCPL
          </CompanyHeading>
          <p className="text-muted-foreground mt-0.5 text-sm">
            Software Engineer Intern
          </p>
        </div>
        <div className="text-muted-foreground text-sm sm:text-right">
          <p>Apr 2026 – Jan 2027</p>
        </div>
      </article>
      <div className="mt-5 text-center">
        <Link
          to="/resume"
          className="text-primary hover:bg-muted inline-flex rounded-lg border px-4 py-2 text-sm font-medium transition-colors"
        >
          View résumé
        </Link>
      </div>
    </section>
  );
}
