import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, BriefcaseBusiness, Calculator, ChevronDown, CircuitBoard, HardHat, HeartPulse, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';

const sectors = [
  { name: 'Construction', icon: HardHat },
  { name: 'IT & software', icon: Monitor },
  { name: 'Consultancy', icon: BriefcaseBusiness },
  { name: 'Accounting', icon: Calculator },
  { name: 'NHS Trust', icon: HeartPulse },
  { name: 'Electronics', icon: CircuitBoard },
];

export function Sectors() {
  return <section className="tb-supplement tb-sectors" aria-labelledby="sector-heading"><div className="tb-wrap">
    <div className="tb-supplement-heading"><div><p className="tb-eyebrow"><span />By industry</p><h2 id="sector-heading">Browse tenders in your sector</h2></div><div className="tb-sector-links">
      <Button variant="ghost" asChild><a href="https://tenderbase.co.uk/sme-tenders">Browse all sectors <ArrowUpRight size={14} /></a></Button>
      <Button variant="ghost" asChild><a href="https://tenderbase.co.uk/sme-tenders#location">Browse by location <ArrowUpRight size={14} /></a></Button>
    </div></div>
    <div className="tb-sector-grid">{sectors.map(({ name, icon: Icon }) => name === 'Construction' ? <Button key={name} variant="ghost" asChild><Link to="/sectors/construction"><Icon size={19} /><span>{name}</span><ArrowUpRight size={15} /></Link></Button> : <form key={name} action="https://tenderbase.co.uk/search-tenders" method="post"><input type="hidden" name="search_keyword" value={name} /><Button variant="ghost" type="submit"><Icon size={19} /><span>{name}</span><ArrowUpRight size={15} /></Button></form>)}</div>
  </div></section>;
}

const faqs = [
  { question: 'Which public sector tenders does Tenderbase cover?', answer: 'Tenderbase covers public sector tender opportunities across the UK and Ireland, from contracting authorities in a range of industries.' },
  { question: 'Can small businesses use Tenderbase?', answer: 'Yes. Small businesses can find relevant opportunities and check each notice’s eligibility, financial and technical requirements before deciding to bid.' },
  { question: 'Where does the tender data come from?', answer: 'Tenderbase brings together procurement notices from official public sector portals across the UK and Ireland.' },
  { question: 'What is included in the free trial?', answer: 'Tenderbase offers a 14-day free trial. Check the trial sign-up details for the current features and access available before you start.' },
  { question: 'Can I save searches and receive alerts?', answer: 'Yes. Save searches and receive personalised alerts when relevant tender opportunities are published.' },
  { question: 'Do you provide support to help with bid preparation?', answer: 'Yes. Professional bid services offer specialist support with bid reviews, writing and submission checks. These services are available separately from your tender platform subscription.' },
];

export function FAQs() {
  const [open, setOpen] = useState<number | null>(null);
  return <section className="tb-supplement tb-faq" aria-labelledby="faq-heading"><div className="tb-wrap">
    <div className="tb-supplement-heading"><div><p className="tb-eyebrow"><span />FAQ</p><h2 id="faq-heading">Frequently asked questions.</h2></div></div>
    <div className="tb-faq-grid">{faqs.map((faq, i) => <div className="tb-faq-item" key={faq.question}><Button variant="ghost" className="tb-faq-question" id={`faq-question-${i}`} aria-expanded={open === i} aria-controls={`faq-answer-${i}`} onClick={() => setOpen(open === i ? null : i)}>{faq.question}<ChevronDown size={16} /></Button><p className="tb-faq-answer" id={`faq-answer-${i}`} role="region" aria-labelledby={`faq-question-${i}`} hidden={open !== i}>{faq.answer}</p></div>)}</div>
  </div></section>;
}