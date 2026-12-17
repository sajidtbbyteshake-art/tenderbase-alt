import { dual } from "./dual-title";
import { Link } from '@tanstack/react-router';
import { CalendarClock, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import content from './construction-content.json';
import { ConstructionTenderList } from './construction-list';
import { ConstructionExplore } from './construction-explore';
import { SectorGuide } from './construction-insights.tsx';
import './construction-sme.css';




const trial = 'https://tenderbase.co.uk/signup';
const contact = 'https://tenderbase.co.uk/contact';

export function Construction({ region, trade }: { region?: string | undefined; trade?: string | undefined } = {}) {
  const place = region ?? 'the UK and Ireland';
  const title = trade ? `Find ${trade} Tenders in ${place}` : region ? `Find Construction Tenders & Contracts in ${region}` : 'Find Construction Tenders & Government Contracts';
  const crumb = trade && region ? `${trade} in ${region}` : trade ?? region;
  return <div className="tb-middle sb-page solution-page construction-page construction-lean">
    <div className="sx-top"><nav aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={13} />{crumb ? <><Link to="/sectors/construction">Construction Tenders</Link><ChevronRight size={13} /><span aria-current="page">{crumb}</span></> : <span aria-current="page">Construction Tenders</span>}</nav><p><a href={trial}>Start 14 days free trial</a> and explore beyond tenders &amp; contracts</p><span /></div>
    <ConstructionTenderList key={`${region}-${trade}`} seed={{ region, trade }} header={<header className="sx-hero"><h1>{title}</h1><p>{content.hero.copy}</p></header>} guide={<SectorGuide subject={(trade ?? 'construction').toLowerCase()} place={place} />}>
      <ConstructionExplore region={region} trade={trade} />
    </ConstructionTenderList>

    <section className="sb-section"><div className="tb-wrap construction-faq-grid"><aside className="construction-faq-aside"><h2>{dual(content.faq.title)}</h2><div className="construction-faq-card"><h3>Still unsure?</h3><p>{content.faq.copy}</p><Button variant="outline" asChild><a href={contact}><CalendarClock size={15} />Book a meeting</a></Button></div></aside><div className="solution-faq construction-faq-list">{content.faq.items.map((x, i) => <details key={x.title} name="construction-faq"><summary><span className="construction-faq-num">0{i + 1}</span>{x.title}<span aria-hidden="true" /></summary><p>{x.copy}</p></details>)}</div></div></section>
  </div>;
}
