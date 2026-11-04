import { useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Bell, Building2, Check, ChevronLeft, ChevronRight, ClipboardCheck, FileText, HardHat, Search, Target, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import content from './construction-content.json';

const trial = 'https://tenderbase.co.uk/signup';
const support = 'https://tenderbase.co.uk/services/bid-services';
const contact = 'https://tenderbase.co.uk/contact';
const matches = ['excellent', 'good', 'potential'] as const;
const matchLabels = ['Excellent match', 'Good match', 'Potential match'];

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
function Controls({ active, count, set, label }: { active: number; count: number; set: (i: number) => void; label: string }) {
  return <div className="tb-slide-controls"><Button variant="outline" size="icon" aria-label={`Previous ${label}`} onClick={() => set((active - 1 + count) % count)}><ChevronLeft size={16} /></Button><span className="solution-counter" aria-live="polite">0{active + 1} / 0{count}</span><Button variant="outline" size="icon" aria-label={`Next ${label}`} onClick={() => set((active + 1) % count)}><ChevronRight size={16} /></Button></div>;
}
function Title({ label, title, copy }: { label: string; title: string; copy?: string }) {
  return <div className="construction-heading"><p className="tb-eyebrow"><span />{label}</p><div className="tb-section-head"><h2>{title}</h2>{copy && <p>{copy}</p>}</div></div>;
}
function Showcase({ active }: { active: number }) {
  const Icon = [Search, Target, Bell, Building2, Users, ClipboardCheck][active] ?? Search;
  const labels = ['Construction tender search', 'Tender matching', 'Saved searches & alerts', 'Buyer intelligence', 'Supplier intelligence', 'Professional bid support'];
  return <div className="tb-ui construction-showcase" key={active}><div className="tb-ui-bar"><span className="tb-ui-dots"><i /><i /><i /></span><Icon size={15} /><strong>{labels[active]}</strong><small>Example</small></div><div className="tb-ui-body">
    {active < 2 && <><div className="tb-ui-search"><Search size={14} /><span>construction closing next month</span><i className="tb-ui-caret" /></div><div className="tb-ui-chips"><span>Construction</span><span>CPV 45000000</span><span>Closing next month</span></div>{content.latest.rows.slice(0, 3).map((row, i) => <div className="tb-ui-row tb-ui-stagger" key={row.title}><HardHat size={15} className="tb-ui-ico" /><div><strong>{row.title}</strong><small>{row.buyer} · {row.value}</small></div><span className="tb-match" data-match={matches[i]}>{matchLabels[i]}</span></div>)}</>}
    {active === 2 && <><div className="tb-ui-alert"><Bell size={16} /><div><strong>Groundworks & drainage</strong><small>New matches by email</small></div></div><div className="tb-ui-search"><Search size={14} /><span>groundworks and drainage</span></div><div className="tb-ui-chips"><span>North West</span><span>Minimum contract value</span></div><div className="tb-ui-row"><div><strong>Saved search alert</strong><small>Email notifications</small></div><span className="tb-ui-toggle" data-on="true" /></div></>}
    {active === 3 && <><div className="tb-ui-row"><Building2 size={20} className="tb-ui-ico" /><div><strong>Leeds City Council</strong><small>Construction buyer research</small></div></div>{['Typical contract sizes', 'Preferred suppliers', 'Publishing patterns'].map(x => <div className="tb-ui-row tb-ui-stagger" key={x}><Check size={14} className="tb-ui-ico" /><div><strong>{x}</strong></div><ArrowUpRight size={13} /></div>)}<div className="tb-ui-chips"><span>CPV 45000000</span><span>CPV 71000000</span></div></>}
    {active === 4 && <>{['Who is winning construction work?', 'Your regions', 'UK or UK and Ireland'].map((x, i) => <div className="tb-ui-row tb-ui-stagger" key={x}><span className="tb-ui-avatar"><Users size={13} /></span><div><strong>{x}</strong><small>{i === 0 ? 'Supplier intelligence' : i === 1 ? 'Regional plans' : 'Wider plans'}</small></div><ArrowUpRight size={13} /></div>)}</>}
    {active === 5 && <><div className="tb-ui-chips"><span>Paid services · quoted separately</span></div>{['Bid/no-bid review', 'Bid writing', 'Bid editing'].map(x => <div className="tb-ui-row tb-ui-stagger" key={x}><ClipboardCheck size={16} className="tb-ui-ico" /><div><strong>{x}</strong></div><Check size={14} /></div>)}</>}
  </div></div>;
}
function TenderList({ closing = false }: { closing?: boolean }) {
  return <div className="construction-table-scroll"><table className="construction-table"><caption>Example construction tenders</caption><thead><tr><th scope="col">Tender Title</th><th scope="col">Buyer</th><th scope="col">Value</th><th scope="col">Deadline</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Details</span></th></tr></thead><tbody>{content.latest.rows.map(row => <tr key={row.title}><th scope="row"><a href={trial}>{row.title}</a></th><td>{row.buyer}</td><td>{row.value}</td><td>{row.deadline}</td><td><span className="construction-status">{row.status}</span></td><td><Button variant="ghost" size="icon" asChild><a href={trial} aria-label={`See details for ${row.title}`}><ArrowUpRight size={15} /></a></Button></td></tr>)}</tbody></table>{closing && <p className="construction-table-note">Example deadlines · earliest first</p>}</div>;
}

export function Construction() {
  const [list, setList] = useState(0);
  const [early, setEarly] = useState(0);
  const [check, setCheck] = useState(0);
  const [feature, setFeature] = useState(0);
  const e = content.early.items[early]; const c = content.checks.items[check]; const f = content.features.items[feature];
  if (!e || !c || !f) return null;
  const EarlyIcon = [FileText, ClipboardCheck, Bell][early] ?? FileText;
  return <div className="tb-middle sb-page solution-page construction-page">
    <section className="sb-hero construction-hero"><div className="tb-wrap"><p className="tb-eyebrow"><HardHat size={15} />{content.hero.label}</p><h1>{content.hero.title}</h1><p>{content.hero.copy}</p><div className="sb-ctas"><Button asChild><a href={trial}>Start a free 14-day trial<ArrowRight size={16} /></a></Button><Button variant="outline" asChild><a href="#construction-early">Set alerts for construction tenders<Bell size={15} /></a></Button></div><ul className="sb-ticks">{content.hero.assurances.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul><div className="construction-capabilities">{content.hero.capabilities.map(x => <span key={x}>{x}</span>)}</div></div></section>

    <section className="sb-section construction-latest" id="construction-latest"><div className="tb-wrap"><Title label="The list" title={content.latest.title} copy={content.latest.copy} /><Tabs labels={['Tenders', 'Awarded', 'Buyers', 'CPVs', 'Closing soon']} active={list} set={setList} name="list" /><Panel name="list" active={list} className="construction-list-panel">
      {(list === 0 || list === 4) && <TenderList closing={list === 4} />}
      {list === 1 && <div className="construction-awards"><ClipboardCheck size={28} /><h3>Awarded construction tenders</h3><p>Start a free trial to open the full details, then check the buyer's earlier awards with buyer intelligence.</p><Button asChild><a href={trial}>Start a free trial to see full details<ArrowRight size={16} /></a></Button></div>}
      {list === 2 && <div className="construction-buyers">{content.latest.rows.map(row => <article key={row.buyer}><Building2 size={21} /><h3>{row.buyer}</h3><p>{row.title}</p><Button variant="ghost" asChild><a href={trial}>Research the buyer<ArrowUpRight size={14} /></a></Button></article>)}</div>}
      {list === 3 && <div className="construction-cpvs">{[['45000000', 'Construction work', 'Building and civil engineering works'], ['71000000', 'Architecture and engineering', 'Professional services']].map(([code, title, copy]) => <article key={code}><HardHat size={22} /><div><span className="construction-code">{code}</span><h3>{title}</h3><p>{copy}</p></div></article>)}<p>Every plan includes a CPV guide.</p></div>}
    </Panel><div className="construction-list-foot"><span>Example notices · not a live feed</span><Button variant="ghost" asChild><a href={trial}>Start a free trial to see full details<ArrowRight size={15} /></a></Button></div></div></section>

    <section className="sb-section" id="construction-early"><div className="tb-wrap"><Title label="Early notices" title={content.early.title} copy={content.early.copy} /><div className="sb-problems"><div className="construction-early-tabs"><Tabs labels={content.early.items.map(x => x.title)} active={early} set={setEarly} name="early" /></div><Panel name="early" active={early} className="sb-problem-card"><div key={early}><div className="sb-icon"><EarlyIcon size={22} /></div><h3>{e.title}</h3><p>{e.copy}</p></div><Controls active={early} count={3} set={setEarly} label="early notice" /></Panel></div></div></section>

    <section className="sb-section"><div className="tb-wrap sb-check-grid"><div><p className="tb-eyebrow"><span />Bid decision</p><h2>{content.checks.title}</h2><p className="sb-lead">{content.checks.copy}</p><p className="sb-note">{content.checks.note}</p><Button variant="ghost" asChild className="sb-link"><a href={support}>Request a professional bid/no-bid review<ArrowUpRight size={16} /></a></Button></div><div className="sb-check-card"><Tabs labels={['Check 1', 'Check 2']} active={check} set={setCheck} name="checks" /><Panel name="checks" active={check} className="sb-check-body"><h3>{c.title}</h3><ul>{c.items.map(x => <li key={x}><span><Check size={13} /></span>{x}</li>)}</ul></Panel></div></div></section>

    <section className="sb-section"><div className="tb-wrap"><Title label="How Tenderbase helps" title={content.features.title} /><Tabs labels={['Search', 'Matching', 'Saved searches', 'Buyer research', 'Competitors', 'Bid support']} active={feature} set={setFeature} name="features" /><Panel name="features" active={feature} className="tb-discovery-layout solution-feature-panel"><div className="tb-feature-copy" key={feature}><span className="tb-index">0{feature + 1} / 06</span><h3>{f.title}</h3><p>{f.copy}</p><Controls active={feature} count={6} set={setFeature} label="construction feature" /></div><div className="tb-search-stage"><Showcase active={feature} /></div></Panel><div className="solution-evidence"><div><h3>Example</h3><p>{content.features.example}</p></div></div></div></section>

    <section className="sb-section solution-final"><div className="tb-wrap"><div className="sb-center-head"><h2>{content.final.title}</h2><p>{content.final.copy}</p></div><div className="sb-ctas"><Button asChild><a href={trial}>Start a free 14-day trial<ArrowRight size={16} /></a></Button></div></div></section>

    <section className="sb-section"><div className="tb-wrap"><Title label="FAQ" title={content.faq.title} /><div className="solution-faq">{content.faq.items.map(x => <details key={x.title} name="construction-faq"><summary>{x.title}<span aria-hidden="true" /></summary><p>{x.copy}</p></details>)}</div><div className="solution-evidence"><div><h3>Still unsure?</h3><p>{content.faq.copy}</p></div><Button variant="outline" asChild><a href={contact}>Book a meeting<ArrowUpRight size={16} /></a></Button></div></div></section>
  </div>;
}