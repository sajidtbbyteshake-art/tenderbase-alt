import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(['/solutions/bid-managers', '/solutions/sales-and-business-development', '/sectors/construction'])("matches the content page at %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
  });
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it.each(['advanced-tender-search', 'tender-scoring-system', 'saved-search-tenders-alert', 'track-pin-pipeline', 'tender-alerts-service'])('opens %s without nesting it inside the Overview', (slug) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(`/services/tender-management/${slug}`);
    expect(matches.at(-1)?.routeId).toBe(`/services/tender-management_/${slug}`);
    expect(matches.some(match => match.routeId === '/services/tender-management')).toBe(false);
  });
});
