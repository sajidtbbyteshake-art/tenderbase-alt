import { dual } from "./dual-title";
import { useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Bell, Building2, CalendarClock, Check, ChevronLeft, ChevronRight, ClipboardCheck, FileSearch, HardHat, MapPin, Radar, Search, ShieldCheck, Sparkles, Target, Users, Waypoints } from 'lucide-react';
import { Button } from '@/components/ui/button';
import content from './construction-content.json';
import { ConstructionTenderList, type ListSeed } from './construction-list';
import { constructionTrades, countBy, ukRegions } from './construction-list-data';
import { NoticeTag } from './notice-tag';

const tradeCounts = countBy('trade');
const regionCounts = countBy('location');
const maxTrade = Math.max(...tradeCounts.values());
const maxRegion = Math.max(...regionCounts.values());

function HeroBoard({ pick }: { pick: (seed: ListSeed) => void }) {
  return <div className="tb-ui construction-board"><div className="tb-ui-bar"><span className="tb-ui-dots"><i /><i /><i /></span><HardHat size={15} /><strong>Construction at a glance</strong><small>UK &amp; Ireland</small></div><div className="tb-ui-body">
    <div className="construction-board-stats">{[['All stages', 'Live, awarded & closed'], ['45', 'Construction CPV division'], ['12', 'UK regions']].map(([n, l]) => <div key={l}><strong>{n}</strong><small>{l}</small></div>)}</div>
    <p className="construction-board-label">By work type</p>
    <div className="construction-bars">{constructionTrades.map((t, i) => { const n = tradeCounts.get(t) ?? 0; return <button type="button" key={t} onClick={() => pick({ trade: t })} style={{ ['--w' as string]: `${(n / maxTrade) * 100}%`, ['--d' as string]: `${i * 70}ms` }}><span>{t}</span><i /><b>{n}</b></button>; })}</div>
    <div className="tb-ui-row tb-ui-stagger construction-board-alert"><Bell size={15} className="tb-ui-ico" /><div><strong>New: Social Housing Fire Safety Improvements</strong><small>London Borough of Camden · £2.2m</small></div><span className="tb-match" data-match="excellent">Excellent match</span></div>
  </div></div>;
}

const pipeline = [['PIN', 'Prior information notice', 'Buyer signals upcoming work'], ['Pipeline', 'Pipeline & DPS', 'Framework and DPS call-offs'], ['Pre-Tender', 'Market engagement', 'Talk to the buyer early'], ['Open', 'Tender published', 'Bid with a head start']] as const;
function PipelineVisual() {
  return <div className="tb-ui construction-pipeline"><div className="tb-ui-bar"><span className="tb-ui-dots"><i /><i /><i /></span><CalendarClock size={15} /><strong>Construction pipeline</strong><small>Early notices</small></div><div className="tb-ui-body"><ol>{pipeline.map(([tag, title, copy], i) => <li key={tag} className="tb-ui-stagger" data-on="true" data-current={i === 1 ? 'true' : undefined}><NoticeTag>{tag}</NoticeTag><div><strong>{title}</strong><small>{copy}</small></div></li>)}</ol>
    <div className="tb-ui-row tb-ui-stagger"><Building2 size={15} className="tb-ui-ico" /><div><strong>Leeds City Council</strong><small>Following · PIN: school estate works, next quarter</small></div><span className="tb-ui-toggle" data-on="true" /></div></div></div>;
}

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
function Title({ label, title, copy }: { label: string; title: string; copy?: string }) {
  return <div className="construction-heading"><p className="tb-eyebrow"><span />{label}</p><div className="tb-section-head"><h2>{dual(title)}</h2>{copy && <p>{copy}</p>}</div></div>;
}
function Showcase({ active }: { active: number }) {
  const Icon = [Search, Target, Bell, Building2, Users, ClipboardCheck][active] ?? Search;
  const labels = ['Construction tender search', 'Tender matching', 'Saved searches & alerts', 'Buyer intelligence', 'Supplier intelligence', 'Professional bid support'];
  return <div className="tb-ui construction-showcase" key={active}><div className="tb-ui-bar"><span className="tb-ui-dots"><i /><i /><i /></span><Icon size={15} /><strong>{labels[active]}</strong><small>Platform preview</small></div><div className="tb-ui-body">
    {active < 2 && <><div className="tb-ui-search"><Search size={14} /><span>construction closing next month</span><i className="tb-ui-caret" /></div><div className="tb-ui-chips"><span>Construction</span><span>CPV 45000000</span><span>Closing next month</span></div>{content.latest.rows.slice(0, 3).map((row, i) => <div className="tb-ui-row tb-ui-stagger" key={row.title}><HardHat size={15} className="tb-ui-ico" /><div><strong>{row.title}</strong><small>{row.buyer} · {row.value}</small></div><span className="tb-match" data-match={matches[i]}>{matchLabels[i]}</span></div>)}</>}
    {active === 2 && <><div className="tb-ui-alert"><Bell size={16} /><div><strong>Groundworks & drainage</strong><small>New matches by email</small></div></div><div className="tb-ui-search"><Search size={14} /><span>groundworks and drainage</span></div><div className="tb-ui-chips"><span>North West</span><span>Minimum contract value</span></div><div className="tb-ui-row"><div><strong>Saved search alert</strong><small>Email notifications</small></div><span className="tb-ui-toggle" data-on="true" /></div></>}
    {active === 3 && <><div className="tb-ui-row"><Building2 size={20} className="tb-ui-ico" /><div><strong>Leeds City Council</strong><small>Construction buyer research</small></div></div>{['Typical contract sizes', 'Preferred suppliers', 'Publishing patterns'].map(x => <div className="tb-ui-row tb-ui-stagger" key={x}><Check size={14} className="tb-ui-ico" /><div><strong>{x}</strong></div><ArrowUpRight size={13} /></div>)}<div className="tb-ui-chips"><span>CPV 45000000</span><span>CPV 71000000</span></div></>}
    {active === 4 && <>{['Who is winning construction work?', 'Your regions', 'UK or UK and Ireland'].map((x, i) => <div className="tb-ui-row tb-ui-stagger" key={x}><span className="tb-ui-avatar"><Users size={13} /></span><div><strong>{x}</strong><small>{i === 0 ? 'Supplier intelligence' : i === 1 ? 'Regional plans' : 'Wider plans'}</small></div><ArrowUpRight size={13} /></div>)}</>}
    {active === 5 && <><div className="tb-ui-chips"><span>Paid services · quoted separately</span></div>{['Bid/no-bid review', 'Bid writing', 'Bid editing'].map(x => <div className="tb-ui-row tb-ui-stagger" key={x}><ClipboardCheck size={16} className="tb-ui-ico" /><div><strong>{x}</strong></div><Check size={14} /></div>)}</>}
  </div></div>;
}

const earlyIcons = [Radar, Waypoints, Bell];
const featureIcons = [Search, Target, Bell, Building2, Users, ClipboardCheck];
const checkIcons = [FileSearch, ClipboardCheck];

export function Construction({ region, trade }: { region?: string | undefined; trade?: string | undefined } = {}) {
  const [list, setList] = useState(0);
  const [feature, setFeature] = useState(0);
  const [seed, setSeed] = useState<ListSeed & { n: number }>({ n: 0, region, trade });
  function pick(next: ListSeed) { setList(0); setSeed(prev => ({ ...next, n: prev.n + 1 })); document.getElementById('construction-latest')?.scrollIntoView({ behavior: 'smooth' }); }
  const [heroLead, heroAccent] = [trade ? `${trade} Tenders in` : region ? 'Construction Tenders and Contracts in' : 'Construction and Infrastructure Tenders in the', region ?? 'UK and Ireland'];
  return <div className="tb-middle sb-page solution-page construction-page">
    <section className="sb-hero construction-hero"><div className="tb-wrap sb-hero-grid"><div><p className="tb-eyebrow construction-eyebrow"><HardHat size={14} />{content.hero.label}</p><h1>{heroLead} <span>{heroAccent}</span></h1><p>{content.hero.copy}</p>
      <div className="sb-ctas"><Button asChild><a href="#construction-latest">Start a free 14-day trial<ArrowRight size={16} /></a></Button><Button variant="outline" asChild><a href="#construction-early"><Bell size={15} />Set alerts for construction tenders</a></Button></div>
      <ul className="sb-ticks">{content.hero.assurances.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul></div>
      <div className="sb-hero-visual construction-hero-visual"><HeroBoard pick={pick} /><span className="construction-float construction-float-top"><Building2 size={16} /><span><strong>{content.hero.capabilities[0]}</strong><small>{content.hero.capabilities[1]}</small></span></span><span className="construction-float construction-float-bottom"><Sparkles size={14} />{content.hero.capabilities[2]}</span></div></div></section>

    <section className="sb-section construction-latest" id="construction-latest"><div className="tb-wrap"><div className="construction-latest-head"><div><h2>{dual(content.latest.title)}</h2><p>{content.latest.copy}</p></div><Button variant="ghost" asChild><a href={trial}>View all tenders<ArrowRight size={15} /></a></Button></div><Tabs labels={['Tenders', 'Awarded', 'Buyers', 'CPVs', 'Closing soon']} active={list} set={setList} name="list" /><Panel name="list" active={list} className="construction-list-panel">
      {(list === 0 || list === 4) && <ConstructionTenderList key={`${list}-${seed.n}-${region}-${trade}`} closing={list === 4} seed={list === 0 ? seed : {}} />}
      {list === 1 && <div className="construction-awards"><ClipboardCheck size={28} /><h3>Awarded construction tenders</h3><p>Start a free trial to open the full details, then check the buyer's earlier awards with buyer intelligence.</p><Button asChild><a href={trial}>Start a free trial to see full details<ArrowRight size={16} /></a></Button></div>}
      {list === 2 && <div className="construction-buyers">{content.latest.rows.map(row => <article key={row.buyer}><Building2 size={21} /><h3>{row.buyer}</h3><p>{row.title}</p><Button variant="ghost" asChild><a href={trial}>Research the buyer<ArrowUpRight size={14} /></a></Button></article>)}</div>}
      {list === 3 && <div className="construction-cpvs">{[['45000000', 'Construction work', 'Building and civil engineering works'], ['71000000', 'Architecture and engineering', 'Professional services']].map(([code, title, copy]) => <article key={code}><HardHat size={22} /><div><span className="construction-code">{code}</span><h3>{title}</h3><p>{copy}</p></div></article>)}<p>Every plan includes a CPV guide.</p></div>}
    </Panel></div></section>

    <section className="sb-section construction-explore"><div className="tb-wrap construction-explore-grid">
      <div><h3>Explore construction tenders by work type</h3><p>Bars compare open tenders in each type of construction work.</p><div className="construction-bars construction-bars-large">{constructionTrades.map((t, i) => { const n = tradeCounts.get(t) ?? 0; return <button type="button" key={t} onClick={() => pick({ trade: t })} style={{ ['--w' as string]: `${(n / maxTrade) * 100}%`, ['--d' as string]: `${i * 70}ms` }}><span>{t}</span><i /><b>{n}</b></button>; })}</div><Button variant="ghost" asChild><a href="#construction-latest" onClick={() => setList(0)}>Show all work types<ArrowRight size={14} /></a></Button></div>
      <div><h3>Explore construction tenders by location</h3><p>Darker tiles have more open construction tenders.</p><div className="construction-tiles">{ukRegions.map(r => { const n = regionCounts.get(r) ?? 0; return <button type="button" key={r} className="construction-tile" style={{ ['--heat' as string]: String(n / maxRegion) }} onClick={() => pick({ region: r })}><small>{r}</small><strong>{n}</strong></button>; })}</div><Button variant="ghost" asChild><a href="#construction-latest" onClick={() => setList(0)}>Browse all locations<ArrowRight size={14} /></a></Button></div>
    </div></section>

    <section className="sb-section" id="construction-early"><div className="tb-wrap"><Title label="Early notices" title={content.early.title} copy={content.early.copy} /><div className="construction-early-grid"><div className="construction-early-cards">{content.early.items.map((item, i) => { const Icon = earlyIcons[i] ?? Radar; return <article key={item.title} className="construction-early-card"><span className="construction-early-num">0{i + 1}</span><span className="construction-early-icon"><Icon size={20} /></span><h3>{item.title}</h3><p>{item.copy}</p></article>; })}</div><PipelineVisual /></div></div></section>

    <section className="sb-section"><div className="tb-wrap"><Title label="Bid decision" title={content.checks.title} copy={content.checks.copy} /><div className="construction-checks">{content.checks.items.map((group, i) => { const Icon = checkIcons[i] ?? FileSearch; return <article key={group.title} className="construction-check-card"><span className="construction-check-head"><span className="construction-early-icon"><Icon size={18} /></span><small>Check {i + 1}</small></span><h3>{group.title}</h3><ul>{group.items.map(x => <li key={x}><span><Check size={13} /></span>{x}</li>)}</ul></article>; })}</div><div className="construction-check-note"><ShieldCheck size={22} /><p>{content.checks.note}</p><Button asChild><a href={support}>Request a professional bid/no-bid review<ArrowRight size={15} /></a></Button></div></div></section>

    <section className="sb-section"><div className="tb-wrap"><Title label="How Tenderbase helps" title={content.features.title} /><div className="construction-features"><div className="construction-feature-list">{content.features.items.map((item, i) => { const Icon = featureIcons[i] ?? Search; return <button type="button" key={item.title} className="construction-feature" data-active={i === feature ? 'true' : undefined} onClick={() => setFeature(i)}><span className="construction-feature-icon"><Icon size={17} /></span><span><h3>{item.title}</h3><p>{item.copy}</p></span></button>; })}</div><div className="construction-feature-visual"><Showcase active={feature} /></div></div><div className="solution-evidence"><div><h3>In practice</h3><p>{content.features.example}</p></div></div></div></section>

    <section className="sb-section construction-final"><div className="tb-wrap construction-final-band"><div><h2>{dual(content.final.title)}</h2><p>{content.final.copy}</p></div><Button asChild><a href={trial}>Start a free 14-day trial<ArrowRight size={16} /></a></Button></div></section>

    <section className="sb-section"><div className="tb-wrap construction-faq-grid"><aside className="construction-faq-aside"><h2>{dual(content.faq.title)}</h2><div className="construction-faq-card"><h3>Still unsure?</h3><p>{content.faq.copy}</p><Button variant="outline" asChild><a href={contact}><CalendarClock size={15} />Book a meeting</a></Button></div></aside><div className="solution-faq construction-faq-list">{content.faq.items.map((x, i) => <details key={x.title} name="construction-faq"><summary><span className="construction-faq-num">0{i + 1}</span>{x.title}<span aria-hidden="true" /></summary><p>{x.copy}</p></details>)}</div></div></section>
  </div>;
}
