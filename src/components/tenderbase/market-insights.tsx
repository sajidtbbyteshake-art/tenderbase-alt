import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, BadgeCheck, Bell, BellRing, Building2, CalendarClock, CalendarRange, ChartColumn, ChartNoAxesCombined, Check, ChevronDown, ChevronRight, CircleAlert, Clock, Contact, Eye, FileCheck2, FileSearch, Filter, Handshake, History, Inbox, Layers, ListFilter, Mail, MapPin, MessageSquare, Network, PoundSterling, Scale, Search, Send, Swords, Target, TrendingUp, UserCheck, UserRound, Users, Wallet, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dual } from './dual-title';
import { Header } from './header';
import { Preserved } from './preserved';
import content from './market-insights-content.json';

export type MiKind = 'overview' | 'buyer' | 'supplier' | 'decision';
type Item = { title: string; copy: string; link?: { text: string; href: string } };
type Section = { label: string; title: string; copy: string; items: Item[]; points: string[]; buttons?: string[]; note?: string };
type Page = { url: string; metaTitle: string; metaDescription: string; sections: Section[]; links: Record<string, string> };
const pages = content as Record<MiKind, Page>;

const base = '/services/market-insights';
export const miPaths = { overview: base, buyer: `${base}/complete-buyer-intel`, supplier: `${base}/complete-supplier-intel`, decision: `${base}/decision-makers-service` } as const;
const labels: Record<MiKind, string> = { overview: 'Market insights overview', buyer: 'Complete Buyer Intel', supplier: 'Complete Supplier Intel', decision: 'Decision Maker Directory' };
const local = [...Object.values(miPaths), '/services/tender-management', '/services/tender-management/track-pin-pipeline', '/services/tender-management/tender-scoring-system', '/solutions/small-businesses'] as const;
const demo = 'https://calendly.com/d/cvrs-3g7-trn/tenderbase-presentation';
const signup = 'https://tenderbase.co.uk/signup';
type Tone = 'tender' | 'blue' | 'green' | 'violet' | 'red' | 'teal';
const tones: Tone[] = ['teal', 'blue', 'tender', 'violet', 'green', 'red'];

function MiLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string | undefined }) {
  const [url, hash] = href.split('#');
  const path = local.find(p => p === url);
  if (path) return <Link to={path} {...(hash ? { hash } : {})} className={className}>{children}</Link>;
  return <a href={href.startsWith('/') ? `https://tenderbase.co.uk${href}` : href} className={className}>{children}</a>;
}

function Copy({ text, links }: { text: string; links: Record<string, string> }) {
  const anchors = Object.keys(links).filter(a => text.includes(a)).sort((a, b) => b.length - a.length);
  if (!anchors.length) return <>{text}</>;
  const re = new RegExp(`(${anchors.map(a => a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return <>{text.split(re).map((part, i) => links[part] ? <MiLink key={i} href={links[part]}>{part}</MiLink> : <span key={i}>{part}</span>)}</>;
}

function Actions({ labels: l }: { labels: string[] }) {
  return <div className="tm-ctas">{l.map((label, i) => <Button key={label} variant={i ? 'outline' : 'default'} asChild><a href={i ? demo : signup}>{i ? <CalendarClock size={16} /> : null}{label}{!i && <ArrowRight size={16} />}</a></Button>)}</div>;
}

export function miHead(kind: MiKind) {
  const p = pages[kind];
  const url = `https://tenderbase-alt.lovable.app${miPaths[kind]}`;
  return { meta: [{ title: p.metaTitle }, { name: 'description', content: p.metaDescription }, { property: 'og:title', content: p.metaTitle }, { property: 'og:description', content: p.metaDescription }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: url }, { name: 'twitter:card', content: 'summary_large_image' }], links: [{ rel: 'canonical', href: url }] };
}

/* Icons per page and section, in content order */
const icons: Record<MiKind, Record<string, LucideIcon[]>> = {
  overview: {
    'The Tools': [Building2, Swords, Contact, Search],
    'How It Fits Together': [Building2, Swords, Users, Scale],
    'Questions It Answers': [PoundSterling, Eye, Swords, Wallet, UserRound, MessageSquare],
    'Plans and Data': [ChartNoAxesCombined, TrendingUp],
  },
  buyer: {
    'What It Fixes': [Search, CircleAlert, PoundSterling, CalendarRange],
    'How It Works': [Search, FileSearch, Scale, Bell],
    'What Each Profile Shows': [Wallet, Handshake, Layers, CalendarRange, Scale, ListFilter],
    'Key Metrics': [FileSearch, PoundSterling, BadgeCheck, ChartColumn],
    'Related Features': [Swords, Contact, Network, Target],
  },
  supplier: {
    'What It Fixes': [Swords, History, Target, Handshake],
    'How It Works': [Search, History, Scale, BellRing],
    'What Each Profile Shows': [ListFilter, Users, History, Layers, MapPin, Handshake],
    'Key Figures': [PoundSterling, TrendingUp, ChartColumn, Scale],
    'Related Features': [Building2, Contact, Network, Target],
  },
  decision: {
    'What It Fixes': [UserRound, Inbox, Network, Clock],
    'How It Works': [Building2, Filter, UserCheck, Send],
    'What Each Profile Includes': [UserRound, BadgeCheck, Building2, Mail, MapPin, Network],
    'When to Make Contact': [MessageSquare, CircleAlert],
    'Related Features': [Building2, Swords, Network, Target],
  },
};
const sectionId = (label: string) => label.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
const flows = ['How It Works', 'How It Fits Together'];

/* Coded hero illustrations — generic shapes only, no invented figures */
function HeroVisual({ kind }: { kind: MiKind }) {
  const rows: [LucideIcon, string, Tone][] = kind === 'supplier'
    ? [[Swords, 'Competitor award history', 'violet'], [Users, 'Buyers they work with', 'blue'], [Handshake, 'Possible teaming partners', 'green']]
    : kind === 'decision'
    ? [[UserRound, 'Name and job title', 'teal'], [Building2, 'Department', 'blue'], [Mail, 'Direct contact details', 'tender']]
    : kind === 'buyer'
    ? [[Wallet, 'Spending history', 'tender'], [Handshake, 'Preferred suppliers', 'violet'], [CalendarRange, 'Publishing pattern', 'green']]
    : [[Building2, 'Who buys', 'blue'], [Swords, 'Who competes', 'violet'], [Contact, 'Who decides', 'tender']];
  const bars = [38, 52, 44, 66, 58, 74, 62, 82, 70, 88, 78, 92];
  return <div className="mi-viz" aria-hidden="true">
    <div className="mi-viz-top"><span className="mi-ic" data-tone="teal"><ChartNoAxesCombined size={16} /></span><div><i className="tm-bar" style={{ width: '62%' }} /><i className="tm-bar" style={{ width: '38%' }} /></div><span className="mi-live">Profile</span></div>
    <div className="mi-viz-chart">{bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
    <ul className="mi-viz-rows">{rows.map(([I, t, tone]) => <li key={t}><span className="mi-ic" data-tone={tone}><I size={15} /></span><span>{t}</span><Check size={15} className="mi-ok" /></li>)}</ul>
  </div>;
}

function Faq({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);
  return <div className="mi-faq">{items.map((it, i) => <div key={it.title} className="mi-faq-item" data-open={open === i}>
    <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span>{it.title}</span><ChevronDown size={18} /></button>
    {open === i && <p>{it.copy}</p>}
  </div>)}</div>;
}

export function MarketInsightsPage({ kind }: { kind: MiKind }) {
  const p = pages[kind];
  const hero = p.sections[0]!;
  const cta = p.sections.find(s => s.label === 'Final CTA');
  const body = p.sections.filter(s => s.label !== 'Hero' && s.label !== 'Final CTA');
  const links = p.links;
  return <><Header /><main className="tm tf mi">
    <section className="tm-hero"><div className="tb-wrap">
      <nav className="tf-breadcrumb" aria-label="Breadcrumb"><MiLink href={base}>Market intelligence</MiLink>{kind !== 'overview' && <><ChevronRight size={13} /><span>{labels[kind]}</span></>}</nav>
      <div className="tm-hero-grid"><div><h1>{dual(hero.title)}</h1><p className="tm-lead">{hero.copy}</p><ul className="tm-ticks">{hero.points.map(pt => <li key={pt}><Check size={16} />{pt}</li>)}</ul><Actions labels={hero.buttons ?? []} />{hero.note && <p className="tm-note">{hero.note}</p>}</div><HeroVisual kind={kind} /></div>
    </div></section>
    <nav className="tm-jump tm-jump-sticky" aria-label="On this page">{body.map(s => <Button asChild key={s.label} variant="ghost"><a href={`#${sectionId(s.label)}`}>{s.label}</a></Button>)}</nav>
    {body.map((s, si) => {
      const set = icons[kind][s.label] ?? [];
      const flow = flows.includes(s.label);
      const faq = s.label === 'FAQs';
      const tools = kind === 'overview' && s.label === 'The Tools';
      const grid = s.items.length === 6 ? ' tf-grid-three' : s.items.length === 2 ? ' mi-two' : '';
      return <section key={s.label} id={sectionId(s.label)} className={`tm-sec${si % 2 === 0 ? ' tm-soft' : ''}`}><div className="tb-wrap">
        <div className="tm-head"><h2>{dual(s.title)}</h2>{s.copy && <p>{s.copy}</p>}</div>
        {faq ? <Faq items={s.items} /> : flow ? <ol className="tm-flow tf-flow">{s.items.map((it, i) => { const I = set[i] ?? Check; return <li key={it.title}><span className="tm-step"><I size={18} /></span><h3>{it.title}</h3><p><Copy text={it.copy} links={links} /></p></li>; })}</ol>
        : <div className={`tf-grid${grid}${tools ? ' mi-tools' : ''}`}>{s.items.map((it, i) => { const I = set[i] ?? Check; const lookup = tools && i === 3; return <article key={it.title} className={`tm-card tf-card mi-card${lookup ? ' mi-lookup' : ''}`}>
          <span className="mi-ic lg" data-tone={tones[i % tones.length]}><I size={20} strokeWidth={1.8} /></span>
          <div><h3>{it.title}</h3><p><Copy text={it.copy} links={links} /></p>
          {it.link && <Button asChild variant="outline" className="tf-card-link tm-outline-cta"><MiLink href={it.link.href}>{it.link.text}<ArrowUpRight size={15} /></MiLink></Button>}</div>
        </article>; })}</div>}
      </div></section>;
    })}
    {cta && <section className="tm-cta"><div className="tb-wrap"><h2>{dual(cta.title)}</h2><p>{cta.copy}</p><Actions labels={cta.buttons ?? []} />{cta.note && <p className="mi-cta-note"><Copy text={cta.note} links={links} /></p>}</div></section>}
    <nav className="tf-suite tb-wrap" aria-label="Market intelligence tools">{(Object.keys(miPaths) as MiKind[]).map(k => <MiLink key={k} href={miPaths[k]} className={k === kind ? 'is-current' : undefined}>{labels[k]}</MiLink>)}</nav>
  </main><Preserved section="bottom" part="footer" /></>;
}
