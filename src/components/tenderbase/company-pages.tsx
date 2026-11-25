import { useEffect, useState, type ReactNode, type FormEvent } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Building2, Check, ChevronRight, CircleHelp, FilePenLine, Link2, Mail, MapPin, Phone, Plus, Search, GraduationCap, BadgePoundSterling, Workflow, ListChecks, Users, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from './header';
import { SiteFooter } from './site-footer';
import content from './company-content.json';
import { enquiryEmail, searchFaq } from './company-utils';
import './company-pages.css';

const trial = 'https://tenderbase.co.uk/signup';
const demo = 'https://calendly.com/d/cvrs-3g7-trn/tenderbase-presentation';
function Shell({ children }: { children: ReactNode }) {
  return <><Header /><main className="co-page">{children}</main><SiteFooter /></>;
}
function Hero({ title, label, children }: { title: string; label: string; children: ReactNode }) {
  return <section className="co-hero"><div className="co-wrap"><nav className="co-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={13} /><span>{label}</span></nav><span className="co-eyebrow">TENDERBASE · {label.toUpperCase()}</span><h1>{title}</h1>{children}</div></section>;
}
function TrialButton() { return <Button asChild><a href={trial}>Start your free trial<ArrowRight size={16} /></a></Button>; }
function Paragraphs({ paragraphs }: { paragraphs: string[] }) { return <>{paragraphs.map(p => <p key={p}>{p}</p>)}</>; }
function Editorial({ section }: { section: { title: string; paragraphs: string[] } | undefined }) {
  if (!section) return null;
  return <section className="co-section"><div className="co-wrap co-editorial"><h2>{section.title}</h2><div><Paragraphs paragraphs={section.paragraphs} /></div></div></section>;
}
export function AboutPage() {
  const d = content.about;
  const [story, purpose, help, assurances, numbers, team, company, final] = d.sections;
  return <Shell>
    <Hero title={d.h1} label="About"><p className="co-lead">{d.tagline}</p><p>{d.intro}</p><div className="co-actions"><TrialButton /><Button variant="outline" asChild><Link to="/contact">Talk to our team<ArrowRight size={16} /></Link></Button></div></Hero>
    {numbers && <section className="co-section"><div className="co-wrap"><h2>{numbers.title}</h2><p>{numbers.paragraphs[0]}</p><div className="co-metrics">{[['21K+', 'Buyer profiles'], ['12K+', 'Open tenders'], ['609K+', 'Historical awarded contracts'], ['3K+', 'Contracts closing soon']].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div><p>{numbers.paragraphs[1]}</p><p className="co-date">As of November 2026</p></div></section>}
    <Editorial section={story} /><Editorial section={purpose} />
    {help && <section className="co-section"><div className="co-wrap"><h2>{help.title}</h2><div className="co-help-grid">{help.paragraphs.map((p, index) => {
      const Icon = [Search, Building2, FilePenLine][index] ?? Search;
      const item = [{ title: 'Find and shortlist', to: '/services/tender-management' as const }, { title: 'Research buyers and suppliers', to: '/services/market-insights' as const }, { title: 'Get expert bid support', to: '/services/bid-services' as const }][index];
      if (!item) return null;
      return <article key={p}><Icon size={26} /><h3>{item.title}</h3><p>{p}</p><Link to={item.to} className="co-text-link">Explore service<ArrowRight size={14} /></Link></article>;
    })}</div></div></section>}
    <Editorial section={assurances} />
    {team && <section className="co-section"><div className="co-wrap co-editorial"><div><span className="co-eyebrow"><Users size={18} />Founded in 2018</span><h2>{team.title}</h2></div><div><Paragraphs paragraphs={team.paragraphs} /></div></div></section>}
    {company && <section className="co-section"><div className="co-wrap co-editorial"><h2>{company.title}</h2><div><p>{company.paragraphs[0]}</p><dl className="co-details">{company.paragraphs.slice(1).map(p => {
      const colon = p.indexOf(':'); return <div key={p}><dt>{p.slice(0, colon)}</dt><dd>{p.slice(colon + 1).trim()}</dd></div>;
    })}</dl><div className="co-actions"><a href="https://find-and-update.company-information.service.gov.uk/company/14721045" className="co-text-link" target="_blank" rel="noopener noreferrer">Companies House<ArrowUpRight size={14} /></a><a href="https://tenderbase.co.uk/terms-and-condition" className="co-text-link">Terms and conditions</a><a href="https://tenderbase.co.uk/privacy-policy" className="co-text-link">Privacy policy</a></div></div></div></section>}
    {final && <section className="co-final"><div className="co-wrap"><h2>{final.title}</h2><Paragraphs paragraphs={final.paragraphs} /><div className="co-actions"><TrialButton /><Button variant="outline" asChild><a href="tel:03301331451"><Phone size={16} />0330 1331 451</a></Button></div><p className="co-demo co-date">{d.reviewed}</p></div></section>}
  </Shell>;
}

function ContactForm() {
  const [opened, setOpened] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const read = (key: string) => String(values.get(key) ?? '').trim();
    window.location.href = enquiryEmail({ name: read('name'), email: read('email'), company: read('company'), reason: read('reason'), message: read('message') });
    setOpened(true);
  }
  return <form className="co-form" id="message-form" onSubmit={submit}><h2>Send us a message</h2><div className="co-form-grid">
    <label>Full name<input name="name" autoComplete="name" required maxLength={100} /></label>
    <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
    <label className="co-wide">Company name (optional)<input name="company" autoComplete="organization" maxLength={150} /></label>
    <label className="co-wide">What can we help with?<select name="reason" defaultValue="General question"><option>General question</option><option>Plans and pricing</option><option>Tender search</option><option>Buyer research</option><option>Bid services</option><option>Platform support</option></select></label>
    <label className="co-wide">Your message<textarea name="message" required maxLength={4000} /></label>
  </div><p className="co-form-note">This opens a draft in your email app; send it there to contact our team. <a href="https://tenderbase.co.uk/privacy-policy" className="co-text-link">Privacy policy</a></p><Button type="submit"><Mail size={16} />Prepare email<ArrowRight size={16} /></Button>{opened && <p role="status" className="co-form-status">Your email draft is ready to open. If no email app opens, contact us at <a href="mailto:contact@tenderbase.co.uk">contact@tenderbase.co.uk</a>. Your message has not been sent yet.</p>}</form>;
}
const explore = [
  { Icon: ListChecks, title: 'Tender Management', copy: 'Manage contracts, deadlines and opportunities in one connected workflow for effective bid management and tender process', href: '/services/tender-management' },
  { Icon: FilePenLine, title: 'Bid Writing Service', copy: 'Craft compelling, compliant and persuasive bids and tenders with expert support that turns opportunities into a winning bid.', href: '/services/bid-services' },
  { Icon: GraduationCap, title: 'Tender Training', copy: 'Develop the skills to manage tenders effectively, improve bid writing and strengthen teamwork for more successful submissions', href: 'https://tenderbase.co.uk/services/tender-training-services' },
  { Icon: Search, title: 'Search Tender', copy: 'Search and find UK govt public sector tenders - full contract/frameworks/DPS/Prior information notice', href: '/search-tenders' },
  { Icon: BadgePoundSterling, title: 'Tenderbase Plans', copy: 'Best prices on the market with competitive features. Join today and use all features free for 14 days without any cost.', href: 'https://tenderbase.co.uk/pricing' },
  { Icon: Workflow, title: 'Tender Pipeline', copy: 'Track every frameworks and DPS pipelines across the system.', href: '/services/tender-management/track-pin-pipeline' },
];
export function ContactPage() {
  const d = content.contact;
  return <Shell><Hero title={d.h1} label="Contact"><p>{d.intro}</p><ul className="co-ticks">{d.ticks.map(t => <li key={t}><Check size={15} />{t}</li>)}</ul></Hero>
    <section className="co-section"><div className="co-wrap co-contact-grid"><div><h2>Ways to Reach the Tenderbase Team</h2>{d.channels.map((channel, index) => {
      const Icon = [Mail, Phone, MapPin][index] ?? Mail;
      return <article className="co-channel" key={channel.title}><Icon size={23} /><div><h3>{channel.title}</h3><p>{channel.copy}</p>{index === 0 && <a className="co-text-link" href="mailto:contact@tenderbase.co.uk">contact@tenderbase.co.uk<ArrowUpRight size={14} /></a>}{index === 1 && <a className="co-text-link" href="tel:03301331451">0330 1331 451<ArrowUpRight size={14} /></a>}</div></article>;
    })}</div><ContactForm /></div></section>
    <section className="co-section co-map-section"><div className="co-wrap"><div className="co-map-head"><MapPin size={20} /><div><h2>Our office</h2><a className="co-text-link" href="https://maps.app.goo.gl/6uGcBQLikDtQXhnp7" target="_blank" rel="noreferrer">Tenderbase Ltd., Charles House, Denbigh Road, Essex, SS15 6PY<ArrowUpRight size={14} /></a></div></div><iframe className="co-map" title="Tenderbase office location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d9919.809627856324!2d0.42096500000000003!3d51.569106!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8c71cf3feaa01%3A0x1496e61ec41f4cd5!2sCharles%20House%2C%20Denbigh%20Rd%2C%20Laindon%2C%20Basildon%20SS15%206PY%2C%20UK!5e0!3m2!1sen!2suk" allowFullScreen /></div></section>
    <section className="co-section"><div className="co-wrap"><span className="co-eyebrow">QUICK EXPLORATION</span><h2>You might want to know</h2><div className="co-explore">{explore.map(({ Icon, title, copy, href }) => <a key={title} href={href} className="co-explore-card"><Icon size={22} /><h3>{title}</h3><p>{copy}</p><span className="co-text-link">Learn more<ArrowRight size={14} /></span></a>)}</div></div></section>
    <section className="co-final"><div className="co-wrap"><h2>{d.final.title}</h2><p>{d.final.copy}</p><div className="co-actions"><Button variant="outline" asChild><a href="#message-form">Send us a message<Mail size={16} /></a></Button><TrialButton /></div><p className="co-demo">Prefer a walkthrough? <a href={demo} className="co-text-link">Book a demo<ArrowUpRight size={14} /></a>, and we'll show you around.</p></div></section>
  </Shell>;
}

export function FaqPage() {
  const d = content.faq;
  const hash = useLocation({ select: location => location.hash });
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(-1);
  const groups = searchFaq(query, category);
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  useEffect(() => {
    const id = hash.replace(/^#/, '');
    if (!id) return;
    setCategory(-1);
    setQuery('');
    const frame = requestAnimationFrame(() => {
      const item = document.getElementById(id);
      if (item instanceof HTMLDetailsElement) { item.open = true; item.scrollIntoView({ block: 'center' }); }
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);
  return <Shell><Hero title={d.h1} label="FAQs"><p>{d.description}</p><div className="co-search"><Search size={20} /><input type="search" aria-label="Search questions" placeholder="Search questions, e.g. alerts, plans or CPV codes" value={query} onChange={e => setQuery(e.target.value)} />{query && <Button variant="ghost" size="icon" aria-label="Clear search" onClick={() => setQuery('')}><X size={16} /></Button>}</div></Hero>
    <section className="co-section"><div className="co-wrap co-faq-layout"><nav className="co-category" aria-label="Question categories"><div className="co-category-label">BROWSE BY TOPIC</div><Button variant="ghost" aria-pressed={category === -1} onClick={() => setCategory(-1)}>All questions<span>{d.groups.reduce((sum, group) => sum + group.items.length, 0)}</span></Button>{d.groups.map((group, index) => <Button key={group.title} variant="ghost" aria-pressed={category === index} onClick={() => setCategory(index)}>{group.title}<span>{group.items.length}</span></Button>)}</nav><div><p className="co-results" role="status">{total} {total === 1 ? 'answer' : 'answers'}{query && ` matching “${query}”`}</p>{groups.map(group => <section className="co-faq-group" key={group.title}><h2>{group.title}</h2>{group.items.map(item => <details id={item.id} key={item.id}><summary>{item.question}<Plus size={17} /></summary><p>{item.answer}</p><a href={`#${item.id}`} className="co-text-link"><Link2 size={13} />Link to this answer</a></details>)}</section>)}{total === 0 && <div className="co-empty"><CircleHelp size={28} /><h2>No matching questions</h2><Button variant="outline" onClick={() => { setQuery(''); setCategory(-1); }}>Reset search</Button></div>}</div></div></section>
    <section className="co-final"><div className="co-wrap"><h2>Still have a question?</h2><p>Get in touch with the Tenderbase team.</p><div className="co-actions"><Button asChild><Link to="/contact">Contact us<ArrowRight size={16} /></Link></Button><Button variant="outline" asChild><a href="tel:03301331451"><Phone size={16} />0330 1331 451</a></Button></div></div></section>
  </Shell>;
}