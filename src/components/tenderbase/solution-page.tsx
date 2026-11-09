import { dual } from "./dual-title";
import { useId, useRef, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Bell, Building2, Check, ChevronLeft, ChevronRight, ClipboardCheck, Radar, Search, Target, Users, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DiscoveryVisual, IntelligenceVisual } from './visuals';
import content from './solution-content.json';

export type SolutionKind = keyof typeof content;
type Action = { text: string; href: string };
const rolePaths = {
  'https://tenderbase.co.uk/solutions-for-small-business': '/solutions/small-businesses',
  'https://tenderbase.co.uk/solutions-for-bid-managers': '/solutions/bid-managers',
  'https://tenderbase.co.uk/solutions-for-sales-and-business-development': '/solutions/sales-and-business-development',
} as const;

function Copy({ html, className }: { html: string; className?: string }) {
  // Only text and verified Tenderbase anchors are extracted from the supplied documents.
  return <p className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
function Actions({ items }: { items: Action[] }) {
  return <div className="sb-ctas">{items.map((a, i) => <Button key={a.href} variant={i === 0 ? 'default' : 'outline'} asChild><a href={a.href}>{a.text}{i === 0 && <ArrowRight size={16} />}</a></Button>)}</div>;
}
function Heading({ title, copy }: { title: string; copy?: string }) {
  return <div className="tb-section-head"><h2>{dual(title)}</h2>{copy && <Copy html={copy} />}</div>;
}
function Tabs({ labels, active, set, name, className = 'tb-tabs sb-scroll-tabs', icons }: { labels: string[]; active: number; set: (i: number) => void; name: string; className?: string; icons?: LucideIcon[] }) {
  const list = useRef<HTMLDivElement>(null);
  return <div ref={list} className={className} role="tablist" aria-label={name}>{labels.map((label, i) => {
    const Icon = icons?.[i];
    return <Button key={label} variant="ghost" role="tab" id={`${name}-tab-${i}`} aria-controls={`${name}-panel`} aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => set(i)} onKeyDown={event => {
      let next: number;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (i + 1) % labels.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (i - 1 + labels.length) % labels.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = labels.length - 1;
      else return;
      event.preventDefault(); set(next); list.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[next]?.focus();
    }}>{Icon && <Icon size={16} />}<span>{label}</span></Button>;
  })}</div>;
}
function Panel({ name, active, children, className }: { name: string; active: number; children: ReactNode; className?: string }) {
  return <div role="tabpanel" id={`${name}-panel`} aria-labelledby={`${name}-tab-${active}`} tabIndex={0} className={className}>{children}</div>;
}
function Controls({ active, count, set, label }: { active: number; count: number; set: (i: number) => void; label: string }) {
  return <div className="tb-slide-controls"><Button variant="outline" size="icon" aria-label={`Previous ${label}`} onClick={() => set((active - 1 + count) % count)}><ChevronLeft size={17} /></Button><span className="solution-counter" aria-live="polite">{String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span><Button variant="outline" size="icon" aria-label={`Next ${label}`} onClick={() => set((active + 1) % count)}><ChevronRight size={17} /></Button></div>;
}
function SupportVisual() {
  return <div className="sb-bid-ui"><div className="sb-bid-head"><ClipboardCheck size={16} /><strong>Professional bid support</strong><span>Paid service</span></div>{['Bid / no-bid review', 'Bid editing & review', 'Bid writing'].map(x => <div className="sb-bid-row" key={x}><Check size={14} /><span>{x}</span></div>)}</div>;
}
function FeatureVisual({ kind, active }: { kind: SolutionKind; active: number }) {
  if (active === 5) return <SupportVisual />;
  if (kind === 'bidManagers') {
    if (active === 3) return <IntelligenceVisual active={2} />;
    if (active === 4) return <IntelligenceVisual active={0} />;
    return <DiscoveryVisual active={[1, 0, 3][active] ?? 0} />;
  }
  if (active === 4) return <DiscoveryVisual active={1} />;
  return <IntelligenceVisual active={[0, 1, 1, 2][active] ?? 0} />;
}

export function SolutionPage({ kind }: { kind: SolutionKind }) {
  const d = content[kind];
  const id = useId().replace(/:/g, '');
  const [problem, setProblem] = useState(0);
  const [feature, setFeature] = useState(0);
  const [check, setCheck] = useState(0);
  const [step, setStep] = useState(0);
  const [row, setRow] = useState(0);
  const [plan, setPlan] = useState(0);
  const [extra, setExtra] = useState(0);
  const p = d.problems.items[problem]; const f = d.features.items[feature];
  const c = d.checks.items[check]; const s = d.steps.items[step];
  const r = d.compare.items[row]; const e = d.pricing.extras[extra];
  if (!p || !f || !c || !s || !r || !e) return null;
  const isBid = kind === 'bidManagers';
  const labels = isBid ? ['Search & alerts', 'Qualification', 'Tasks & deadlines', 'Pipeline', 'Buyer research', 'Bid support'] : ['Buyers', 'Awards', 'Competitors', 'Pipeline', 'Search & alerts', 'Bid support'];
  const icons = isBid ? [Search, Target, ClipboardCheck, Radar, Building2, Users] : [Building2, ClipboardCheck, Users, Radar, Bell, Target];
  const ProblemIcon = [Search, Target, Bell, Building2][problem] ?? Search;
  return <div className="tb-middle sb-page solution-page">
    <section className="sb-hero"><div className="tb-wrap sb-hero-grid"><div><h1>{dual(d.hero.title)}</h1><Copy html={d.hero.copy} /><ul className="sb-ticks">{d.hero.assurances.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul><Actions items={d.hero.actions} /></div><div className="sb-hero-visual">{isBid ? <DiscoveryVisual active={3} /> : <IntelligenceVisual active={0} />}<ul className="solution-capabilities">{d.hero.capabilities.map(x => <li key={x}><Check size={13} />{x}</li>)}</ul></div></div></section>

    <section className="sb-section"><div className="tb-wrap"><Heading title={d.problems.title} copy={d.problems.copy} /><div className="sb-problems"><Tabs labels={d.problems.items.map(x => x.title)} active={problem} set={setProblem} name={`${id}-challenges`} className="sb-problem-list" /><Panel name={`${id}-challenges`} active={problem} className="sb-problem-card"><div key={problem}><div className="sb-icon"><ProblemIcon size={22} /></div><h3>{p.title}</h3><Copy html={p.copy} /></div><Controls active={problem} count={d.problems.items.length} set={setProblem} label="challenge" /></Panel></div></div></section>

    <section className="sb-section sb-soft"><div className="tb-wrap"><Heading title={d.features.title} copy={d.features.copy} /><Tabs labels={labels} icons={icons} active={feature} set={setFeature} name={`${id}-features`} /><Panel name={`${id}-features`} active={feature} className="tb-discovery-layout solution-feature-panel"><div className="tb-feature-copy" key={feature}><span className="tb-index">0{feature + 1} / 06</span><h3>{f.title}</h3><Copy html={f.copy} /><Controls active={feature} count={6} set={setFeature} label="feature" /></div><div className="tb-search-stage"><FeatureVisual kind={kind} active={feature} /></div></Panel><div className="solution-evidence"><div><h3>{d.features.evidence.title}</h3><Copy html={d.features.evidence.copy} /></div><Button variant="outline" asChild><a href={d.features.evidence.action.href}>{d.features.evidence.action.text}<ArrowUpRight size={16} /></a></Button></div></div></section>

    <section className="sb-section"><div className="tb-wrap sb-check-grid"><div><h2>{dual(d.checks.title)}</h2><Copy html={d.checks.copy} className="sb-lead" /><Copy html={d.checks.note} className="sb-note" /><Button variant="ghost" asChild className="sb-link"><a href={d.checks.action.href}>{d.checks.action.text}<ArrowUpRight size={16} /></a></Button></div><div className="sb-check-card"><Tabs labels={['Check 1', 'Check 2']} active={check} set={setCheck} name={`${id}-checks`} className="sb-toggle" /><Panel name={`${id}-checks`} active={check} className="sb-check-body"><div key={check}><h3>{c.title}</h3><ul>{c.items.map(x => <li key={x}><span><Check size={13} /></span>{x}</li>)}</ul></div></Panel></div></div></section>

    <section className="sb-section sb-soft"><div className="tb-wrap"><div className="sb-center-head"><h2>{dual(d.steps.title)}</h2></div><Tabs labels={d.steps.items.map(x => x.title)} active={step} set={setStep} name={`${id}-steps`} className="sb-stepper" /><Panel name={`${id}-steps`} active={step} className="sb-step-card"><span className="sb-step-num">0{step + 1}</span><div key={step}><h3>{s.title}</h3><Copy html={s.copy} /></div><Controls active={step} count={4} set={setStep} label="step" /></Panel></div></section>

    <section className="sb-section"><div className="tb-wrap"><Heading title={d.compare.title} copy={d.compare.copy} /><div className="sb-compare"><Tabs labels={d.compare.items.map(x => x[0] ?? '')} active={row} set={setRow} name={`${id}-compare`} className="sb-compare-list" /><Panel name={`${id}-compare`} active={row} className="sb-compare-cards"><div className="sb-vs is-free"><small>{d.compare.label}</small><p>{r[1]}</p></div><div className="sb-vs-mark">vs</div><div className="sb-vs is-tb"><small>Tenderbase</small><p>{r[2]}</p><Check size={16} /></div></Panel></div></div></section>

    <section className="sb-section sb-soft"><div className="tb-wrap"><div className="sb-center-head"><h2>{dual(d.pricing.title)}</h2><Copy html={d.pricing.copy} /></div><div className="sb-plans">{d.pricing.plans.map((x, i) => <Button key={x.title} variant="ghost" className="sb-plan" aria-pressed={plan === i} aria-controls={`${id}-plan-details`} onClick={() => setPlan(i)}><span className="sb-plan-name">{x.title}</span><span className="sb-price"><strong>{x.price}</strong> a month</span></Button>)}</div><div id={`${id}-plan-details`} className="solution-plan-details" aria-live="polite"><Copy html={d.pricing.plans[plan]?.copy ?? ''} /></div><div className="solution-extras"><Tabs labels={d.pricing.extras.map(x => x.title)} active={extra} set={setExtra} name={`${id}-extras`} className="sb-toggle" /><Panel name={`${id}-extras`} active={extra} className="sb-extra-body"><h3>{e.title}</h3><Copy html={e.copy} /></Panel><Button variant="outline" asChild><a href={d.pricing.action.href}>{d.pricing.action.text}<ArrowRight size={16} /></a></Button></div></div></section>

    <section className="sb-section"><div className="tb-wrap"><div className="sb-center-head"><h2>{dual(d.faq.title)}</h2></div><div className="solution-faq">{d.faq.items.map(x => <details key={x.title} name={`${id}-faq`}><summary>{x.title}<span aria-hidden="true" /></summary><Copy html={x.copy} /></details>)}</div>{d.faq.action && <Button variant="ghost" asChild className="solution-resource-link"><a href={d.faq.action.href}>{d.faq.action.text}<ArrowRight size={16} /></a></Button>}</div></section>

    <section className="sb-section sb-soft"><div className="tb-wrap"><div className="sb-center-head"><h2>{dual(d.roles.title)}</h2></div><div className="sb-roles">{d.roles.items.map(x => {
      const path = rolePaths[x.href as keyof typeof rolePaths];
      if (!path) return null;
      return <Link key={x.title} to={path}><div className="sb-icon"><Users size={20} /></div><div><strong>{x.title}</strong><Copy html={x.copy} /></div><ArrowUpRight size={18} /></Link>;
    })}</div></div></section>
    <section className="sb-section solution-final"><div className="tb-wrap"><div className="sb-center-head"><p className="tb-eyebrow">{d.final.label}</p><h2>{dual(d.final.title)}</h2><Copy html={d.final.copy} /></div><Actions items={d.final.actions} /></div></section>
  </div>;
}