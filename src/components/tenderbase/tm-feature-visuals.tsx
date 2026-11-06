import { Bell, Bookmark, CalendarClock, Check, Mail, MapPin, Search, SlidersHorizontal, Sparkles, Target, Building2, ArrowRight, Radio, type LucideIcon } from 'lucide-react';
import { NoticeTag } from './notice-tag';

export type FeatureKind = 'search' | 'scoring' | 'saved' | 'pipeline' | 'alerts';
const icons: Record<FeatureKind, LucideIcon> = { search: Sparkles, scoring: Target, saved: Bookmark, pipeline: CalendarClock, alerts: Bell };
export const featureIcons = icons;

export function FeatureVisual({ kind, compact = false, index = 0 }: { kind: FeatureKind; compact?: boolean; index?: number }) {
  const Icon = icons[kind];
  return <div className={`tf-visual${compact ? ' tf-visual-small' : ''}`} aria-hidden="true">
    {!compact && <div className="tf-window"><span><i /><i /><i /></span><b><Icon size={14} />{({ search: 'AI tender search', scoring: 'Your tender matches', saved: 'Saved searches', pipeline: 'Procurement pipeline', alerts: 'Your tender alert' })[kind]}</b><SlidersHorizontal size={14} /></div>}
    {kind === 'search' && <div className="tf-search-viz">
      <div className="tf-query"><Search size={17} /><span>{compact ? ['Plain English search', 'Closing next month', 'Kent', 'Councils', 'One search', 'Your filters'][index % 6] : 'IT support for councils in Kent, closing next month'}</span><Sparkles size={16} /></div>
      <div className="tf-filter-chips"><span><MapPin size={12} />Kent</span><span><Building2 size={12} />Councils</span><span><CalendarClock size={12} />Next month</span></div>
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
      <div className="tf-channels">{['Email', 'WhatsApp', 'CRM'].map(c => <span key={c}>{c}</span>)}</div>
      {!compact && <div className="tf-bottom"><Check size={13} />Only open, relevant tenders</div>}
    </div>}
  </div>;
}

function Result({ title, match }: { title: string; match: string }) {
  return <div className="tf-result"><div><b>{title}</b><small><NoticeTag>Open</NoticeTag>UK & Ireland</small></div><span className="tm-match" data-m={match}>{match}</span></div>;
}