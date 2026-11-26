import { Link } from '@tanstack/react-router';
import { ArrowRight, ChevronRight, BadgePoundSterling, Headphones, ShieldCheck, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroPhoto from '@/assets/about-public-contracts.jpg.asset.json';
import workspacePhoto from '@/assets/about-bid-workspace.jpg.asset.json';
import logo0 from '@/assets/idverde.png.asset.json';
import logo1 from '@/assets/savills.png.asset.json';
import logo2 from '@/assets/cjr.png.asset.json';
import logo3 from '@/assets/relief.png.asset.json';
import logo4 from '@/assets/wht.png.asset.json';
import logo5 from '@/assets/as-group.png.asset.json';
import logo6 from '@/assets/gsf.png.asset.json';
import logo7 from '@/assets/datplan.png.asset.json';
import logo8 from '@/assets/myvet.png.asset.json';
import logo9 from '@/assets/tqb.png.asset.json';
import logo10 from '@/assets/heritage.png.asset.json';
import logo11 from '@/assets/pgi.png.asset.json';
import logo12 from '@/assets/sunrise.png.asset.json';
import logo13 from '@/assets/urban-design.png.asset.json';
import logo14 from '@/assets/meccanico.png.asset.json';
import logo15 from '@/assets/ltr.png.asset.json';
import logo16 from '@/assets/colivia.png.asset.json';
import { Header } from './header';
import { SiteFooter } from './site-footer';
import { CompanyCulture } from './company-culture';
import content from './company-content.json';
import './company-pages.css';
import './about-page.css';

const clients = [{ name: 'idverde', logo: logo0.url }, { name: 'Savills', logo: logo1.url }, { name: 'CJR', logo: logo2.url }, { name: 'Relief International', logo: logo3.url }, { name: 'WHT Group', logo: logo4.url }, { name: 'A&S Group', logo: logo5.url }, { name: 'GSF Cleaning & Support Services', logo: logo6.url }, { name: 'Datplan', logo: logo7.url }, { name: 'MyVet', logo: logo8.url }, { name: 'TQB', logo: logo9.url }, { name: 'Heritage Quality Print & Design', logo: logo10.url }, { name: 'PGI', logo: logo11.url }, { name: 'Sunrise', logo: logo12.url }, { name: 'Urban Design & Construct', logo: logo13.url }, { name: 'Meccanico', logo: logo14.url }, { name: 'LTR Welding Services', logo: logo15.url }, { name: 'Colivia', logo: logo16.url }];
const trial = 'https://tenderbase.co.uk/signup';
function TrialButton() { return <Button asChild><a href={trial}>Start your free trial<ArrowRight size={16} /></a></Button>; }
function Paragraphs({ paragraphs }: { paragraphs: string[] }) { return paragraphs.map(p => <p key={p}>{p}</p>); }

export function AboutContent() {
  const d = content.about;
  const section = (title: string) => d.sections.find(s => s.title === title);
  const story = section('Our Story');
  const purpose = section('Our Purpose and What We Believe');
  const assurances = section('What You Can Count On From Us');
  const numbers = section('Tenderbase in Numbers');
  const final = section('Get Started With Tenderbase, or Talk to Us First');
  const assuranceIcons = [BadgePoundSterling, Headphones, ShieldCheck];
  const assuranceTitles = ['Clear plans and pricing', 'Support when you need it', 'Try it before you commit'];
  return <><Header /><main className="co-page ab-page">
    <section className="ab-hero"><img className="ab-hero-photo" src={heroPhoto.url} alt="Westminster and public buildings along the River Thames" fetchPriority="high" /><div className="co-wrap"><div className="ab-hero-copy">
      <nav className="co-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={13} /><span>About</span></nav>
      <span className="co-eyebrow">TENDERBASE · ABOUT</span><h1>{d.h1}</h1><p className="ab-tagline">{d.tagline}</p><p>{d.intro}</p>
      <div className="co-actions"><TrialButton /><Button variant="outline" asChild><Link to="/contact">Contact us<ArrowRight size={16} /></Link></Button></div>
    </div></div></section>
    {numbers && <section className="co-section ab-numbers"><div className="co-wrap"><div className="ab-section-heading"><h2>{numbers.title}</h2><p>As of November 2026</p></div><div className="co-metrics">{[['21K+', 'Buyer profiles'], ['12K+', 'Open tenders'], ['609K+', 'Historical awarded contracts'], ['3K+', 'Contracts closing soon']].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div><p className="ab-coverage">{numbers.paragraphs[1]}</p></div></section>}
    <section className="co-section ab-clients" aria-labelledby="ab-clients-title"><div className="co-wrap"><div className="ab-section-heading"><span className="co-eyebrow">OUR CLIENTS</span><h2 id="ab-clients-title">Trusted by businesses across the UK</h2><p>From SMEs to national service providers, these teams use Tenderbase to find and win public sector work.</p></div><ul className="ab-client-grid">{clients.map(c => <li key={c.name}><img src={c.logo} alt={c.name} loading="lazy" /></li>)}</ul></div></section>
    {story && <section className="co-section"><div className="co-wrap ab-story"><div className="ab-story-heading"><span className="co-eyebrow">WHERE IT BEGAN</span><h2>{story.title}</h2><span className="ab-story-year">2018</span><span className="ab-story-caption">Making public contracts more accessible.</span></div><div><Paragraphs paragraphs={story.paragraphs} /></div></div></section>}
    {purpose && <section className="co-section ab-purpose"><div className="co-wrap ab-purpose-grid"><img className="ab-purpose-photo" src={workspacePhoto.url} alt="Tender documents, a notebook and research materials on a working desk" loading="lazy" /><div><span className="co-eyebrow">A FAIR OPPORTUNITY</span><h2>{purpose.title}</h2><Paragraphs paragraphs={purpose.paragraphs} /></div></div></section>}
    <CompanyCulture />
    {assurances && <section className="co-section"><div className="co-wrap ab-assurances"><div><span className="co-eyebrow">OUR COMMITMENT</span><h2>{assurances.title}</h2></div><div>{assurances.paragraphs.map((paragraph, index) => { const Icon = assuranceIcons[index] ?? ShieldCheck; return <div className="ab-assurance" key={paragraph}><Icon size={25} /><div><h3>{assuranceTitles[index]}</h3><p>{paragraph}</p></div></div>; })}</div></div></section>}
    {final && <section className="co-final"><div className="co-wrap"><h2>{final.title}</h2><Paragraphs paragraphs={final.paragraphs} /><div className="co-actions"><TrialButton /><Button variant="outline" asChild><a href="tel:03301331451"><Phone size={16} />0330 1331 451</a></Button></div><p className="co-demo co-date">{d.reviewed}</p></div></section>}
  </main><SiteFooter /></>;
}