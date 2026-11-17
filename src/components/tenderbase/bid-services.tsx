import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, BadgeCheck, Ban, Briefcase, CalendarClock, Check, CheckCircle2, ChevronDown, ChevronRight, CircleAlert, Clock, CreditCard, FilePen, FileSearch, FileText, GitBranch, Handshake, Hourglass, Layers, ListChecks, Lock, Mail, MessageSquare, PenLine, PoundSterling, Scale, Search, Send, ShieldCheck, Sparkles, Swords, Target, Users, UserCheck, XCircle, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dual } from './dual-title';
import { Header } from './header';
import { Preserved } from './preserved';
import content from './bid-services-content.json';

export type BsKind = 'overview' | 'writing' | 'nobid' | 'editing';
type Item = { title: string; copy: string; link?: { text: string; href: string } };
type Section = { label: string; title: string; copy: string; items: Item[]; points: string[]; buttons: string[] };
type Page = { metaTitle: string; metaDescription: string; sections: Section[] };
const pages = content as Record<BsKind, Page>;

const base = '/services/bid-services';
export const bsPaths = { overview: base, writing: `${base}/end-to-end-bid-writing`, nobid: `${base}/bid-no-bid-decision`, editing: `${base}/bid-editing-polishing` } as const;
const labels: Record<BsKind, string> = { overview: 'Bid services overview', writing: 'End-to-End Bid Writing', nobid: 'Bid/No-Bid Review', editing: 'Bid Editing & Polishing' };
const local = [...Object.values(bsPaths), '/services/market-insights/complete-supplier-intel', '/services/tender-management/tender-scoring-system'] as const;
const request = 'https://tenderbase.co.uk/contact';
const inline: Record<string, string> = { 'Supplier Intel': '/services/market-insights/complete-supplier-intel', 'Tender Scoring System': '/services/tender-management/tender-scoring-system' };
type Tone = 'tender' | 'blue' | 'green' | 'violet' | 'red' | 'teal';
const tones: Tone[] = ['teal', 'blue', 'tender', 'violet', 'green', 'red'];

function BsLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string | undefined }) {
  const path = local.find(p => p === href);
  if (path) return <Link to={path} className={className}>{children}</Link>;
  return <a href={href} className={className}>{children}</a>;
}
function Copy({ text }: { text: string }) {
  const keys = Object.keys(inline).filter(k => text.includes(k));
  if (!keys.length) return <>{text}</>;
  return <>{text.split(new RegExp(`(${keys.join('|')})`)).map((part, i) => inline[part] ? <BsLink key={i} href={inline[part]}>{part}</BsLink> : <span key={i}>{part}</span>)}</>;
}
function Actions({ labels: l }: { labels: string[] }) {
  return <div className="tm-ctas">{l.map(label => <Button key={label} asChild><a href={request}>{label}<ArrowRight size={16} /></a></Button>)}</div>;
}

export function bsHead(kind: BsKind) {
  const p = pages[kind];
  const url = `https://tenderbase-alt.lovable.app${bsPaths[kind]}`;
  return { meta: [{ title: p.metaTitle }, { name: 'description', content: p.metaDescription }, { property: 'og:title', content: p.metaTitle }, { property: 'og:description', content: p.metaDescription }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: url }, { name: 'twitter:card', content: 'summary_large_image' }], links: [{ rel: 'canonical', href: url }] };
}

const icons: Record<BsKind, Record<string, LucideIcon[]>> = {
  overview: { 'Which Service Fits': [Scale, PenLine, FilePen, MessageSquare], 'How We Work': [Search, Users, Mail, ShieldCheck], 'Pricing': [FileSearch, PoundSterling] },
  writing: { 'What It Fixes': [Clock, FileText, Sparkles, Hourglass], 'What You Get': [Target, ListChecks, BadgeCheck, UserCheck], 'How It Works': [Send, FileText, MessageSquare, CheckCircle2], 'What Stays With You': [Lock, Handshake], 'Related Services': [Scale, FilePen] },
  nobid: { 'Warning Signs': [BadgeCheck, PoundSterling, Swords, Users], 'What You Receive': [FileText, Swords, CircleAlert, GitBranch], 'What We Assess': [ListChecks, Briefcase, Clock, CircleAlert], 'How It Works': [Send, FileSearch, MessageSquare, GitBranch], 'Match Score vs Bid/No-Bid Review': [Target, Scale], 'Related Services': [PenLine, FilePen] },
  editing: { 'What the Review Covers': [Search, FileSearch, Layers, ShieldCheck, FilePen, BadgeCheck], 'How It Works': [Send, PoundSterling, MessageSquare, CheckCircle2], 'Review or Full Writing': [FilePen, PenLine], 'Related Services': [Scale, PenLine] },
};
const sectionId = (label: string) => label.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

function HeroVisual({ kind }: { kind: BsKind }) {
  const rows: [LucideIcon, string, Tone][] = kind === 'nobid' ? [[ListChecks, 'Pass/fail requirements', 'teal'], [Users, 'Capacity to bid and deliver', 'blue'], [GitBranch, 'Go/no-go recommendation', 'tender']]
    : kind === 'writing' ? [[Target, 'Bid strategy', 'teal'], [PenLine, 'Responses to the criteria', 'violet'], [BadgeCheck, 'Expert review', 'green']]
    : kind === 'editing' ? [[FileSearch, 'Checked against criteria', 'blue'], [CircleAlert, 'Gaps flagged', 'tender'], [FilePen, 'Wording and tone polished', 'violet']]
    : [[Scale, 'Bid/no-bid review', 'teal'], [PenLine, 'End-to-end bid writing', 'violet'], [FilePen, 'Bid editing and polishing', 'blue']];
  return <div className="mi-viz" aria-hidden="true">
    <div className="mi-viz-top"><span className="mi-ic" data-tone="teal"><FileText size={16} /></span><div><i className="tm-bar" style={{ width: '62%' }} /><i className="tm-bar" style={{ width: '38%' }} /></div><span className="mi-live">Bid</span></div>
    <div className="bs-doc">{[92, 78, 86, 60, 88, 70].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}</div>
    <ul className="mi-viz-rows">{rows.map(([I, t, tone]) => <li key={t}><span className="mi-ic" data-tone={tone}><I size={15} /></span><span>{t}</span><Check size={15} className="mi-ok" /></li>)}</ul>
  </div>;
}

const steps: { icon: LucideIcon; tone: Tone; label: string; title: string; copy: string }[] = [
  { icon: Send, tone: 'teal', label: 'Step 1', title: 'Submit Your Enquiry', copy: 'Share the tender you need help with and your bid support requirements.' },
  { icon: FileText, tone: 'tender', label: 'Step 2', title: 'Receive Your Tender Summary', copy: 'Get a concise overview of the tender, key requirements and submission deadline.' },
  { icon: Users, tone: 'violet', label: 'Step 3', title: 'Strategy Session', copy: 'Meet our team to discuss your capabilities, challenges and key compliance points.' },
  { icon: GitBranch, tone: 'teal', label: 'Step 4', title: 'Get Your Bid/No-Bid Decision', copy: 'Receive our recommendation, backed by a tender breakdown and the outcome of your discussion.' },
  { icon: CreditCard, tone: 'blue', label: 'Step 5 · Go only', title: 'Confirm & Prepare the Bid Plan', copy: 'Make the initial payment and work with our team to agree on the bid plan.' },
  { icon: FilePen, tone: 'green', label: 'Step 6', title: 'Create the First Draft', copy: 'Our bid team prepares the first draft in line with the agreed bid plan and tender requirements.' },
];
function Workflow() {
  return <section id="bid-workflow" className="tm-sec"><div className="tb-wrap">
    <div className="tm-head"><h2>{dual('How a Bid Service Request Moves From Enquiry to First Draft')}</h2></div>
    <ol className="bs-flow">{steps.map((s, i) => { const I = s.icon; const decision = i === 3; return <li key={s.title} className={decision ? 'bs-decision' : ''} data-tone={s.tone}>
      {decision && <span className="bs-badge">Same-day decision</span>}
      <span className="mi-ic lg" data-tone={s.tone}><I size={20} strokeWidth={1.8} /></span>
      <small>{s.label}</small><h3>{s.title}</h3><p>{s.copy}</p>
    </li>; })}</ol>
    <div className="bs-paths">
      <div data-go="true"><CheckCircle2 size={18} /><strong>Go</strong><span>Proceed to bid planning.</span></div>
      <div><XCircle size={18} /><strong>No-go</strong><span>The process ends here.</span></div>
    </div>
    <p className="bs-flow-note"><Ban size={14} />If no-go, the process ends at Step 4. If go, it continues to Step 5.</p>
  </div></section>;
}

function Faq({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);
  return <div className="mi-faq">{items.map((it, i) => <div key={it.title} className="mi-faq-item" data-open={open === i}>
    <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span>{it.title}</span><ChevronDown size={18} /></button>
    {open === i && <p>{it.copy}</p>}
  </div>)}</div>;
}

export function BidServicesPage({ kind }: { kind: BsKind }) {
  const p = pages[kind];
  const hero = p.sections[0]!;
  const cta = p.sections.find(s => s.label === 'Final CTA');
  const body = p.sections.filter(s => s.label !== 'Hero' && s.label !== 'Final CTA');
  return <><Header /><main className="tm tf mi bs">
    <section className="tm-hero"><div className="tb-wrap">
      <nav className="tf-breadcrumb" aria-label="Breadcrumb"><BsLink href={base}>Professional bid services</BsLink>{kind !== 'overview' && <><ChevronRight size={13} /><span>{labels[kind]}</span></>}</nav>
      <div className="tm-hero-grid"><div><h1>{dual(hero.title)}</h1><p className="tm-lead">{hero.copy}</p><ul className="tm-ticks">{hero.points.map(pt => <li key={pt}><Check size={16} />{pt}</li>)}</ul><Actions labels={hero.buttons} /></div><HeroVisual kind={kind} /></div>
    </div></section>
    <nav className="tm-jump tm-jump-sticky" aria-label="On this page">{body.map(s => <Button asChild key={s.label} variant="ghost"><a href={`#${sectionId(s.label)}`}>{s.label}</a></Button>)}{kind === 'overview' && <Button asChild variant="ghost"><a href="#bid-workflow">Workflow</a></Button>}</nav>
    {body.map((s, si) => {
      const set = icons[kind][s.label] ?? [];
      const flow = s.label === 'How It Works';
      const grid = s.items.length === 6 ? ' tf-grid-three' : s.items.length === 2 ? ' mi-two' : '';
      return <div key={s.label}><section id={sectionId(s.label)} className={`tm-sec${si % 2 === 0 ? ' tm-soft' : ''}`}><div className="tb-wrap">
        <div className="tm-head"><h2>{dual(s.title)}</h2>{s.copy && <p>{s.copy}</p>}</div>
        {s.label === 'FAQ' ? <Faq items={s.items} /> : flow ? <ol className="tm-flow tf-flow">{s.items.map((it, i) => { const I = set[i] ?? Check; return <li key={it.title}><span className="tm-step"><I size={18} /></span><h3>{it.title}</h3><p><Copy text={it.copy} /></p></li>; })}</ol>
        : <div className={`tf-grid${grid}`}>{s.items.map((it, i) => { const I = set[i] ?? Check; return <article key={it.title} className="tm-card tf-card mi-card">
          <span className="mi-ic lg" data-tone={tones[i % tones.length]}><I size={20} strokeWidth={1.8} /></span>
          <div><h3>{it.title}</h3><p><Copy text={it.copy} /></p>
          {it.link && <Button asChild variant="outline" className="tf-card-link tm-outline-cta"><BsLink href={it.link.href}>{it.link.text}<ArrowUpRight size={15} /></BsLink></Button>}</div>
        </article>; })}</div>}
      </div></section>{kind === 'overview' && s.label === 'How We Work' && <Workflow />}</div>;
    })}
    {cta && <section className="tm-cta"><div className="tb-wrap"><h2>{dual(cta.title)}</h2><p>{cta.copy}</p><Actions labels={cta.buttons} /></div></section>}
  </main><Preserved section="bottom" part="footer" /></>;
}
