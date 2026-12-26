import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

import { PortfolioSkeleton } from "@/components/portfolio-skeleton";

export function getRouter() {
  return createRouter({
    routeTree,
    defaultPendingComponent: PortfolioSkeleton,
    defaultPendingMs: 150,
    defaultPendingMinMs: 0,
    scrollRestoration: true,
    defaultPreload: "intent",
  });
}
