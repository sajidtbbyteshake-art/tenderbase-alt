import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, ChevronRight, Search, ChartNoAxesCombined, FilePenLine, BadgePoundSterling, Headphones, ShieldCheck, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroPhoto from '@/assets/about-public-contracts.jpg.asset.json';
import workspacePhoto from '@/assets/about-bid-workspace.jpg.asset.json';
import { Header } from './header';
import { SiteFooter } from './site-footer';
import { CompanyCulture } from './company-culture';
import content from './company-content.json';
import './company-pages.css';
import './about-page.css';

const trial = 'https://tenderbase.co.uk/signup';
function TrialButton() { return <Button asChild><a href={trial}>Start your free trial<ArrowRight size={16} /></a></Button>; }
function Paragraphs({ paragraphs }: { paragraphs: string[] }) { return paragraphs.map(p => <p key={p}>{p}</p>); }

export function AboutContent() {
  const d = content.about;
  const section = (title: string) => d.sections.find(s => s.title === title);
  const story = section('Our Story');
  const purpose = section('Our Purpose and What We Believe');
  const helps = section('How Tenderbase Helps You Bid');
  const assurances = section('What You Can Count On From Us');
  const numbers = section('Tenderbase in Numbers');
  const company = section('Company Details You Can Check');
  const final = section('Get Started With Tenderbase, or Talk to Us First');
  const stageIcons = [Search, ChartNoAxesCombined, FilePenLine];
  const stageTitles = ['Find the right opportunity', 'Understand the buyer', 'Build a stronger bid'];
  const assuranceIcons = [BadgePoundSterling, Headphones, ShieldCheck];
  const assuranceTitles = ['Clear plans and pricing', 'Support when you need it', 'Try it before you commit'];
  return <><Header /><main className="co-page ab-page">
    <section className="ab-hero"><img className="ab-hero-photo" src={heroPhoto.url} alt="Westminster and public buildings along the River Thames" fetchPriority="high" /><div className="co-wrap"><div className="ab-hero-copy">
      <nav className="co-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={13} /><span>About</span></nav>
      <span className="co-eyebrow">TENDERBASE · ABOUT</span><h1>{d.h1}</h1><p className="ab-tagline">{d.tagline}</p><p>{d.intro}</p>
      <div className="co-actions"><TrialButton /><Button variant="outline" asChild><Link to="/contact">Contact us<ArrowRight size={16} /></Link></Button></div>
    </div></div></section>
    {numbers && <section className="co-section ab-numbers"><div className="co-wrap"><div className="ab-section-heading"><h2>{numbers.title}</h2><p>As of November 2026</p></div><div className="co-metrics">{[['21K+', 'Buyer profiles'], ['12K+', 'Open tenders'], ['609K+', 'Historical awarded contracts'], ['3K+', 'Contracts closing soon']].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div><p className="ab-coverage">{numbers.paragraphs[1]}</p></div></section>}
    {story && <section className="co-section"><div className="co-wrap ab-story"><div className="ab-story-heading"><span className="co-eyebrow">WHERE IT BEGAN</span><h2>{story.title}</h2><span className="ab-story-year">2018</span><span className="ab-story-caption">Making public contracts more accessible.</span></div><div><Paragraphs paragraphs={story.paragraphs} /></div></div></section>}
    {purpose && <section className="co-section ab-purpose"><div className="co-wrap ab-purpose-grid"><img className="ab-purpose-photo" src={workspacePhoto.url} alt="Tender documents, a notebook and research materials on a working desk" loading="lazy" /><div><span className="co-eyebrow">A FAIR OPPORTUNITY</span><h2>{purpose.title}</h2><Paragraphs paragraphs={purpose.paragraphs} /></div></div></section>}
    {helps && <section className="co-section"><div className="co-wrap"><div className="ab-bidding-heading"><span className="co-eyebrow">FROM DISCOVERY TO SUBMISSION</span><h2>{helps.title}</h2></div><div className="ab-stages">{helps.paragraphs.map((paragraph, index) => { const Icon = stageIcons[index] ?? Search; return <article className="ab-stage" key={paragraph}><Icon size={30} /><h3>{stageTitles[index]}</h3><p>{paragraph}</p></article>; })}</div></div></section>}
    <CompanyCulture />
    {assurances && <section className="co-section"><div className="co-wrap ab-assurances"><div><span className="co-eyebrow">OUR COMMITMENT</span><h2>{assurances.title}</h2></div><div>{assurances.paragraphs.map((paragraph, index) => { const Icon = assuranceIcons[index] ?? ShieldCheck; return <div className="ab-assurance" key={paragraph}><Icon size={25} /><div><h3>{assuranceTitles[index]}</h3><p>{paragraph}</p></div></div>; })}</div></div></section>}
    {company && <section className="co-section"><div className="co-wrap co-editorial"><h2>{company.title}</h2><div><p>{company.paragraphs[0]}</p><dl className="co-details">{company.paragraphs.slice(1).map(p => { const colon = p.indexOf(':'); return <div key={p}><dt>{p.slice(0, colon)}</dt><dd>{p.slice(colon + 1).trim()}</dd></div>; })}</dl><div className="co-actions"><a href="https://find-and-update.company-information.service.gov.uk/company/14721045" className="co-text-link" target="_blank" rel="noopener noreferrer">Companies House<ArrowUpRight size={14} /></a><a href="https://tenderbase.co.uk/terms-and-condition" className="co-text-link">Terms and conditions</a><a href="https://tenderbase.co.uk/privacy-policy" className="co-text-link">Privacy policy</a></div></div></div></section>}
    {final && <section className="co-final"><div className="co-wrap"><h2>{final.title}</h2><Paragraphs paragraphs={final.paragraphs} /><div className="co-actions"><TrialButton /><Button variant="outline" asChild><a href="tel:03301331451"><Phone size={16} />0330 1331 451</a></Button></div><p className="co-demo co-date">{d.reviewed}</p></div></section>}
  </main><SiteFooter /></>;
}