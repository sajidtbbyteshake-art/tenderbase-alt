import { dual } from "./dual-title";
import { useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Building2, CalendarClock, ClipboardCheck, HardHat, Search } from 'lucide-react';
import { SectorHero } from './sector-hero';
import { Button } from '@/components/ui/button';
import content from './construction-content.json';
import { ConstructionTenderList } from './construction-list';
import { SectorMatrix } from './sector-matrix';




const trial = 'https://tenderbase.co.uk/signup';
const contact = 'https://tenderbase.co.uk/contact';

function Tabs({ labels, active, set, name }: { labels: string[]; active: number; set: (index: number) => void; name: string }) {
  const root = useRef<HTMLDivElement>(null);
  return <div ref={root} role="tablist" aria-label={name} className="tb-tabs sb-scroll-tabs">{labels.map((label, index) => <Button key={label} variant="ghost" role="tab" id={`construction-${name}-${index}`} aria-controls={`construction-${name}-panel`} aria-selected={index === active} tabIndex={index === active ? 0 : -1} onClick={() => set(index)} onKeyDown={event => {
    let next: number;
    if (event.key === 'ArrowRight') next = (index + 1) % labels.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + labels.length) % labels.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = labels.length - 1;
    else return;
    event.preventDefault(); set(next); root.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[next]?.focus();
  }}>{label}</Button>)}</div>;
}
function Panel({ name, active, children, className }: { name: string; active: number; children: ReactNode; className?: string }) {
  return <div id={`construction-${name}-panel`} role="tabpanel" aria-labelledby={`construction-${name}-${active}`} tabIndex={0} className={className}>{children}</div>;
}


const keywords = ['construction tenders', 'building contracts', 'groundworks', 'civil engineering', 'roofing', 'refurbishment', 'demolition', 'fit out', 'cladding', 'highways', 'drainage', 'fire safety', 'asbestos removal', 'mechanical and electrical', 'social housing', 'school buildings', 'construction framework', 'maintenance works'];

const tabCopy = [
  "Tenders here come from UK and Irish councils, NHS bodies, central government and other public buyers. Start a free trial to open the full details, then check the buyer's earlier awards with buyer intelligence.",
  "Prior information notices show construction work that buyers are planning before the formal tender opens, giving you time to talk to the buyer and prepare.",
  "These public bodies are regularly buying construction and infrastructure work. Research their past spending, preferred suppliers and upcoming plans.",
  "See who won recent construction contracts, what they were worth and when they are due for renewal, so you can plan your next bid.",
  "CPV codes are the standard categories buyers use to label construction work. Track the right codes so no relevant notice slips past you.",
];

export function Construction({ region, trade }: { region?: string | undefined; trade?: string | undefined } = {}) {
  const [list, setList] = useState(0);
  // Only the keyword pick is local; region and trade always come from the page address.
  const [keyword, setPick] = useState({ n: 0, query: '' });
  function pick(next: { query: string }) { setList(0); setPick(prev => ({ query: next.query, n: prev.n + 1 })); document.getElementById('construction-latest')?.scrollIntoView({ behavior: 'smooth' }); }
  const [heroLead, heroAccent] = [trade ? `${trade} Tenders in` : region ? 'Construction Tenders and Contracts in' : 'Construction and Infrastructure Tenders in the', region ?? 'UK and Ireland'];
  return <div className="tb-middle sb-page solution-page construction-page construction-lean">
    <SectorHero sector="construction" label={content.hero.label} heading={<>{heroLead} <span>{heroAccent}</span></>} copy={content.hero.copy} ticks={content.hero.assurances} crumb={trade && region ? `${trade} in ${region}` : trade ?? region} listId="construction-latest" />

    <section className="construction-keywords" aria-labelledby="construction-keywords-title"><div className="tb-wrap"><div className="construction-keywords-box"><h2 id="construction-keywords-title"><Search size={16} />Search keywords</h2><div className="construction-keyword-chips">{keywords.map(k => <button type="button" key={k} onClick={() => pick({ query: k })}>{k}</button>)}</div><Button asChild><a href={trial}>Search all notices<ArrowRight size={15} /></a></Button></div></div></section>

    <section className="sb-section construction-latest" id="construction-latest"><div className="tb-wrap"><div className="construction-latest-head"><div><h2>{dual(content.latest.title)}</h2><p>{tabCopy[list] ?? content.latest.copy}</p></div><Button variant="ghost" asChild><a href={trial}>View all tenders<ArrowRight size={15} /></a></Button></div><Tabs labels={['Live Tenders', 'Early Pipeline (PINs)', 'Active Buyers', 'Awarded & Incumbents', 'CPV Codes']} active={list} set={setList} name="list" /><Panel name="list" active={list} className="construction-list-panel">
      {list === 0 && <ConstructionTenderList key={`${keyword.n}-${region}-${trade}`} seed={{ query: keyword.query, region, trade }} />}
      {list === 1 && <div className="construction-awards"><CalendarClock size={28} /><h3>Early pipeline and prior information notices</h3><p>See planned construction work before the formal tender opens, so you can speak to the buyer and prepare early. Start a free trial to open pipeline notices.</p><Button asChild><a href={trial}>Start a free trial to see pipeline notices<ArrowRight size={16} /></a></Button></div>}
      {list === 2 && <div className="construction-buyers">{content.latest.rows.map(row => <article key={row.buyer}><Building2 size={21} /><h3>{row.buyer}</h3><p>{row.title}</p><Button variant="ghost" asChild><a href="/services/market-insights/complete-buyer-intel">Research the buyer<ArrowUpRight size={14} /></a></Button></article>)}</div>}
      {list === 3 && <div className="construction-awards"><ClipboardCheck size={28} /><h3>Awarded contracts and incumbent suppliers</h3><p>Find out who won recent construction contracts, what they were worth and when they come up for renewal. Start a free trial to open the full details.</p><Button asChild><a href={trial}>Start a free trial to see full details<ArrowRight size={16} /></a></Button></div>}
      {list === 4 && <div className="construction-cpvs">{[['45000000', 'Construction work', 'Building and civil engineering works'], ['71000000', 'Architecture and engineering', 'Professional services']].map(([code, title, copy]) => <article key={code}><HardHat size={22} /><div><span className="construction-code">{code}</span><h3>{title}</h3><p>{copy}</p></div></article>)}<p>Every plan includes a CPV guide.</p></div>}
    </Panel></div></section>

    <SectorMatrix region={region} trade={trade} />

    <section className="sb-section construction-final"><div className="tb-wrap construction-final-band"><div><h2>{dual(content.final.title)}</h2><p>{content.final.copy}</p></div><Button asChild><a href={trial}>Start a free 14-day trial<ArrowRight size={16} /></a></Button></div></section>

    <section className="sb-section"><div className="tb-wrap construction-faq-grid"><aside className="construction-faq-aside"><h2>{dual(content.faq.title)}</h2><div className="construction-faq-card"><h3>Still unsure?</h3><p>{content.faq.copy}</p><Button variant="outline" asChild><a href={contact}><CalendarClock size={15} />Book a meeting</a></Button></div></aside><div className="solution-faq construction-faq-list">{content.faq.items.map((x, i) => <details key={x.title} name="construction-faq"><summary><span className="construction-faq-num">0{i + 1}</span>{x.title}<span aria-hidden="true" /></summary><p>{x.copy}</p></details>)}</div></div></section>
  </div>;
}
