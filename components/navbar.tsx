import { IconMoon, IconSun } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import { SITE_PAGES } from "@/lib/site";
import Container from "./container";
import { toggleTheme } from "./theme";

const iconButton =
  "text-muted-foreground hover:text-primary hover:bg-muted grid size-9 shrink-0 cursor-pointer place-items-center rounded-full";

export function Navbar() {
  return (
    <header className="bg-theme-bg/95 sticky top-0 z-20 backdrop-blur">
      <Container className="flex min-h-14 flex-wrap items-center justify-between gap-x-2 gap-y-0 py-2">
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-x-3 sm:gap-x-6"
        >
          {SITE_PAGES.map((page) => (
            <Link
              key={page.label}
              to={page.to}
              activeOptions={{ exact: true }}
              className="text-muted-foreground hover:text-primary aria-[current=page]:text-primary py-2 text-sm font-medium transition-colors sm:text-sm"
            >
              {page.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle theme"
          onClick={(event) => toggleTheme(event.currentTarget)}
          className={iconButton}
        >
          <IconMoon aria-hidden className="size-[18px] dark:hidden" />
          <IconSun aria-hidden className="hidden size-[18px] dark:block" />
        </button>
      </Container>
    </header>
  );
}
