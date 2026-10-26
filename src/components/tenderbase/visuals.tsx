import { ArrowRight, Bell, Bookmark, Building2, Check, CircleCheck, FileCheck2, Folder, ListTodo, Search, TrendingUp, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import discoveryVisual from '@/assets/tender-discovery-visual.jpg';
import intelligenceVisual from '@/assets/procurement-intelligence-visual.jpg';
import bidVisual from '@/assets/professional-bid-visual.jpg';
import logo from '@/assets/tenderbase-correct-logo.png.asset.json';

const services = [
  { title: 'Tender Management', icon: Search, copy: 'Search notices, save searches, shortlist opportunities and keep deadlines and tasks in one place.', action: 'Explore tender management', target: '#platform' },
  { title: 'Market Intelligence', icon: TrendingUp, copy: 'Research contracting authorities, recorded supplier awards and upcoming procurement activity.', action: 'Explore market intelligence', target: '#intelligence' },
  { title: 'Professional Bid Services', icon: FileCheck2, copy: 'Get a same-day bid / no-bid review, bid writing support and a final submission check.', action: 'Explore bid services', target: 'https://tenderbase.co.uk/services/bid-services' },
];

export function ServiceCards() {
  return <div className="tb-service-overview tb-wrap" aria-label="Tenderbase services">{services.map(item => <article className="tb-service-card" key={item.title}><div className="tb-service-icon"><item.icon size={29} /></div><h3>{item.title}</h3><p>{item.copy}</p><Button variant="ghost" asChild><a href={item.target}>{item.action}<ArrowRight size={16} /></a></Button></article>)}</div>;
}

const discoveryStates = [
  { icon: Search, title: 'Your best-fit opportunities', rows: ['Facilities management', 'Grounds maintenance', 'Cleaning services'], status: 'Matched to your search' },
  { icon: Bell, title: 'Your saved search', rows: ['New opportunity published', 'Matched to your criteria', 'Personalised alert ready'], status: 'Stay one step ahead' },
  { icon: Folder, title: 'Your opportunity shortlist', rows: ['Facilities framework', 'Documents collected', 'Ready for team review'], status: 'Everything in its place' },
  { icon: ListTodo, title: 'Your next steps', rows: ['Review requirements', 'Assign bid tasks', 'Track closing date'], status: 'A clearer route to submission' },
];
const intelStates = [
  { icon: Building2, title: 'Buyer intelligence', rows: ['Contracting authorities', 'Procurement history', 'Relevant buyer activity'], status: 'Know your next customer' },
  { icon: Users, title: 'Supplier & award intelligence', rows: ['Recorded contract awards', 'Supplier profiles', 'Market activity'], status: 'Understand the competition' },
  { icon: TrendingUp, title: 'Future procurement', rows: ['Prior information notices', 'Framework opportunities', 'Upcoming renewals'], status: 'Prepare before publication' },
];

export function DiscoveryVisual({ active }: { active: number }) {
  const state = discoveryStates[active];
  if (!state) return null;
  return <div className="tb-art-scene tb-art-discovery" data-mode={active} key={active}><img src={discoveryVisual} width={1536} height={1024} loading="lazy" alt="Tender documents examined by a teal magnifying glass, with orange bookmarks and approval checks" /><div className="tb-art-label"><state.icon size={17} /><span>{state.status}</span></div><div className="tb-art-detail"><div className="tb-art-detail-title"><state.icon size={17} /><strong>{state.title}</strong></div>{state.rows.map((row, i) => <div className="tb-art-row" key={row}><span className="tb-art-row-mark">{active === 3 ? `0${i + 1}` : <Check size={12} />}</span><span>{row}</span>{active === 2 ? <Bookmark size={13} /> : <CircleCheck size={13} />}</div>)}</div></div>;
}

export function IntelligenceVisual({ active }: { active: number }) {
  const state = intelStates[active];
  if (!state) return null;
  return <div className="tb-art-scene tb-art-intel" data-mode={active} key={active}><img src={intelligenceVisual} width={1536} height={1024} loading="lazy" alt="Public sector buyer connected to supplier buildings beside a teal and orange market chart" /><div className="tb-art-label"><state.icon size={17} /><span>{state.status}</span></div><div className="tb-art-detail"><div className="tb-art-detail-title"><state.icon size={17} /><strong>{state.title}</strong></div>{state.rows.map(row => <div className="tb-art-row" key={row}><Check size={13} /><span>{row}</span><ArrowRight size={13} /></div>)}</div></div>;
}

export function BidVisual() {
  return <img src={bidVisual} width={1536} height={1024} loading="lazy" alt="Bid documents with teal review checks, an orange approval seal and a writing pen" />;
}

export function PlatformMap() {
  return <div className="tb-platform-map" aria-label="Tenderbase connects tender management, market intelligence and professional bid services"><div className="tb-map-heading"><span className="tb-live-dot" />Your connected tender journey</div><div className="tb-map-top"><a href="#platform" className="tb-map-node"><span className="tb-map-icon"><Search size={24} /></span><strong>Tender management</strong><small>Find & organise</small></a><a href="#intelligence" className="tb-map-node"><span className="tb-map-icon"><TrendingUp size={24} /></span><strong>Market intelligence</strong><small>Research & plan</small></a></div><div className="tb-map-lines" aria-hidden="true"><span /><span /><i /><i /></div><div className="tb-map-centre"><img src={logo.url} width={1920} height={640} alt="Tenderbase" /><small>One platform. Your next opportunity.</small></div><div className="tb-map-line" aria-hidden="true"><i /></div><a href="https://tenderbase.co.uk/services/bid-services" className="tb-map-node tb-map-bid"><span className="tb-map-icon"><FileCheck2 size={24} /></span><div><strong>Professional bid services</strong><small>Expert support, when you need it</small></div><ArrowRight size={17} /></a><div className="tb-map-outcomes"><span><Check size={12} />Discover</span><span><Check size={12} />Understand</span><span><Check size={12} />Bid with confidence</span></div></div>;
}