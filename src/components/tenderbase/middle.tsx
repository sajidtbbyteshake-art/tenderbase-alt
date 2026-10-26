import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Bell, Bookmark, Building2, Check, ChevronLeft, ChevronRight, CircleCheck, FileCheck2, Folder, ListTodo, Search, SlidersHorizontal, TrendingUp, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ServiceCards, DiscoveryVisual, IntelligenceVisual, PlatformMap, BidVisual } from './visuals';

const discovery = [
  { label: 'Search & match', icon: Search, title: 'The right tenders. Not more tenders.', copy: 'Search in everyday language. Refine by buyer, CPV, region, value and deadline — then prioritise your best matches.', tag: 'AI-assisted tender search', points: ['Advanced filters', 'Tender matching'] },
  { label: 'Alerts & saved searches', icon: Bell, title: 'Your next opportunity comes to you.', copy: 'Save a search once. Get personalised tender alerts as relevant opportunities are published.', tag: 'Saved searches & alerts', points: ['Personalised alerts', 'Saved searches'] },
  { label: 'Shortlist & organise', icon: Folder, title: 'Less scattered. More in control.', copy: 'Keep promising tenders together in shortlists and folders, organised by buyer, sector or priority.', tag: 'Your tender workspace', points: ['Shortlists', 'Project folders'] },
  { label: 'Tasks & deadlines', icon: ListTodo, title: 'Manage every tender, start to submission.', copy: 'Request and access tender documents, track each tender through your lifecycle stages, and create and assign tasks before every deadline.', tag: 'Tender lifecycle', points: ['Tender document access', 'Lifecycle stages', 'Assign tasks'] },
];
const intelligence = [
  { label: 'Buyers', title: 'Know who buys what you sell.', copy: 'Explore buyer activity and contract history. Focus on the contracting authorities that matter to your business.', points: ['Buyer profiles', 'Procurement history'] },
  { label: 'Suppliers & awards', title: 'See who won. Understand your market.', copy: 'Research suppliers and recorded contract awards to make better-informed decisions about your next bid.', points: ['Supplier intelligence', 'Contract awards'] },
  { label: 'Future opportunities', title: 'Look ahead, not just at live tenders.', copy: 'Follow prior information notices (PINs), frameworks and future procurement opportunities. Prepare before a tender goes live.', points: ['PINs & pipelines', 'Frameworks & renewals'] },
];
const audiences = [
  { label: 'Small businesses', title: 'Start with the right opportunity.', copy: 'Find contracts that fit your business. Add market insight and expert bid support when you need them.', action: 'Explore solutions for SMEs', url: 'https://tenderbase.lovable.app/solutions/small-businesses' },
  { label: 'Bid managers & teams', title: 'Give every bid a clearer direction.', copy: 'Bring your shortlist, tasks and deadlines together. Research the buyer and get specialist support for important submissions.', action: 'Explore tender management', url: 'https://tenderbase.co.uk/services/tender-management' },
  { label: 'Sales & business development', title: 'Build your pipeline before publication.', copy: 'Identify target buyers, understand previous awards and follow upcoming procurement activity.', action: 'Explore market intelligence', url: 'https://tenderbase.co.uk/services/market-insights' },
];

function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="tb-eyebrow"><span />{children}</p>; }
export function Middle() {
  const [active, setActive] = useState(0);
  const [intel, setIntel] = useState(0);
  const [audience, setAudience] = useState(0);
  const current = discovery[active];
  const insight = intelligence[intel];
  const team = audiences[audience];
  if (!current || !insight || !team) return null;
  return <div className="tb-middle">
    <ServiceCards />
    <section className="tb-discovery" id="platform">
      <div className="tb-wrap">
        <div className="tb-section-head"><div><Eyebrow>Tender discovery & management</Eyebrow><h2>Find your fit.<br /><span>Keep it moving.</span></h2></div><p>From the first search to the next deadline.<br />Your UK & Ireland tender pipeline, in one place.</p></div>
        <div className="tb-tabs" role="tablist" aria-label="Tender management features">{discovery.map((item, i) => <Button key={item.label} variant="ghost" role="tab" aria-selected={active === i} aria-controls="discovery-panel" id={`discovery-tab-${i}`} onClick={() => setActive(i)}><item.icon size={17} />{item.label}</Button>)}</div>
        <div className="tb-discovery-layout" role="tabpanel" id="discovery-panel" aria-labelledby={`discovery-tab-${active}`}>
          <div className="tb-feature-copy" key={active}><span className="tb-index">0{active + 1} / 04</span><h3>{current.title}</h3><p>{current.copy}</p><div className="tb-points">{current.points.map(p => <span key={p}><Check size={14} />{p}</span>)}</div><Button variant="ghost" asChild><a href="https://tenderbase.co.uk/services/tender-management">Explore tender management <ArrowUpRight size={17} /></a></Button><div className="tb-slide-controls"><Button variant="outline" aria-label="Previous tender feature" title="Previous feature" onClick={() => setActive((active + 3) % 4)}><ChevronLeft size={17} /></Button><div className="tb-slide-dots">{discovery.map((x, i) => <span key={x.label} data-active={i === active} />)}</div><Button variant="outline" aria-label="Next tender feature" title="Next feature" onClick={() => setActive((active + 1) % 4)}><ChevronRight size={17} /></Button></div></div>
          <div className="tb-search-stage"><div className="tb-search-callout"><current.icon size={18} /><span>{current.tag}</span><span className="tb-status">Connected</span></div><DiscoveryVisual active={active} /><div className="tb-context" key={`context-${active}`}>{active === 0 ? <><SlidersHorizontal size={16} /><span>Keywords</span><span>Buyer</span><span>CPV</span><span>Region</span><span>Value</span><span>Deadline</span></> : active === 1 ? <><Bell size={17} /><div><strong>Your saved searches, working for you</strong><small>Relevant opportunities. Personalised alerts.</small></div><CircleCheck size={20} /></> : active === 2 ? <><Folder size={19} /><div><strong>Shortlisted → Organised → Ready to review</strong><small>One clear view of the tenders that matter.</small></div><Bookmark size={18} /></> : <><ListTodo size={19} /><div><strong>To engage → To qualify → Bid submitted</strong><small>Track every stage. Assign tasks. Meet deadlines.</small></div><CircleCheck size={20} /></>}</div></div>
        </div>
      </div>
    </section>
    <section className="tb-intelligence" id="intelligence"><div className="tb-wrap">
      <div className="tb-intel-layout"><div className="tb-intel-visual"><div className="tb-intel-caption"><TrendingUp size={17} /><span>A clearer view of your market</span><span className="tb-live-dot" /></div><IntelligenceVisual active={intel} /><div className="tb-intel-footer"><span><Building2 size={16} />Buyers</span><ArrowRight size={15} /><span><Users size={16} />Suppliers</span><ArrowRight size={15} /><span><FileCheck2 size={16} />Opportunities</span></div></div><div className="tb-intel-copy"><Eyebrow>Procurement intelligence</Eyebrow><h2>See the market.<br /><span>Spot your next move.</span></h2><div className="tb-intel-tabs" role="tablist" aria-label="Market intelligence views">{intelligence.map((x, i) => <Button variant="ghost" key={x.label} role="tab" aria-selected={intel === i} aria-controls="intelligence-panel" id={`intel-tab-${i}`} onClick={() => setIntel(i)}>{x.label}</Button>)}</div><div className="tb-intel-detail" id="intelligence-panel" role="tabpanel" aria-labelledby={`intel-tab-${intel}`} key={intel}><h3>{insight.title}</h3><p>{insight.copy}</p><div className="tb-points">{insight.points.map(p => <span key={p}><Check size={14} />{p}</span>)}</div></div><Button variant="ghost" asChild><a href="https://tenderbase.co.uk/services/market-insights">Explore market intelligence <ArrowUpRight size={17} /></a></Button></div></div>
    </div></section>
    <section className="tb-connected" id="teams"><div className="tb-wrap"><div className="tb-connected-heading"><Eyebrow>Built around your team</Eyebrow><h2>Three strengths.<br /><span>One connected platform.</span></h2></div><div className="tb-connected-layout"><PlatformMap /><div className="tb-team-panel"><div className="tb-audience-tabs" role="tablist" aria-label="Your team">{audiences.map((x, i) => <Button variant="ghost" key={x.label} role="tab" aria-selected={audience === i} aria-controls="team-panel" id={`team-tab-${i}`} onClick={() => setAudience(i)}>{x.label}</Button>)}</div><div key={audience} id="team-panel" role="tabpanel" aria-labelledby={`team-tab-${audience}`} className="tb-team-copy"><h3>{team.title}</h3><p>{team.copy}</p><Button variant="ghost" asChild><a href={team.url}>{team.action}<ArrowUpRight size={17} /></a></Button></div><div className="tb-support-strip"><BidVisual /><div><span>Need a stronger submission?</span><strong>Bring in our bid specialists.</strong><a href="https://tenderbase.co.uk/services/bid-services">Explore bid services <ArrowRight size={14} /></a></div></div></div></div></div></section>
  </div>;
}