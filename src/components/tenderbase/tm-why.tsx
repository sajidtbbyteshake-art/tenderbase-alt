import { useState } from 'react';
import { Bell, Check, FileText, FolderKanban, LifeBuoy, Minus, PenLine, Plus, Search, Ticket, Users, Workflow, Layers, type LucideIcon } from 'lucide-react';
import { NoticeTag } from './notice-tag';

type Item = { title: string; icon: LucideIcon; summary: string; lead?: string; points: { label?: string; text: string }[]; after?: string; link?: boolean };

const items: Item[] = [
  { title: 'Complete Tender Access', icon: Search,
    summary: 'Get comprehensive access to all open, awarded and expired tenders across the UK and Ireland. Use AI-driven search to quickly find the most relevant opportunities and download detailed tender documents directly from the platform.',
    lead: 'Our services include:',
    points: [{ text: 'Access to all open, awarded and expired tenders.' }, { text: 'AI-driven search to quickly find the most relevant opportunities.' }, { text: 'Download detailed tender documents directly.' }, { text: 'Coverage across the UK and Ireland.' }], link: true },
  { title: 'Smooth Tender Workflow', icon: Workflow,
    summary: 'Experience seamless tender management with a comprehensive dashboard built for how your team actually works.',
    points: [
      { label: 'Custom Folders:', text: 'Organise tenders your way with custom folders for saved opportunities.' },
      { label: 'Saved Searches:', text: 'Save your search criteria and revisit relevant tenders anytime.' },
      { label: 'Buyer and Supplier Insights:', text: 'Access detailed insights into buyers and suppliers to inform your strategy.' },
      { label: 'Competitor Analysis:', text: 'Understand competitor activity and market positioning.' },
      { label: 'Team Collaboration:', text: 'Work together with your team using built-in collaboration tools.' },
      { label: 'PIN and Pipeline Tracking:', text: 'Manage and track your tender PIN and pipeline with ease and stay ahead at every stage.' }] },
  { title: 'Additional Tendering Addon Services', icon: Layers,
    summary: 'Streamline your tendering process and save valuable time with our cost-effective add-ons. Designed for flexibility, our add-ons are available on a monthly subscription basis and can be activated whenever your business needs them.',
    lead: 'Our services include',
    points: [{ text: 'Request Tender Documents.' }, { text: 'Bid Writing Service.' }, { text: 'End to End Bid Writing Support.' }, { text: 'Bid Review and Compliance Check.' }],
    after: 'all aimed at improving efficiency, strengthening your bids, and increasing your chances of winning contracts.' },
  { title: 'Tender Alerts and Support', icon: Bell,
    summary: 'Stay informed with personalised alerts that provide daily/weekly updates on tender changes. Benefit from professional support through tickets so you have guidance throughout the tendering process.',
    points: [
      { label: 'Personalised Alerts:', text: 'Receive daily or weekly alerts tailored to your saved searches and preferences.' },
      { label: 'Timely Updates:', text: 'Get notified about new, updated and closing tenders in real-time.' },
      { label: 'Expert Support:', text: 'Access professional support via tickets for any queries or guidance.' },
      { label: 'End-to-End Guidance:', text: 'Benefit from expert advice and assistance throughout your tendering journey.' }] },
];

function Viz({ i }: { i: number }) {
  if (i === 0) return <div className="tw-viz"><div className="tw-search"><Search size={14} /> Facilities management, North West</div>
    {[['Open', 'Grounds maintenance framework'], ['Awarded', 'Highways resurfacing works'], ['Closed', 'Office cleaning services']].map(([s, t]) => <div key={t} className="tw-row"><NoticeTag kind={s as 'Open'} /><span>{t}</span><FileText size={14} /></div>)}</div>;
  if (i === 1) return <div className="tw-viz"><div className="tw-cols">{[['To Engage', 3], ['Nurturing', 2], ['Bid created', 1]].map(([n, c]) => <div key={n as string} className="tw-col"><b>{n}</b>{Array.from({ length: c as number }).map((_, k) => <i key={k} />)}</div>)}</div>
    <div className="tw-chips"><span><FolderKanban size={13} /> Folders</span><span><Users size={13} /> Team</span></div></div>;
  if (i === 2) return <div className="tw-viz">{[[FileText, 'Request Tender Documents'], [PenLine, 'Bid Writing Service'], [Check, 'Bid Review and Compliance Check']].map(([I, t]) => { const C = I as LucideIcon; return <div key={t as string} className="tw-row"><span className="tw-ic"><C size={14} /></span><span>{t as string}</span><em>Add-on</em></div>; })}</div>;
  return <div className="tw-viz"><div className="tw-row"><span className="tw-ic"><Bell size={14} /></span><span>Daily alert · 4 new tenders</span></div><div className="tw-row"><span className="tw-ic"><Ticket size={14} /></span><span>Support ticket answered</span></div><div className="tw-row"><span className="tw-ic"><LifeBuoy size={14} /></span><span>Guidance throughout your bid</span></div></div>;
}

export function TmWhy() {
  const [open, setOpen] = useState(0);
  const cur = items[open] ?? items[0]!;
  const CurIcon = cur.icon;
  return <section className="tm-sec tw" id="why-tenderbase" aria-labelledby="tm-why-title"><div className="tb-wrap">
    <div className="tm-head"><span className="tm-pill">Why Us</span><h2 id="tm-why-title">Comprehensive Services to Help You Maximise Tender Success</h2></div>
    <div className="tw-grid">
      <div className="tw-panel" aria-hidden="true"><div className="tw-panel-top"><span className="tm-badge sm"><CurIcon size={17} /></span><b>{cur.title}</b></div><Viz i={open} /></div>
      <div className="tw-acc">{items.map((it, i) => { const on = i === open; const I = it.icon; return <div key={it.title} className={`tw-item${on ? ' on' : ''}`}>
        <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}><span className="tw-ic"><I size={15} /></span><h3>{it.title}</h3>{on ? <Minus size={16} /> : <Plus size={16} />}</button>
        {on && <div className="tw-body"><p>{it.summary}</p>{it.lead && <p className="tw-lead">{it.lead}</p>}
          <ul>{it.points.map((p) => <li key={p.text}><Check size={14} /><span>{p.label && <b>{p.label} </b>}{p.text}</span></li>)}
            {it.link && <li><Check size={14} /><span>Available on a <a href="/pricing">flexible subscription plan</a>.</span></li>}</ul>
          {it.after && <p className="tw-after">{it.after}</p>}</div>}
      </div>; })}</div>
    </div>
  </div></section>;
}
