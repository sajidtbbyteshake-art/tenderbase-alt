import { Link } from '@tanstack/react-router';
import { ArrowRight, BellRing, ExternalLink } from 'lucide-react';
import { constructionTrades, countBy, filterRegions, tenderExamples, ukRegions } from './construction-list-data';
import { formatGBP, topBuyers } from './construction-insights';
import { slugify } from './sector-seo';

const trial = 'https://tenderbase.co.uk/signup';
const buyers = topBuyers(tenderExamples, 6);
const buyerPeak = Math.max(1, ...buyers.map(b => b.value));
// Rough geographic tile positions: [column, row].
const tiles: Record<string, [number, number]> = { Scotland: [3, 1], 'Northern Ireland': [1, 2], 'North West': [3, 2], 'North East': [4, 2], Ireland: [1, 3], Wales: [2, 3], 'West Midlands': [3, 3], 'Yorkshire and the Humber': [4, 3], 'East Midlands': [5, 3], 'South West': [2, 4], London: [3, 4], 'East of England': [4, 4], 'South East': [3, 5] };
const tradeCounts = countBy('trade');
const regionCounts = countBy('location');
const total = (m: Map<string, number>) => Math.max(1, [...m.values()].reduce((a, b) => a + b, 0));
const peak = Math.max(1, ...filterRegions.map(r => regionCounts.get(r) ?? 0));
const level = (n: number) => (n === 0 ? 0 : Math.min(3, Math.ceil((n / peak) * 3)));

/** Email-alert band, explore-by-work-type, explore-by-location and most active buyers shown under the Construction list. */
export function ConstructionExplore({ region, trade }: { region?: string | undefined; trade?: string | undefined }) {
  const r = region ? slugify(region) : undefined;
  const t = trade ? slugify(trade) : undefined;
  const byCount = [...filterRegions].sort((a, b) => (regionCounts.get(b) ?? 0) - (regionCounts.get(a) ?? 0));
  return <>
    <section className="sx-cta" aria-labelledby="sx-cta-title"><BellRing size={34} aria-hidden="true" /><div className="sx-cta-copy"><h2 id="sx-cta-title">Get {(trade ?? 'construction').toLowerCase()} tenders like these by email</h2><p>Tell us what you do and where you work. Every morning you get the new tenders that fit, from national portals and the buyer portals most services miss.</p></div><div className="sx-cta-act"><a href={trial}>Start free trial<ArrowRight size={15} /></a><small>14-day free trial · No payment today · Plans from £25 a month</small></div></section>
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
    <section className="sx-card" aria-labelledby="sx-buyers-title">
      <h2 id="sx-buyers-title">Most active construction buyers</h2>
      <p className="sx-lead">Public bodies ranked by the combined value of their example notices.</p>
      <ol className="sx-buyers">{buyers.map((b, i) => <li key={b.buyer}><span className="sx-rank">{i + 1}</span><div><strong>{b.buyer}</strong><small>{b.location} · {b.notices} {b.notices === 1 ? 'notice' : 'notices'}</small><i><b style={{ width: `${(b.value / buyerPeak) * 100}%` }} /></i></div><em>{formatGBP(b.value)}</em></li>)}</ol>
    </section>
  </>;
}
