import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Layers, MapPin, Wrench } from 'lucide-react';
import { constructionTrades, countBy, ukRegions } from './construction-list-data';
import { dual } from './dual-title';
import { relatedSectors, slugify } from './sector-seo';

const regionCounts = countBy('location');
export function SectorMatrix({ region, trade }: { region?: string | undefined; trade?: string | undefined }) {
  const r = region ? slugify(region) : undefined;
  const t = trade ? slugify(trade) : undefined;
  return <section className="sb-section sx-matrix" aria-label="Browse construction tenders"><div className="tb-wrap">
    <div className="tb-section-head"><h2>{dual(`Browse Construction Tenders by Region`)}</h2><p>Every region and work type has its own page, so you can jump straight to the contracts near you.</p></div>
    <div className="sx-group"><h3><span className="mi-ic"><MapPin size={16} /></span>By region</h3><div className="sx-pills">
      <Link to="/sectors/construction" search={{ trade: t }} aria-current={!region ? 'page' : undefined}>All UK &amp; Ireland</Link>
      {ukRegions.map(x => <Link key={x} to="/sectors/construction" search={{ region: slugify(x), trade: t }} aria-current={region === x ? 'page' : undefined}>{x}<b>{regionCounts.get(x) ?? 0}</b></Link>)}
    </div></div>
    <div className="sx-group"><h3><span className="mi-ic"><Wrench size={16} /></span>By work type{region ? ` in ${region}` : ''}</h3><div className="sx-pills">
      {constructionTrades.map(x => <Link key={x} to="/sectors/construction" search={{ region: r, trade: slugify(x) }} aria-current={trade === x ? 'page' : undefined}>{x}</Link>)}
    </div></div>
    <div className="sx-group"><h3><span className="mi-ic"><Layers size={16} /></span>Related sectors</h3><div className="sx-pills">
      {relatedSectors.map(([label, slug]) => <a key={slug} href={`https://tenderbase.co.uk/sectors/${slug}${r ? `?region=${r}` : ''}`}>{label}{region ? ` in ${region}` : ''}<ArrowUpRight size={12} /></a>)}
    </div></div>
  </div></section>;
}
