import { IconMoon, IconSun } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";
import { useCallback, useRef } from "react";
import { SITE_PAGES } from "@/lib/site";
import Container from "./container";
import { toggleTheme } from "./theme";

const iconButton =
  "text-muted-foreground hover:text-primary hover:bg-muted grid size-9 shrink-0 cursor-pointer place-items-center rounded-full";

const pencil = "pointer-events-none absolute text-red-600 dark:text-red-400";

function endpoint(mark: SVGPathElement, end: boolean) {
  const point = mark.getPointAtLength(end ? mark.getTotalLength() : 0);
  return point.matrixTransform(mark.getScreenCTM()!);
}

function animatePencil(
  previous: SVGPathElement | null,
  current: SVGPathElement,
  trail: SVGPathElement,
) {
  const animations: Animation[] = [];
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return animations;

  let delay = 0;
  let direction = 1;
  if (previous && previous !== current) {
    const bounds = trail.ownerSVGElement!.getBoundingClientRect();
    const forward =
      previous.compareDocumentPosition(current) &
      Node.DOCUMENT_POSITION_FOLLOWING;
    direction = forward ? 1 : -1;
    const from = endpoint(previous, !!forward);
    const to = endpoint(current, !forward);
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const distance = Math.hypot(dx, dy);
    const bends = Math.max(2, Math.round(distance / 24));

    // Join the two open ends with alternating curves in navbar coordinates.
    let path = `M${from.x - bounds.left} ${from.y - bounds.top}`;
    for (let i = 0; i < bends; i++) {
      path += ` q${dx / bends / 2} ${dy / bends / 2 + (i % 2 ? 7 : -7)} ${dx / bends} ${dy / bends}`;
    }
    trail.setAttribute("d", path);

    // The head starts the new circle while the tail is still following it.
    const travel = 80 + distance * 0.8;
    const tail = Math.min(120, travel * 0.85);
    const start = 120;
    const length = tail / travel;
    trail.setAttribute("stroke-dasharray", `${length} 2`);
    animations.push(
      previous.animate(
        { opacity: [1, 1], strokeDashoffset: [0, -direction] },
        { duration: start + tail, easing: "ease-in" },
      ),
      trail.animate(
        { opacity: [1, 1], strokeDashoffset: [length, -1] },
        { delay: start, duration: travel + tail },
      ),
    );
    delay = start + travel;
  }

  animations.push(
    current.animate(
      // Hide the round stroke cap during the delay, especially on reverse draws.
      { visibility: ["hidden", "visible"], strokeDashoffset: [direction, 0] },
      { delay, duration: 350, easing: "ease-out", fill: "backwards" },
    ),
  );
  return animations;
}

export function Navbar() {
  const trail = useRef<SVGPathElement>(null);
  const previous = useRef<SVGPathElement>(null);
  const animations = useRef<Animation[]>([]);
  const activate = useCallback((mark: SVGPathElement | null) => {
    if (!mark || !trail.current) return;
    animations.current.forEach((animation) => animation.cancel());
    animations.current = animatePencil(previous.current, mark, trail.current);
    previous.current = mark;
  }, []);

  return (
    <header className="bg-theme-bg/95 sticky top-0 z-20 backdrop-blur">
      <Container className="flex min-h-14 flex-wrap items-center justify-between gap-x-2 gap-y-0 py-2">
        <nav
          aria-label="Main navigation"
          className="relative flex flex-wrap items-center gap-x-3 sm:gap-x-6"
        >
          <svg
            aria-hidden="true"
            className={`${pencil} inset-0 size-full overflow-visible`}
          >
            <path
              ref={trail}
              pathLength="1"
              opacity="0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          {SITE_PAGES.map((page) => (
            <Link
              key={page.label}
              to={page.to}
              activeOptions={{ exact: true }}
              className="text-muted-foreground hover:text-primary aria-[current=page]:text-primary relative py-2 text-sm font-medium transition-colors sm:text-sm"
            >
              {({ isActive }) => (
                <>
                  {page.label}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 72 36"
                    preserveAspectRatio="none"
                    className={`${pencil} top-0 -left-2 h-full w-[calc(100%+1rem)] sm:-left-3 sm:w-[calc(100%+1.5rem)]`}
                  >
                    <path
                      ref={isActive ? activate : null}
                      pathLength="1"
                      opacity={isActive ? 1 : 0}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeDasharray="1 2"
                      d="M19 7 C40 -1 66 3 69.5 13 C72 21 60 29 43 31.5 C22 35 .5 31 2.5 19 C4 8 35 1 54 5.5"
                    />
                  </svg>
                </>
              )}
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
