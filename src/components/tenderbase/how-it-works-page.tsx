import { Link } from '@tanstack/react-router';
import { ArrowRight, BarChart3, Bell, Building2, CalendarClock, Check, ChevronRight, FileText, Folder, Handshake, ListChecks, Search, Send, Trophy, UserRound, Users, Workflow } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Header } from './header';
import { SiteFooter } from './site-footer';
import { howContent as c, type HowStep } from './how-it-works-content';
import './how-it-works.css';

const tones = ['teal', 'orange', 'blue', 'violet', 'green'];
const icons = [Search, Workflow, FileText, BarChart3, Handshake];
const pointIcons: Record<string, typeof Search> = { 'Buyer activity': Building2, 'Contract awards': Trophy, 'Competitor intelligence': Users, 'Decision-maker information': UserRound, 'Tender pipeline': Workflow, 'Task management': ListChecks, Folders: Folder, 'Deadline tracking': CalendarClock };

function Visual({ i }: { i: number }) {
  if (i === 0) return <div className="hw-mock" aria-hidden="true">
    <div className="hw-search"><Search size={16} /><span>Grounds maintenance contracts in Kent</span></div>
    <div className="hw-chips"><span>Tender</span><span>South East</span><span>£50k–£250k</span><span>Open</span></div>
    {[['Excellent match', 'exc', 'Grounds Maintenance Services 2026–29'], ['Good match', 'good', 'Parks and Open Spaces Upkeep'], ['Potential match', 'pot', 'Highways Verge Cutting Framework']].map(([m, k, t]) => <div className="hw-row" key={t}><strong>{t}</strong><span className={`hw-match ${k}`}>{m}</span></div>)}
    <div className="hw-alert"><Bell size={14} />Alert saved · new matches sent daily</div>
  </div>;
  if (i === 2) return <div className="hw-mock" aria-hidden="true">
    <span className="hw-stage">Tender · Open</span><strong className="hw-title">Grounds Maintenance Services 2026–29</strong>
    <dl className="hw-dl"><div><dt>Value</dt><dd>£180,000</dd></div><div><dt>Duration</dt><dd>36 months</dd></div><div><dt>Deadline</dt><dd>14 days left</dd></div></dl>
    {['Specification.pdf', 'Pricing schedule.xlsx'].map(f => <div className="hw-doc" key={f}><FileText size={15} />{f}</div>)}
    <div className="hw-doc req"><Send size={15} />Request further documents</div>
  </div>;
  if (i === 4) return <div className="hw-mock hw-flow" aria-hidden="true">
    {['Share the opportunity', 'Writers review & quote', 'Agree scope & terms', 'Bid preparation support', 'You approve & submit'].map((s, n) => <div key={s} className="hw-flow-step"><span>{n + 1}</span>{s}</div>)}
  </div>;
  return null;
}

function Step({ s, i }: { s: HowStep; i: number }) {
  const Icon = icons[i] ?? Search;
  const grid = !!s.points;
  return <section id={s.id} className={`hw-step tone-${tones[i]} ${i % 2 ? 'flip' : ''} ${grid ? 'grid' : ''}`}>
    <div className="hw-wrap hw-step-inner">
      <div className="hw-copy">
        <span className="hw-badge"><Icon size={16} />Step {i + 1}</span>
        <h2>{s.title}</h2>
        <p>{s.intro}</p>
        {s.list && <ul className="hw-list">{s.list.map(l => <li key={l}><Check size={16} />{l}</li>)}</ul>}
        {s.after && !s.list && <p className="hw-after">{s.after}</p>}
        <a href={s.cta.href} className="hw-link">{s.cta.text}<ArrowRight size={16} /></a>
      </div>
      {grid ? <div className="hw-points">{s.points!.map(p => { const P = pointIcons[p.label] ?? Check; return <div className="hw-point" key={p.label}><P size={20} /><strong>{p.label}</strong><span>{p.copy.charAt(0).toUpperCase() + p.copy.slice(1)}</span></div>; })}</div>
        : <div className="hw-visual"><Visual i={i} />{s.list && s.after && <p className="hw-after small">{s.after}</p>}</div>}
    </div>
  </section>;
}

export function HowItWorksPage(): ReactNode {
  return <><Header /><main className="hw-page">
    <section className="hw-hero"><div className="hw-wrap">
      <nav className="hw-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><span>How Tenderbase works</span></nav>
      <h1>{c.h1}</h1><p>{c.sub}</p>
      <ol className="hw-rail">{c.steps.map((s, i) => { const I = icons[i] ?? Search; return <li key={s.id} className={`tone-${tones[i]}`}><a href={`#${s.id}`}><span className="hw-node"><I size={18} /></span><small>Step {i + 1}</small>{s.short}</a></li>; })}</ol>
    </div></section>
    {c.steps.map((s, i) => <Step key={s.id} s={s} i={i} />)}
    <section className="hw-final"><div className="hw-wrap">
      <h2>{c.final.title}</h2><p>{c.final.copy}</p>
      <div className="hw-actions"><Button asChild><a href="https://tenderbase.co.uk/signup">Start Your Free Trial<ArrowRight size={16} /></a></Button><Button asChild variant="outline"><Link to="/contact">Book a Demo</Link></Button></div>
      <small>{c.final.note}</small>
    </div></section>
  </main><SiteFooter /></>;
}
