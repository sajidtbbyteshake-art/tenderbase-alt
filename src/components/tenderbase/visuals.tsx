import { ArrowRight, Bell, Bookmark, Building2, Check, CircleCheck, FileCheck2, FileText, Folder, ListTodo, Search, TrendingUp, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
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

type Match = 'excellent' | 'good' | 'potential';
const matchLabel: Record<Match, string> = { excellent: 'Excellent match', good: 'Good match', potential: 'Potential match' };
function MatchBadge({ m }: { m: Match }) { return <span className="tb-match" data-match={m}>{matchLabel[m]}</span>; }
function Window({ title, icon: Icon, meta, children, mode }: { title: string; icon: typeof Search; meta?: string; children: React.ReactNode; mode: string }) {
  return <div className="tb-ui" key={mode}><div className="tb-ui-bar"><span className="tb-ui-dots"><i /><i /><i /></span><Icon size={14} /><strong>{title}</strong>{meta && <small>{meta}</small>}</div><div className="tb-ui-body">{children}</div></div>;
}
const tenders: { t: string; b: string; v: string; d: string; m: Match }[] = [
  { t: 'Grounds maintenance services', b: 'Leeds City Council', v: '£1.2m', d: '12 days left', m: 'excellent' },
  { t: 'Parks & open spaces framework', b: 'Yorkshire Purchasing Org.', v: '£4.5m', d: '21 days left', m: 'good' },
  { t: 'Estate landscaping works', b: 'NHS Property Services', v: '£380k', d: '30 days left', m: 'potential' },
];

export function DiscoveryVisual({ active }: { active: number }) {
  if (active === 0) return <Window mode="0" icon={Search} title="Tender search" meta="128 results">
    <div className="tb-ui-search"><Search size={13} /><span>grounds maintenance in Yorkshire</span><i className="tb-ui-caret" /></div>
    <div className="tb-ui-chips"><span>Region: Yorkshire</span><span>Value: £250k+</span><span>CPV 77310000</span></div>
    {tenders.map((x, i) => <div className="tb-ui-row tb-ui-stagger" style={{ animationDelay: `${i * 90}ms` }} key={x.t}><div><strong>{x.t}</strong><small>{x.b} · {x.v} · {x.d}</small></div><MatchBadge m={x.m} /></div>)}
  </Window>;
  if (active === 1) return <Window mode="1" icon={Bell} title="Saved searches" meta="3 active">
    <div className="tb-ui-alert tb-ui-stagger"><Bell size={14} /><div><strong>2 new tenders match “Grounds maintenance”</strong><small>Published today · Leeds, York</small></div><MatchBadge m="excellent" /></div>
    {[['Grounds maintenance', 'Daily alerts', true], ['Cleaning services – North', 'Weekly digest', true], ['Facilities management', 'Paused', false]].map(([n, f, on], i) => <div className="tb-ui-row tb-ui-stagger" style={{ animationDelay: `${(i + 1) * 90}ms` }} key={String(n)}><div><strong>{n}</strong><small>{f}</small></div><span className="tb-ui-toggle" data-on={on} /></div>)}
  </Window>;
  if (active === 2) return <Window mode="2" icon={Folder} title="Shortlists" meta="4 folders">
    <div className="tb-ui-folders">{[['Priority bids', 6], ['Councils', 11], ['NHS', 4], ['Frameworks', 3]].map(([n, c], i) => <div className="tb-ui-folder tb-ui-stagger" style={{ animationDelay: `${i * 70}ms` }} key={String(n)}><Folder size={15} /><strong>{n}</strong><small>{c} tenders</small></div>)}</div>
    {tenders.slice(0, 2).map((x, i) => <div className="tb-ui-row tb-ui-stagger" style={{ animationDelay: `${(i + 4) * 70}ms` }} key={x.t}><Bookmark size={14} className="tb-ui-ico" /><div><strong>{x.t}</strong><small>Priority bids · {x.d}</small></div><MatchBadge m={x.m} /></div>)}
  </Window>;
  if (active === 3) {
    const stages = ['To engage', 'Nurturing', 'To qualify', 'Bid created', 'Bid submitted'];
    return <Window mode="3" icon={ListTodo} title="Tender lifecycle · Grounds maintenance" meta="Closes 14 Nov">
      <div className="tb-ui-stages">{stages.map((s, i) => <span key={s} data-state={i < 2 ? 'done' : i === 2 ? 'current' : 'next'}>{s}</span>)}</div>
      <div className="tb-ui-docs tb-ui-stagger"><FileText size={14} /><span>Tender documents requested · 6 files</span></div>
      {[['Review tender documents', 'AK', 'Done', true], ['Clarification questions', 'SM', 'Due 3 Nov', true], ['Go / no-go decision', 'JR', 'Due 6 Nov', false], ['Assign response sections', 'AK', 'Due 8 Nov', false]].map(([t, a, d, done], i) => <div className="tb-ui-row tb-ui-task tb-ui-stagger" data-done={done} style={{ animationDelay: `${(i + 1) * 80}ms` }} key={String(t)}><span className="tb-ui-check">{done ? <Check size={11} /> : null}</span><div><strong>{t}</strong><small>{d}</small></div><span className="tb-ui-avatar">{a}</span></div>)}
    </Window>;
  }
  return <Window mode="4" icon={TrendingUp} title="Procurement intelligence" meta="Leeds City Council">
    <div className="tb-ui-stats">{[['£86m', 'Annual spend'], ['214', 'Contracts'], ['38', 'Live & upcoming']].map(([v, l]) => <div key={l}><strong>{v}</strong><small>{l}</small></div>)}</div>
    <div className="tb-ui-chart" aria-hidden="true">{[42, 58, 50, 71, 64, 88].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }} />)}</div>
    <div className="tb-ui-axis"><span>2021</span><span>2022</span><span>2023</span><span>2024</span><span>2025</span><span>2026</span></div>
    {[['PIN', 'Parks maintenance framework', 'Expected Jan 2027'], ['Renewal', 'Estate grounds contract', 'Expires Apr 2027']].map(([k, t, d], i) => <div className="tb-ui-row tb-ui-timeline tb-ui-stagger" style={{ animationDelay: `${(i + 1) * 90}ms` }} key={t}><span className="tb-ui-kind" data-kind={k}>{k}</span><div><strong>{t}</strong><small>{d}</small></div></div>)}
  </Window>;
}

export function IntelligenceVisual({ active }: { active: number }) {
  if (active === 0) return <Window mode="i0" icon={Building2} title="Buyer profile" meta="Leeds City Council">
    <div className="tb-ui-stats">{[['£86m', 'Annual spend'], ['214', 'Contracts'], ['38', 'Live & upcoming']].map(([v, l]) => <div key={l}><strong>{v}</strong><small>{l}</small></div>)}</div>
    <div className="tb-ui-chart" aria-hidden="true">{[42, 58, 50, 71, 64, 88].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }} />)}</div>
    <div className="tb-ui-axis"><span>2021</span><span>2022</span><span>2023</span><span>2024</span><span>2025</span><span>2026</span></div>
    <div className="tb-ui-tags"><span>Facilities</span><span>Grounds</span><span>Cleaning</span><span>Construction</span></div>
  </Window>;
  if (active === 1) return <Window mode="i1" icon={Users} title="Contract awards" meta="Grounds maintenance">
    {[['idverde UK', 'Leeds City Council', '£2.1m', 'Mar 2026'], ['Ground Control', 'Sheffield CC', '£1.4m', 'Jan 2026'], ['Glendale Services', 'York CC', '£860k', 'Nov 2025'], ['idverde UK', 'Bradford MDC', '£1.1m', 'Sep 2025']].map(([s = '', b, v, d = ''], i) => <div className="tb-ui-row tb-ui-stagger" style={{ animationDelay: `${i * 80}ms` }} key={s + d}><span className="tb-ui-avatar">{s.slice(0, 2).toUpperCase()}</span><div><strong>{s}</strong><small>{b} · {d}</small></div><span className="tb-ui-value">{v}</span></div>)}
  </Window>;
  return <Window mode="i2" icon={TrendingUp} title="Future opportunities" meta="Next 12 months">
    {[['PIN', 'Parks maintenance framework', 'Leeds City Council', 'Expected Jan 2027'], ['Renewal', 'Estate grounds contract', 'NHS Property Services', 'Expires Apr 2027'], ['Framework', 'Facilities services DPS', 'YPO', 'Re-opens Jun 2027']].map(([k, t, b, d], i) => <div className="tb-ui-row tb-ui-timeline tb-ui-stagger" style={{ animationDelay: `${i * 90}ms` }} key={t}><span className="tb-ui-kind" data-kind={k}>{k}</span><div><strong>{t}</strong><small>{b}</small></div><span className="tb-ui-date">{d}</span></div>)}
  </Window>;
}

export function BidVisual() {
  return <img src={bidVisual} width={1536} height={1024} loading="lazy" alt="Bid documents with teal review checks, an orange approval seal and a writing pen" />;
}

export function PlatformMap() {
  return <div className="tb-platform-map" aria-label="Tenderbase connects tender management, market intelligence and professional bid services"><div className="tb-map-heading"><span className="tb-live-dot" />Your connected tender journey</div><div className="tb-map-top"><a href="#platform" className="tb-map-node"><span className="tb-map-icon"><Search size={24} /></span><strong>Tender management</strong><small>Find & organise</small></a><a href="#intelligence" className="tb-map-node"><span className="tb-map-icon"><TrendingUp size={24} /></span><strong>Market intelligence</strong><small>Research & plan</small></a></div><div className="tb-map-wires"><svg className="tb-map-lines" viewBox="0 0 100 74" preserveAspectRatio="none" aria-hidden="true"><path d="M 0 0 V 39 Q 0 51 8 51 H 92 Q 100 51 100 39 V 0 M 50 51 V 74" /></svg><div className="tb-map-pulses" aria-hidden="true"><i className="is-left" /><i className="is-right" /><i className="is-left is-late" /><i className="is-right is-late" /></div></div><div className="tb-map-centre"><img src={logo.url} width={1920} height={640} alt="Tenderbase" /><small>One platform. Your next opportunity.</small></div><div className="tb-map-line" aria-hidden="true"><i /><i /></div><a href="https://tenderbase.co.uk/services/bid-services" className="tb-map-node tb-map-bid"><span className="tb-map-icon"><FileCheck2 size={24} /></span><div><strong>Professional bid services</strong><small>Expert support, when you need it</small></div><ArrowRight size={17} /></a><div className="tb-map-outcomes"><span><Check size={12} />Discover</span><span><Check size={12} />Understand</span><span><Check size={12} />Bid with confidence</span></div></div>;
}