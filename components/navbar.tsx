import { IconMoon, IconSearch, IconSun, IconX } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import Container from "./container";
import { toggleTheme } from "./theme";

const pages = [
  { to: "/", label: "Home" },
  { to: "/", hash: "experience", label: "Work" },
  { to: "/", hash: "projects", label: "Projects" },
  { to: "/gallery", label: "Gallery" },
  { to: "/resume", label: "Resume" },
] as const;

const iconButton =
  "text-muted-foreground hover:text-primary hover:bg-muted grid size-9 shrink-0 cursor-pointer place-items-center rounded-full";

export function Navbar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!dialog.current?.open) dialog.current?.showModal();
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const matches = pages.filter(({ label }) =>
    label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <header className="bg-theme-bg/95 sticky top-0 z-20 backdrop-blur">
      <Container className="flex min-h-16 flex-wrap items-center justify-between gap-x-2 gap-y-0 py-2">
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-x-4 sm:gap-x-7"
        >
          {pages.map((page) => (
            <Link
              key={page.label}
              to={page.to}
              hash={"hash" in page ? page.hash : undefined}
              activeOptions={{ exact: true, includeHash: true }}
              className="text-muted-foreground hover:text-primary aria-[current=page]:text-primary py-2 text-sm font-medium transition-colors sm:text-base"
            >
              {page.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            aria-label="Search site"
            aria-haspopup="dialog"
            aria-keyshortcuts="Control+K Meta+K"
            className="text-muted-foreground hover:text-primary hover:bg-muted flex h-9 cursor-pointer items-center gap-2 rounded-full px-2 sm:border sm:px-3"
            onClick={() => dialog.current?.showModal()}
          >
            <IconSearch aria-hidden size={17} />
            <kbd className="bg-muted hidden rounded px-1.5 font-sans text-xs sm:inline">
              Ctrl K
            </kbd>
          </button>
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className={iconButton}
          >
            <IconMoon aria-hidden className="size-[18px] dark:hidden" />
            <IconSun aria-hidden className="hidden size-[18px] dark:block" />
          </button>
        </div>
      </Container>

      <dialog
        ref={dialog}
        aria-label="Search site"
        className="bg-card text-foreground fixed inset-x-4 top-[15vh] mx-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border p-4 shadow-xl backdrop:bg-black/30"
        onClose={() => setQuery("")}
      >
        <div className="flex items-center gap-2">
          <input
            type="search"
            aria-label="Find a page or section"
            placeholder="Find a page or section…"
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 rounded-lg border px-3 py-2"
          />
          <button
            type="button"
            aria-label="Close search"
            className={iconButton}
            onClick={() => dialog.current?.close()}
          >
            <IconX aria-hidden size={18} />
          </button>
        </div>
        <div className="mt-3">
          {matches.map((page) => (
            <Link
              key={page.label}
              to={page.to}
              hash={"hash" in page ? page.hash : undefined}
              className="hover:bg-muted focus-visible:bg-muted block rounded-lg px-3 py-2"
              onClick={() => dialog.current?.close()}
            >
              {page.label}
            </Link>
          ))}
          {matches.length === 0 && (
            <p className="text-muted-foreground px-3 py-2">
              No matching pages or sections.
            </p>
          )}
        </div>
      </dialog>
    </header>
  );
}
