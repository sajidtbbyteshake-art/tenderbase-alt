import { Bell, BellRing, Bookmark, CalendarClock, CalendarDays, Check, CircleAlert, Clock, Database, Hourglass, Layers, Mail, MapPin, MessageCircle, Pause, Pencil, PoundSterling, Search, SlidersHorizontal, Sparkles, Target, Timer, Trash2, Building2, ArrowRight, Radio, X, type LucideIcon } from 'lucide-react';

const Bar = ({ w }: { w: number }) => <i className="tm-bar" style={{ width: `${w}%` }} />;
import { NoticeTag } from './notice-tag';

export type FeatureKind = 'search' | 'scoring' | 'saved' | 'pipeline' | 'alerts';
const icons: Record<FeatureKind, LucideIcon> = { search: Sparkles, scoring: Target, saved: Bookmark, pipeline: CalendarClock, alerts: Bell };
export const featureIcons = icons;

export function FeatureVisual({ kind, compact = false, index = 0 }: { kind: FeatureKind; compact?: boolean; index?: number }) {
  const Icon = icons[kind];
  if (compact) return <div className="tf-visual tf-visual-small" aria-hidden="true"><CompactVisual kind={kind} index={index} /></div>;
  return <div className={`tf-visual${compact ? ' tf-visual-small' : ''}`} aria-hidden="true">
    {!compact && <div className="tf-window"><span><i /><i /><i /></span><b><Icon size={14} />{({ search: 'AI tender search', scoring: 'Your tender matches', saved: 'Saved searches', pipeline: 'Procurement pipeline', alerts: 'Your tender alert' })[kind]}</b><SlidersHorizontal size={14} /></div>}
    {kind === 'search' && <div className="tf-search-viz">
      <div className="tf-query"><Search size={17} /><span>{compact ? ['Plain English search', 'Closing next month', 'Kent', 'Councils', 'One search', 'Your filters'][index % 6] : 'IT support for councils in Kent, closing next month'}</span><Sparkles size={16} /></div>
      <div className="tf-filter-chips">{([[MapPin, 'Kent'], [Building2, 'Councils'], [CalendarClock, 'Next month']] as [LucideIcon, string][]).map(([I, l]) => <span key={l} data-tone={chipTone(I)}><I size={12} />{l}</span>)}</div>
      {!compact && <><div className="tf-connector"><Sparkles size={13} /><span>Filters set</span><Check size={13} /></div><Result title="IT support services" match="Excellent" /><Result title="Managed technology services" match="Good" /><div className="tf-bottom"><Check size={13} />Keywords · Location · Buyer · Deadline</div></>}
    </div>}
    {kind === 'scoring' && <div className="tf-score-viz">
      {(compact ? [(['Excellent', 'Good', 'Potential'] as const)[index % 3] ?? 'Excellent'] : ['Excellent', 'Good', 'Potential'] as const).map(match => <div className="tf-score-row" key={match}><div><b>{compact ? 'Profile match' : ({ Excellent: 'IT support services', Good: 'Digital workplace support', Potential: 'Technology consultancy' })[match]}</b><div className="tf-score-meter" data-m={match}><i /></div></div><span className="tm-match" data-m={match}>{match}</span></div>)}
      {!compact && <div className="tf-criteria">{['Services', 'Location', 'Industry', 'Capabilities'].map(t => <span key={t}><Check size={13} />{t}</span>)}</div>}
    </div>}
    {kind === 'saved' && <div className="tf-saved-viz">
      {(compact ? ['Council contracts'] : ['Council contracts', 'IT support in Kent', 'High-value projects']).map((name, i) => <div className="tf-saved-row" key={name}><Bookmark size={16} /><div><b>{name}</b><small>{i === 2 ? 'Value limits applied' : 'Location filters applied'}</small></div><span className="tf-switch" /></div>)}
      <div className="tf-mail"><Mail size={16} /><span>{compact ? ['Saved in one click', 'Unlimited saved searches', 'Location filters', 'Value limits', 'New tender matches', 'Pause · Edit · Restart'][index % 6] : 'New matches in your inbox'}</span><Check size={14} /></div>
    </div>}
    {kind === 'pipeline' && <div className="tf-pipeline-viz">
      <div className="tf-stages"><NoticeTag>PIN</NoticeTag><ArrowRight size={15} /><NoticeTag>Pre-Tender</NoticeTag><ArrowRight size={15} /><NoticeTag>Open</NoticeTag></div>
      {!compact && <><div className="tf-agreement"><Radio size={17} /><div><b>Tracked opportunities</b><small>Early signals → Live tenders</small></div><Bell size={16} /></div><div className="tf-calendar">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m,i) => <span key={m} data-active={i === 2 || i === 4}>{m}<i /></span>)}</div><div className="tf-agreements"><span><NoticeTag>Framework</NoticeTag><small>Renewal reminder</small></span><span><NoticeTag>DPS</NoticeTag><small>Key dates tracked</small></span></div></>}
      {compact && <div className="tf-mail"><CalendarClock size={15} /><span>{['Early signals', 'PIN-to-tender alert', 'Framework & DPS', 'Calendar view', 'Custom reminders', 'Contract expiry'][index % 6]}</span></div>}
    </div>}
    {kind === 'alerts' && <div className="tf-alert-viz">
      <div className="tf-alert-head"><span className="tm-badge"><Mail size={20} /></span><div><b>Your tender matches</b><small>Daily or weekly · Your chosen time</small></div><Check size={16} /></div>
      {!compact && <><Result title="IT support services" match="Excellent" /><Result title="Managed technology services" match="Good" /></>}
      <div className="tf-channels">{channels}</div>
      {!compact && <div className="tf-bottom"><Check size={13} />Only open, relevant tenders</div>}
    </div>}
  </div>;
}

function Result({ title, match }: { title: string; match: string }) {
  return <div className="tf-result"><div><b>{title}</b><small><NoticeTag>Open</NoticeTag>UK & Ireland</small></div><span className="tm-match" data-m={match}>{match}</span></div>;
}
type Tone = 'tender' | 'blue' | 'green' | 'neutral' | 'violet' | 'red';
const chipTone = (I: LucideIcon): Tone =>
  I === Building2 ? 'blue' : I === MapPin ? 'green' : I === PoundSterling ? 'tender' : I === Timer ? 'red' : I === CalendarClock ? 'violet' : 'neutral';
const Ic = ({ i: I, tone }: { i: LucideIcon; tone: Tone }) => <span className="tfc-ic" data-tone={tone}><I size={14} /></span>;
const Pill = ({ tone, children }: { tone: Tone; children: React.ReactNode }) => <span className="tb-notice-tag" data-tone={tone}>{children}</span>;
const Row = ({ children, off }: { children: React.ReactNode; off?: boolean }) => <div className="tfc-row" data-off={off || undefined}>{children}</div>;
const Sw = ({ on }: { on: boolean }) => <span className="tf-switch" data-on={on} />;

const searchCards: { q: string; chips: [LucideIcon, string][] }[] = [
  { q: 'Cleaning contracts for NHS hospitals in Manchester', chips: [[Building2, 'NHS England'], [MapPin, 'Manchester']] },
  { q: 'Closing in the next 30 days', chips: [[CalendarClock, 'Deadline · 30 days'], [Timer, 'Closing soon']] },
  { q: 'Highways work near Leeds', chips: [[MapPin, 'Leeds + 25 miles'], [MapPin, 'Yorkshire & Humber']] },
  { q: 'Software tenders from the Ministry of Defence', chips: [[Building2, 'Ministry of Defence'], [Building2, 'Crown Commercial Service']] },
  { q: 'Catering for Transport for London over £500k, closing June', chips: [[Building2, 'TfL'], [PoundSterling, '£500k+'], [CalendarClock, 'June']] },
];

function CompactVisual({ kind, index }: { kind: FeatureKind; index: number }) {
  if (kind === 'search') {
    if (index === 5) return <div className="tfc">
      <Row><SlidersHorizontal size={14} className="tfc-muted" /><b>Refine results</b><small>4 filters</small></Row>
      <div className="tf-filter-chips">{[['Scotland', MapPin], ['Home Office', Building2], ['£250k – £1m', PoundSterling], ['Framework', Bookmark]].map(([l, I]) => { const C = I as LucideIcon; return <span key={l as string} data-tone={chipTone(C)}><C size={12} />{l as string}<X size={11} /></span>; })}</div>
    </div>;
    const c = searchCards[index % 5]!;
    return <div className="tfc"><div className="tf-query"><Search size={16} /><span>{c.q}</span><Sparkles size={15} /></div><div className="tf-filter-chips">{c.chips.map(([I, l]) => <span key={l} data-tone={chipTone(I)}><I size={12} />{l}</span>)}</div></div>;
  }
  if (kind === 'scoring') {
    if (index === 3) return <div className="tfc">
      <div className="tfc-mix"><i data-m="Excellent" style={{ width: '50%' }} /><i data-m="Good" style={{ width: '30%' }} /><i data-m="Potential" style={{ width: '20%' }} /></div>
      <div className="tfc-reasons">{([['Services', 'Excellent', Check], ['Location', 'Excellent', Check], ['Industry', 'Good', Check], ['Capabilities', 'Potential', CircleAlert]] as const).map(([l, m, I]) => <span key={l} data-m={m}><I size={12} />{l}</span>)}</div>
    </div>;
    const m = (['Excellent', 'Good', 'Potential'] as const)[index % 3]!;
    return <div className="tf-score-viz"><div className="tf-score-row"><div><b>Profile match</b><div className="tf-score-meter" data-m={m}><i /></div></div><span className="tm-match" data-m={m}>{m}</span></div></div>;
  }
  if (kind === 'saved') {
    if (index === 0) return <div className="tfc"><div className="tf-query"><Search size={16} /><span>Grounds maintenance in Wales</span></div><Row><Bookmark size={14} className="tfc-ok" /><b>Search saved</b><Pill tone="green">Saved</Pill></Row></div>;
    if (index === 1) return <div className="tfc">{([['NHS cleaning', true], ['MoD software', false], ['Scottish housing', true]] as const).map(([n, on]) => <Row key={n} off={!on}><Bookmark size={13} className="tfc-muted" /><b>{n}</b><Sw on={on} /></Row>)}</div>;
    if (index === 2) return <div className="tfc"><Row><Ic i={MapPin} tone="blue" /><div><b>Highways · North West</b><small>Lancashire · Cumbria · Merseyside</small></div><Sw on /></Row><Row off><Ic i={MapPin} tone="neutral" /><div><b>Rail works · Scotland</b><small>Paused</small></div><Sw on={false} /></Row></div>;
    if (index === 3) return <div className="tfc"><Row><Ic i={PoundSterling} tone="tender" /><div style={{ flex: 1 }}><b>Contract value</b><div className="tfc-range"><i /></div><small>£100k – £2m</small></div></Row></div>;
    if (index === 4) return <div className="tfc"><Row><Ic i={Mail} tone="blue" /><div><b>Office furniture · weekly</b><small>Monday, 08:00</small></div><Pill tone="green">4 new</Pill></Row></div>;
    return <div className="tfc"><Row off><Bookmark size={13} className="tfc-muted" /><div><b>Waste collection · Kent</b><small>Alert paused</small></div><Sw on={false} /></Row><div className="tfc-actions"><span><Pencil size={12} />Edit</span><span><Pause size={12} />Pause</span><span data-tone="red"><Trash2 size={12} />Delete</span></div></div>;
  }
  if (kind === 'pipeline') {
    const items: [LucideIcon, Tone, string, string, React.ReactNode][] = [
      [Radio, 'violet', 'Network Rail', 'Est. £3.2m · Expected Q3', <NoticeTag key="t">PIN</NoticeTag>],
      [BellRing, 'tender', 'PIN now open as tender', 'Highways England resurfacing', <NoticeTag key="t">Open</NoticeTag>],
      [Layers, 'blue', 'Frameworks & DPS', 'CCS RM6187 · YPO DPS', <NoticeTag key="t">Framework</NoticeTag>],
      [CalendarDays, 'green', 'Market engagement day', 'Thu 14 Mar · 10:00', <Pill key="t" tone="green">Calendar</Pill>],
      [Timer, 'red', 'Tender opens in 14 days', 'Reminder set · 7 days before', <Pill key="t" tone="red">14d</Pill>],
      [Hourglass, 'neutral', 'Contract ends Mar 2027', 'Leeds City Council · facilities', <Pill key="t" tone="tender">Renewal</Pill>],
    ];
    const [I, t, b, s, tag] = items[index % 6]!;
    return <div className="tfc">
      {index === 1 && <div className="tf-stages"><NoticeTag>PIN</NoticeTag><ArrowRight size={14} /><NoticeTag>Open</NoticeTag></div>}
      {index === 3 && <div className="tfc-cal">{Array.from({ length: 14 }, (_, d) => <span key={d} data-on={d === 3 || d === 9 || undefined}>{d + 8}</span>)}</div>}
      {index === 4 && <div className="tfc-mix"><i data-m="Potential" style={{ width: '65%' }} /></div>}
      <Row><Ic i={I} tone={t} /><div><b>{b}</b><small>{s}</small></div>{tag}</Row>
    </div>;
  }
  if (index === 0) return <div className="tfc"><Row><Ic i={Mail} tone="blue" /><div><b>Your 5 tender matches</b><small>One email · grouped by match</small></div></Row><div className="tfc-lines"><Bar w={80} /><Bar w={60} /><Bar w={70} /></div></div>;
  if (index === 1) return <div className="tfc">{([['New', 'green', 'Library services'], ['Updated', 'blue', 'Fleet maintenance'], ['Closing', 'red', 'Security guarding']] as const).map(([l, t, n]) => <Row key={l}><b>{n}</b><Pill tone={t}>{l}</Pill></Row>)}</div>;
  if (index === 2) return <div className="tfc"><div className="tfc-seg"><span data-on>Daily</span><span>Weekly</span></div><Row><Ic i={Clock} tone="tender" /><b>Delivered at 08:00</b></Row></div>;
  if (index === 3) return <div className="tfc"><div className="tf-channels">{channels}</div><Row><Ic i={MessageCircle} tone="green" /><div><b>WhatsApp</b><small>2 new matches today</small></div></Row></div>;
  if (index === 4) return <div className="tfc"><Row><b>IT support services</b><span className="tm-match" data-m="Excellent">Excellent</span></Row><Row><b>Digital workplace</b><span className="tm-match" data-m="Good">Good</span></Row><Row off><b>Unrelated catering</b><small>Filtered out</small></Row></div>;
  return <div className="tfc"><Row><b>Waste services</b><NoticeTag>Open</NoticeTag></Row><Row off><b>Grounds maintenance</b><NoticeTag>Closed</NoticeTag></Row></div>;
}

const channels = ([['Email', Mail, 'blue'], ['WhatsApp', MessageCircle, 'green'], ['CRM', Database, 'violet']] as const).map(([c, I, t]) => <span key={c} className="tb-notice-tag" data-tone={t}><I size={12} />{c}</span>);
