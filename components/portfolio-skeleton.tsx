import { useRouterState } from "@tanstack/react-router";
import Container from "./container";

function Block({ className }: { className: string }) {
  return <div className={`rounded-md bg-foreground/10 ${className}`} />;
}

export function PortfolioSkeleton() {
  const path = useRouterState({ select: (state) => state.location.pathname });

  return (
    <Container className="py-8 sm:py-10">
      <span role="status" className="sr-only">Loading portfolio content</span>
      <div aria-hidden="true" className="space-y-8 motion-safe:animate-pulse">
        {path === "/" && (
          <div className="flex items-center gap-5 sm:gap-7">
            <Block className="size-16 rounded-xl" />
            <div className="space-y-2">
              <Block className="h-6 w-36" />
              <Block className="h-4 w-28" />
            </div>
          </div>
        )}
        <div className="space-y-3">
          <Block className={path === "/" || path === "/gallery" ? "h-4 w-full" : "h-8 w-40"} />
          <Block className="h-4 w-3/4" />
        </div>
        {path === "/gallery" ? (
          <div className="grid gap-4 min-[480px]:grid-cols-2 md:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => <Block key={i} className="aspect-[3/4] rounded-xl" />)}
          </div>
        ) : path === "/resume" ? (
          <Block className="h-[75dvh] min-h-96" />
        ) : path === "/projects" ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => <Block key={i} className="h-36" />)}
          </div>
        ) : (
          <div className="space-y-4">
            <Block className="h-6 w-32" />
            <Block className="h-4 w-44" />
            <Block className="mx-auto h-9 w-28" />
            {path === "/" && (
              <div className="flex flex-wrap gap-2 pt-8">
                {[0, 1, 2, 3, 4].map((i) => <Block key={i} className="h-7 w-20" />)}
              </div>
            )}
          </div>
        )}
      </div>
    </Container>
  );
}
