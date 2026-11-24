import { Link } from '@tanstack/react-router';
import { MapPin, Search } from 'lucide-react';
import { ukRegions } from './construction-list-data';
import { relatedSectors, slugify } from './sector-seo';

export function SectorMatrix({ region, trade }: { region?: string | undefined; trade?: string | undefined }) {
  const r = region ? slugify(region) : undefined;
  const t = trade ? slugify(trade) : undefined;
  const where = region ?? 'the UK';
  return <section className="sb-section loc-links" aria-label="More construction tenders"><div className="tb-wrap">
    <div className="loc-links-row">
      <div className="loc-links-head"><h2>Other locations</h2><p>Browse construction tenders in other UK nations and regions.</p></div>
      <ul>
        {region && <li><Link to="/sectors/construction" search={{ trade: t }}><MapPin size={14} />Construction tenders across the UK</Link></li>}
        {ukRegions.filter(x => x !== region).map(x => <li key={x}><Link to="/sectors/construction" search={{ region: slugify(x), trade: t }}><MapPin size={14} />Construction tenders in {x}</Link></li>)}
      </ul>
    </div>
    <div className="loc-links-row">
      <div className="loc-links-head"><h2>Related sectors</h2><p>Other sectors with public sector spend in {where}.</p></div>
      <ul>{relatedSectors.map(([label, slug]) => <li key={slug}><a href={`https://tenderbase.co.uk/sectors/${slug}${r ? `?region=${r}` : ''}`}><Search size={14} />{label} tenders in {where}</a></li>)}</ul>
    </div>
  </div></section>;
}
