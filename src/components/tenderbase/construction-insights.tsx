import { BookOpen, ChevronDown } from 'lucide-react';
import { constructionCpv, constructionGuide } from './construction-guide-data';
import { formatGBP, marketSnapshot } from './construction-insights';

type Snapshot = ReturnType<typeof marketSnapshot>;

/** Four figures that follow the active filters; they describe the example notices, never live data. */
export function MarketSnapshot({ data }: { data: Snapshot }) {
  const tiles = [
    ['Example notices', String(data.count), `${data.closingSoon} closing within 14 days`],
    ['Combined value', formatGBP(data.total), 'Across the notices listed'],
    ['Average contract value', formatGBP(data.average), 'Per notice'],
    ['Suitable for SMEs', `${data.smeShare}%`, `${data.sme} of ${data.count} notices`],
  ] as const;
  return <section className="sx-snapshot" aria-label="Market snapshot"><dl>{tiles.map(([label, value, note]) => <div key={label}><dt>{label}</dt><dd>{value}</dd><small>{note}</small></div>)}</dl><p>Snapshot of the example notices below. It updates as you filter.</p></section>;
}

/** Long sector copy kept in the page HTML but collapsed, so the tender list stays near the top. */
export function SectorGuide({ subject, place }: { subject: string; place: string }) {
  return <details className="sx-guide">
    <summary><span className="sx-guide-icon" aria-hidden="true"><BookOpen size={17} /></span><span className="sx-guide-title"><strong>Learn more about {subject} tenders in {place}</strong><small>Who buys, routes to market, what buyers ask for and CPV codes</small></span><ChevronDown size={18} aria-hidden="true" /></summary>
    <div className="sx-guide-body">
      <div className="sx-guide-grid">{constructionGuide.map(x => <section key={x.title}><h2>{x.title}</h2><p>{x.copy}</p></section>)}</div>
      <section className="sx-cpv"><h2>Common construction CPV codes</h2><ul>{constructionCpv.map(([code, label]) => <li key={code}><b>{code}</b><span>{label}</span></li>)}</ul></section>
    </div>
  </details>;
}
