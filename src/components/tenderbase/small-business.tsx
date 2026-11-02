import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Bell, Building2, Check, ChevronLeft, ChevronRight, ClipboardCheck, Compass, Gauge, Radar, Search, Sparkles, Target, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DiscoveryVisual } from './visuals';

const TRIAL = 'https://tenderbase.co.uk/register';
const MATCHING = '#tender-matching';

const problems = [
  { icon: Search, title: 'Searching portal by portal', copy: 'Each buyer publishes in its own way, so checking free tender portals one at a time can take hours every week. Tenderbase brings relevant notices into one search, with saved searches and alerts.' },
  { icon: Target, title: 'Notices that look right but aren’t', copy: 'A search for “maintenance” can return work you can’t deliver. Filtering by service, region, buyer and contract value keeps your results relevant to what you actually do.' },
  { icon: Gauge, title: 'Contracts that don’t fit your capacity', copy: 'A tender might ask for staff cover, technical evidence or delivery across several sites. Finding that out late means hours spent on a bid you can’t deliver.' },
  { icon: Building2, title: 'No picture of the buyer', copy: 'A notice describes the job, but not the buyer. Buyer intelligence shows previous contracts, award values and suppliers wherever those records are available.' },
];

const features = [
  { icon: Search, label: 'Search', title: 'Search for the contracts you can deliver', visual: 0, link: { text: 'tender search', url: '#tender-search' }, copy: ['Use ', ' to filter by trade, region, buyer, contract value and date. Search with the words your customers use, and add CPV codes, the standard category numbers buyers use, to catch tenders with different titles.'] },
  { icon: Sparkles, label: 'Matching', title: 'See the strongest matches first', visual: 0, link: { text: 'Tender matching', url: MATCHING }, copy: ['', ' labels each result as Excellent Match, Good Match or Potential Match. Use the labels to choose what to read first. A match shows relevance, not eligibility, so check the requirements yourself.'] },
  { icon: Bell, label: 'Alerts', title: 'Get alerts for the work you want', visual: 1, link: { text: 'saved searches and tender alerts', url: 'https://tenderbase.co.uk/services/tender-management/saved-search-tenders-alert' }, copy: ['Set ', ' for your services and areas. Alerts arrive by email, daily or weekly. Change your filters or pause them when your workload changes.'] },
  { icon: Building2, label: 'Buyers', title: 'Research buyers before you bid', visual: 4, link: { text: 'Buyer intelligence', url: 'https://tenderbase.co.uk/services/market-insights/complete-buyer-intel' }, copy: ['', ' shows a buyer’s previous tenders, contract values and published awards. Use it to spot buyers worth following before their next tender appears.'] },
  { icon: Radar, label: 'Pipeline', title: 'Track upcoming work early', visual: 4, link: { text: 'PIN and pipeline tracking', url: 'https://tenderbase.co.uk/services/tender-management/track-pin-pipeline' }, copy: ['', ' follows early notices, so you can see possible work before it becomes a live tender. You’ll get an email when a PIN turns into a tender.'] },
  { icon: ClipboardCheck, label: 'Bid support', title: 'Bring in bid support when you need it', visual: -1, link: { text: 'professional bid/no-bid review', url: 'https://tenderbase.co.uk/services/bid-services/bid-no-bid-decision' }, copy: ['A ', ' can help you decide whether a tender is worth pursuing. Bid writing is also available. Both are paid services, and you can use every tool above without them.'] },
];

const checks = [
  { label: 'First, check you can meet the conditions', items: ['Your business can legally and safely deliver the work.', 'You meet the stated conditions of participation, including financial and technical requirements.', 'You can provide the certificates or evidence the buyer asks for.', 'You can meet the closing date and the submission method.'] },
  { label: 'Then, check the contract suits your business', items: ['Your area, staffing and start date fit your capacity.', 'The price covers wages, materials, overheads and risk.', 'You have relevant examples and enough time to respond well.', 'The payment terms and contract conditions work for you.'] },
];

const steps = [
  { title: 'Choose your services and area', copy: 'Start with the work you already deliver well. Pick the regions you cover and the contract values you can manage. A grounds maintenance firm in Leeds, for example, might search for grass cutting, parks maintenance and grounds care across West Yorkshire.' },
  { title: 'Save your search and track notices', copy: 'Create alerts for those services and areas. Check the buyer, closing date, value and notice status. An open tender can accept bids now, while a planned procurement notice signals future work.' },
  { title: 'Shortlist and research the buyer', copy: 'Read the full requirements for your strongest matches. Check the buyer’s previous awards and usual contract values before you decide whether to bid.' },
  { title: 'Prepare and submit', copy: 'Answer the questions in the tender documents and attach the evidence requested. Submit through the buyer’s portal, then record the result for your next search.' },
];

const compare = [
  ['Find tenders for your services', 'Search published notices one portal at a time', 'Search UK and Irish sources within your plan’s coverage'],
  ['Get alerts', 'Free saved-search email alerts', 'Tailored daily or weekly alerts from your criteria'],
  ['Judge what fits', 'Read each notice yourself', 'Matches labelled Excellent, Good or Potential'],
  ['Research buyers', 'Read published awards one by one', 'Buyer intelligence with previous contracts and suppliers'],
  ['Track deadlines', 'Keep your own spreadsheet', 'PIN and pipeline tracking in one place'],
  ['Prepare a response', 'Write it yourself or hire help', 'Bid/no-bid review and bid writing, quoted separately'],
] as const;

const plans = [
  { name: 'Local', price: '£25', copy: 'For owners, sole traders and solo bidders who search alone in a limited area.', meta: ['Up to 3 regions', 'No extra user accounts'] },
  { name: 'Regional Plus', price: '£33', copy: 'For a very small team, or a business with one colleague who helps with bids.', meta: ['Up to 5 regions', 'One extra user, with task allocation'] },
  { name: 'UK Wide', price: '£42', copy: 'For suppliers that can deliver across the country.', meta: ['UK-wide coverage', 'Three extra users, plus competitor tracking and alerts across the UK'] },
  { name: 'UK + Ireland', price: '£55', copy: 'For suppliers that deliver in both markets.', meta: ['UK and Ireland coverage', 'Three extra users, plus competitor tracking across both markets, and a longer set-up session'] },
];

const extras = [
  { label: 'What’s included', title: 'What’s included, and what costs extra', copy: 'Every plan includes full tender details, PDF downloads, saved searches and tender alerts. Tender document requests are a paid add-on, from £10 a month for five requests, plus VAT. Bid services are quoted separately, and the fee applies whether or not you subscribe.' },
  { label: 'Free trial', title: 'Test the platform with your own services', copy: 'Start a 14-day free trial with no payment today. Search for your own services, review two or three buyers and set one alert. Cancel before your first billing date, and you pay nothing.' },
];

function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="tb-eyebrow"><span />{children}</p>; }
function Controls({ i, n, set, label }: { i: number; n: number; set: (v: number) => void; label: string }) {
  return <div className="tb-slide-controls"><Button variant="outline" aria-label={`Previous ${label}`} onClick={() => set((i + n - 1) % n)}><ChevronLeft size={17} /></Button><div className="tb-slide-dots">{Array.from({ length: n }, (_, k) => <span key={k} data-active={k === i} />)}</div><Button variant="outline" aria-label={`Next ${label}`} onClick={() => set((i + 1) % n)}><ChevronRight size={17} /></Button></div>;
}

function BidReviewVisual() {
  return <div className="sb-bid-ui"><div className="sb-bid-head"><ClipboardCheck size={16} /><strong>Bid / no-bid review</strong><span>Paid service</span></div>{['Conditions of participation', 'Capacity & delivery', 'Pricing & risk', 'Evidence & timing'].map((x, k) => <div className="sb-bid-row" key={x} style={{ animationDelay: `${k * 80}ms` }}><Check size={14} /><span>{x}</span></div>)}<div className="sb-bid-foot"><span>Bid writing</span><em>Also available</em></div></div>;
}

export function SmallBusiness() {
  const [problem, setProblem] = useState(0);
  const [feature, setFeature] = useState(0);
  const [check, setCheck] = useState(0);
  const [step, setStep] = useState(0);
  const [row, setRow] = useState(0);
  const [plan, setPlan] = useState(0);
  const [extra, setExtra] = useState(0);
  const f = features[feature]!; const p = problems[problem]!; const c = checks[check]!; const s = steps[step]!; const r = compare[row]!; const e = extras[extra]!;

  return <div className="tb-middle sb-page">
    <section className="sb-hero"><div className="tb-wrap sb-hero-grid">
      <div><Eyebrow>Solutions for small businesses</Eyebrow><h1>Tender Software for Small Businesses in the <span>UK and Ireland</span></h1>
        <p>Small businesses and SMEs often compete for public sector work with no bid team behind them. Sole traders, solo bidders and very small teams need the right tenders without losing their week. Tenderbase brings relevant UK and Irish tenders into one search, with matched results and alerts. You decide which bids are worth your time, and we help you keep track of them.</p>
        <ul className="sb-ticks">{['14-day free trial', 'UK and Ireland coverage options', 'Plans from £25 a month plus VAT'].map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
        <div className="sb-ctas"><Button asChild><a href={TRIAL}>Start a free 14-day trial <ArrowRight size={16} /></a></Button><Button variant="outline" asChild><a href={MATCHING}>Explore tender matching</a></Button></div>
      </div>
      <div className="sb-hero-visual"><DiscoveryVisual active={0} /><div className="sb-hero-chip"><Bell size={14} />Saved search · Email alerts active</div></div>
    </div></section>

    <section className="sb-section"><div className="tb-wrap">
      <div className="tb-section-head"><div><Eyebrow>The challenge</Eyebrow><h2>Tendering Takes Time<br /><span>Your Business Doesn’t Have</span></h2></div><p>Most small firms don’t have a bid team or a spare afternoon. Searching portals, judging notices and reading long documents all compete with paid work.</p></div>
      <div className="sb-problems">
        <div className="sb-problem-list" role="tablist">{problems.map((x, i) => <button key={x.title} role="tab" aria-selected={problem === i} onClick={() => setProblem(i)}><span>0{i + 1}</span>{x.title}<ChevronRight size={16} /></button>)}</div>
        <div className="sb-problem-card" key={problem}><div className="sb-icon"><p.icon size={22} /></div><span className="tb-index">0{problem + 1} / 0{problems.length}</span><h3>{p.title}</h3><p>{p.copy}</p><Controls i={problem} n={problems.length} set={setProblem} label="challenge" /></div>
      </div>
    </div></section>

    <section className="sb-section sb-soft" id="tender-matching"><div className="tb-wrap" id="tender-search">
      <div className="tb-section-head"><div><Eyebrow>How Tenderbase helps</Eyebrow><h2>Find, Track and Judge Tenders<br /><span>From One Place</span></h2></div><p>Tenderbase supports small suppliers from first search to shortlist, all in one place. What you see depends on your plan’s coverage.</p></div>
      <div className="tb-tabs sb-scroll-tabs" role="tablist">{features.map((x, i) => <Button key={x.label} variant="ghost" role="tab" aria-selected={feature === i} onClick={() => setFeature(i)}><x.icon size={16} />{x.label}</Button>)}</div>
      <div className="tb-discovery-layout">
        <div className="tb-feature-copy" key={feature}><span className="tb-index">0{feature + 1} / 0{features.length}</span><h3>{f.title}</h3><p>{f.copy[0]}<a href={f.link.url}>{f.link.text}</a>{f.copy[1]}</p><Controls i={feature} n={features.length} set={setFeature} label="feature" /></div>
        <div className="tb-search-stage">{f.visual >= 0 ? <DiscoveryVisual active={f.visual} /> : <BidReviewVisual />}<div className="sb-stage-caption"><div><strong>Saved searches, matches and alerts in one view</strong><small>Grounds maintenance search for West Yorkshire, with Excellent Match results and alerts.</small></div><a href={MATCHING}>Explore tender matching <ArrowUpRight size={14} /></a></div></div>
      </div>
    </div></section>

    <section className="sb-section"><div className="tb-wrap sb-check-grid">
      <div><Eyebrow>Before you commit</Eyebrow><h2>Is This Tender Worth Your Time?<br /><span>Check Before You Commit.</span></h2><p className="sb-lead">A good match points you to useful work. It can’t confirm that the buyer will accept your bid. Two quick checks before you write can prevent wasted effort.</p>
        <p className="sb-note">This checklist helps you focus on the right tenders. It doesn’t predict whether you’ll win the contract. If you’d like a second opinion, our bid team can review the tender with you, as a paid service.</p>
        <Button variant="ghost" asChild className="sb-link"><a href="https://tenderbase.co.uk/services/bid-services/bid-no-bid-decision">Request a professional bid/no-bid review <ArrowUpRight size={16} /></a></Button></div>
      <div className="sb-check-card"><div className="sb-toggle" role="tablist">{checks.map((x, i) => <button key={x.label} role="tab" aria-selected={check === i} onClick={() => setCheck(i)}>Check {i + 1}</button>)}</div>
        <div key={check} className="sb-check-body"><h3>{c.label}</h3><ul>{c.items.map((x, k) => <li key={x} style={{ animationDelay: `${k * 70}ms` }}><span><Check size={13} /></span>{x}</li>)}</ul></div></div>
    </div></section>

    <section className="sb-section sb-soft"><div className="tb-wrap">
      <div className="sb-center-head"><Eyebrow>Getting started</Eyebrow><h2>From First Search to<br /><span>Submitted Bid in Four Steps</span></h2></div>
      <div className="sb-stepper" role="tablist">{steps.map((x, i) => <button key={x.title} role="tab" aria-selected={step === i} data-done={i < step} onClick={() => setStep(i)}><span>Step 0{i + 1}</span><strong>{x.title}</strong></button>)}</div>
      <div className="sb-step-card" key={step}><span className="sb-step-num">0{step + 1}</span><div><h3>{s.title}</h3><p>{s.copy}</p></div><Controls i={step} n={steps.length} set={setStep} label="step" /></div>
    </div></section>

    <section className="sb-section"><div className="tb-wrap">
      <div className="tb-section-head"><div><Eyebrow>Compare</Eyebrow><h2>Free Tender Portals or a Paid Platform?<br /><span>Choose What Fits Your Work.</span></h2></div><p>Free tender portals publish notices and offer saved-search alerts, which makes them a useful start. A paid platform helps when you want matching, buyer research and deadline tracking in one place.</p></div>
      <div className="sb-compare">
        <div className="sb-compare-list" role="tablist"><small>Your task</small>{compare.map((x, i) => <button key={x[0]} role="tab" aria-selected={row === i} onClick={() => setRow(i)}>{x[0]}</button>)}</div>
        <div className="sb-compare-cards" key={row}><div className="sb-vs is-free"><small>Free tender portals</small><p>{r[1]}</p></div><div className="sb-vs-mark">vs</div><div className="sb-vs is-tb"><small>Tenderbase</small><p>{r[2]}</p><Check size={16} /></div></div>
      </div>
    </div></section>

    <section className="sb-section sb-soft"><div className="tb-wrap">
      <div className="sb-center-head"><Eyebrow>Pricing</Eyebrow><h2>Choose a Plan for Your<br /><span>Area and Team Size</span></h2><p>Choose a plan by the regions you cover and the people who need access. Prices are in pounds sterling and exclude VAT. Yearly plans save 25%.</p></div>
      <div className="sb-plans">{plans.map((x, i) => <button key={x.name} className="sb-plan" aria-pressed={plan === i} onClick={() => setPlan(i)}><span className="sb-plan-name">{x.name}</span><span className="sb-price"><strong>{x.price}</strong> a month plus VAT</span><span className="sb-plan-copy">{x.copy}</span><span className="sb-plan-meta">{x.meta.map(m => <span key={m}><Check size={13} />{m}.</span>)}</span></button>)}</div>
      <div className="sb-extra"><div className="sb-toggle" role="tablist">{extras.map((x, i) => <button key={x.label} role="tab" aria-selected={extra === i} onClick={() => setExtra(i)}>{x.label}</button>)}</div><div key={extra} className="sb-extra-body"><h3>{e.title}</h3><p>{e.copy}</p></div><div className="sb-ctas"><Button asChild><a href={TRIAL}>Start a free 14-day trial <ArrowRight size={16} /></a></Button><Button variant="outline" asChild><a href="https://tenderbase.co.uk/pricing">Compare plan details</a></Button></div></div>
    </div></section>

    <section className="sb-section"><div className="tb-wrap">
      <div className="sb-center-head"><Eyebrow>Other solutions</Eyebrow><h2>Other roles <span>Tenderbase supports</span></h2></div>
      <div className="sb-roles">
        <a href="https://tenderbase.co.uk/solutions-for-bid-managers"><div className="sb-icon"><Users size={20} /></div><div><strong>Solutions for Bid Managers</strong><p>Bid tracking, task allocation and bid/no-bid support for teams running tenders.</p></div><ArrowUpRight size={18} /></a>
        <a href="https://tenderbase.co.uk/solutions-for-sales-and-business-development"><div className="sb-icon"><Compass size={20} /></div><div><strong>Solutions for Sales & Business Development</strong><p>Buyer research, awarded contracts and PIN tracking for sales teams.</p></div><ArrowUpRight size={18} /></a>
      </div>
    </div></section>
  </div>;
}
