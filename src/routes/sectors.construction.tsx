import { createFileRoute } from '@tanstack/react-router';
import { zodValidator } from '@tanstack/zod-adapter';
import { z } from 'zod';
import { Header } from '@/components/tenderbase/header';
import { Preserved } from '@/components/tenderbase/preserved';
import { Construction } from '@/components/tenderbase/construction';
import { SectorMatrix } from '@/components/tenderbase/sector-matrix';
import { constructionSeo, regionFromSlug, tradeFromSlug } from '@/components/tenderbase/sector-seo';

const search = z.object({ region: z.string().optional(), trade: z.string().optional() });

export const Route = createFileRoute('/sectors/construction')({
  validateSearch: zodValidator(search),
  loaderDeps: ({ search }) => ({ region: search.region, trade: search.trade }),
  loader: ({ deps }) => ({ region: regionFromSlug(deps.region) ?? null, trade: tradeFromSlug(deps.trade) ?? null }),
  component: ConstructionPage,
  head: ({ loaderData }) => {
    const seo = constructionSeo(loaderData?.region ?? undefined, loaderData?.trade ?? undefined);
    return {
      meta: [
        { title: `${seo.title} | Tenderbase` },
        { name: 'description', content: seo.description },
        { property: 'og:title', content: `${seo.title} | Tenderbase` },
        { property: 'og:description', content: seo.description },
        { property: 'og:url', content: seo.url },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'robots', content: 'index,follow' },
      ],
      links: [{ rel: 'canonical', href: seo.url }],
      scripts: [{ type: 'application/ld+json', children: JSON.stringify(seo.breadcrumb) }],
    };
  },
});
function ConstructionPage() {
  const { region, trade } = Route.useLoaderData();
  const r = region ?? undefined, t = trade ?? undefined;
  return <><Header /><main><Construction region={r} trade={t} /><SectorMatrix region={r} trade={t} /></main><Preserved section="bottom" part="footer" /></>;
}
