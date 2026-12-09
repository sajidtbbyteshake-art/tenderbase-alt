import { Link } from '@tanstack/react-router';
import { ArrowRight, BarChart3, Bookmark, ExternalLink, Layers, MapPin, PoundSterling, Search, Target } from 'lucide-react';
import { constructionTrades, countBy, filterRegions, ukRegions } from './construction-list-data';
import { slugify } from './sector-seo';

const trial = 'https://tenderbase.co.uk/signup';
const benefits = [
  [Search, 'Relevant opportunities', 'Find construction tenders that match your trade and capabilities.'],
  [Layers, 'Search by work type', 'Explore building, civil engineering, M&E, roofing and more.'],
  [MapPin, 'Search by location', 'Focus on opportunities in your preferred regions.'],
  [PoundSterling, 'Filter by contract value', 'Find contracts that fit your commercial capacity.'],
  [Bookmark, 'Save opportunities', 'Keep relevant tenders together for later.'],
  [BarChart3, 'Track your pipeline', 'Monitor from early notices to contract award.'],
] as const;
// Rough geographic tile positions: [column, row].
const tiles: Record<string, [number, number]> = { Scotland: [3, 1], 'Northern Ireland': [1, 2], 'North West': [3, 2], 'North East': [4, 2], Ireland: [1, 3], Wales: [2, 3], 'West Midlands': [3, 3], 'Yorkshire and the Humber': [4, 3], 'East Midlands': [5, 3], 'South West': [2, 4], London: [3, 4], 'East of England': [4, 4], 'South East': [3, 5] };
const tradeCounts = countBy('trade');
const regionCounts = countBy('location');
const total = (m: Map<string, number>) => Math.max(1, [...m.values()].reduce((a, b) => a + b, 0));
const peak = Math.max(1, ...filterRegions.map(r => regionCounts.get(r) ?? 0));
const level = (n: number) => (n === 0 ? 0 : Math.min(3, Math.ceil((n / peak) * 3)));

/** Benefits, explore-by-work-type, explore-by-location and the sign-up band shown under the Construction list. */
export function ConstructionExplore({ region, trade }: { region?: string | undefined; trade?: string | undefined }) {
  const r = region ? slugify(region) : undefined;
  const t = trade ? slugify(trade) : undefined;
  const byCount = [...filterRegions].sort((a, b) => (regionCounts.get(b) ?? 0) - (regionCounts.get(a) ?? 0));
  return <>
    <section className="sx-card" aria-labelledby="sx-benefits-title">
      <h2 id="sx-benefits-title">Find UK Construction Tenders That Fit Your Business</h2>
      <p className="sx-lead">Tenderbase brings together construction and infrastructure opportunities from councils, NHS bodies, central government and other public buyers, so you can focus on the work that matches your trade and region.</p>
      <ul className="sx-benefits">{benefits.map(([Icon, title, copy]) => <li key={title}><span aria-hidden="true"><Icon size={18} /></span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ul>
    </section>
    <section className="sx-card" aria-labelledby="sx-trades-title">
      <h2 id="sx-trades-title">Explore construction tenders by work type</h2>
      <p className="sx-lead">Bars show each work type's share of the example notices.</p>
      <div className="sx-trades">{constructionTrades.map(x => { const n = tradeCounts.get(x) ?? 0; return <Link key={x} to="/sectors/construction" search={{ region: r, trade: slugify(x) }} aria-current={x === trade ? 'page' : undefined}><span>{x}<small>{n}</small></span><ExternalLink size={14} /><i><b style={{ width: `${(n / total(tradeCounts)) * 100}%` }} /></i></Link>; })}</div>
    </section>
    <section className="sx-card" aria-labelledby="sx-loc-title">
      <h2 id="sx-loc-title">Explore construction tenders by location</h2>
      <p className="sx-lead">Darker regions have more example notices.</p>
      <div className="sx-loc">
        <div className="sx-tiles">{filterRegions.map(x => { const [col, row] = tiles[x] ?? [1, 1]; const n = regionCounts.get(x) ?? 0; const style = { gridColumn: col, gridRow: row }; const body = <><span>{x}</span><b>{n}</b></>;
          return ukRegions.includes(x) ? <Link key={x} to="/sectors/construction" search={{ region: slugify(x), trade: t }} data-level={level(n)} style={style} aria-current={x === region ? 'page' : undefined}>{body}</Link> : <div key={x} data-level={level(n)} style={style}>{body}</div>; })}</div>
        <div className="sx-loc-list"><h3>Example notices by region</h3><ul>{byCount.slice(0, 8).map(x => <li key={x}>{ukRegions.includes(x) ? <Link to="/sectors/construction" search={{ region: slugify(x), trade: t }}>{x}</Link> : <span>{x}</span>}<b>{regionCounts.get(x) ?? 0}</b></li>)}</ul>{region && <Link className="sx-all" to="/sectors/construction" search={{ trade: t }}>Show all locations</Link>}</div>
      </div>
    </section>
    <section className="sx-cta"><Target size={34} aria-hidden="true" /><div><h2>Ready to find your next construction contract?</h2><p>14-day free trial · No payment today · Plans from £25 a month</p></div><a href={trial}>Sign up now!<ArrowRight size={15} /></a></section>
  </>;
}
