import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { Check, ChevronDown, MapPin, Share2 } from 'lucide-react';
import { NoticeTag } from './notice-tag';
import { closesIn, shortDate, valueBands, windowProgress, type ValueBandId } from './tender-grid-data';
import './tender-grid.css';

const trial = 'https://tenderbase.co.uk/signup';
const bidServices = [
  { to: '/services/bid-services/end-to-end-bid-writing', label: 'End-to-end bid writing' },
  { to: '/services/bid-services/bid-editing-polishing', label: 'Bid editing and polishing' },
  { to: '/services/bid-services/bid-no-bid-decision', label: 'Bid / no-bid review' },
] as const;

export type FilterOption = { id: string; label: string; count: number; tag?: boolean };

/** A titled checkbox list with counts; long lists collapse behind "Show N more". */
export function FilterGroup({ title, options, selected, onToggle, limit = 5 }: { title: string; options: FilterOption[]; selected: string[]; onToggle: (id: string) => void; limit?: number }) {
  const [all, setAll] = useState(false);
  const hidden = options.length - limit;
  // A ticked option stays visible even when the list is collapsed.
  const shown = all || hidden <= 0 ? options : options.filter((o, i) => i < limit || selected.includes(o.id));
  return (
    <fieldset className="tg-group">
      <legend>{title}</legend>
      {shown.map((o) => (
        <label key={o.id} className="tg-check">
          <input type="checkbox" checked={selected.includes(o.id)} onChange={() => onToggle(o.id)} />
          {o.tag ? <NoticeTag>{o.label}</NoticeTag> : <span>{o.label}</span>}
          <small>{o.count}</small>
        </label>
      ))}
      {hidden > 0 && <button type="button" className="tg-more" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show less' : `Show ${hidden} more`}</button>}
    </fieldset>
  );
}

export function ValueFilter({ amounts, selected, onToggle }: { amounts: number[]; selected: ValueBandId[]; onToggle: (id: ValueBandId) => void }) {
  const options = valueBands.map((b) => ({ id: b.id, label: b.label, count: amounts.filter((a) => a >= b.min && a < b.max).length }));
  return <FilterGroup title="Contract value" options={options} selected={selected} onToggle={(id) => onToggle(id as ValueBandId)} />;
}

export function SmeSwitch({ checked, onChange }: { checked: boolean; onChange: (next: boolean) => void }) {
  return <label className="tg-switch"><span>Suitable for SME</span><input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} /></label>;
}

export function PublishedFilter({ from, to, onChange }: { from: string; to: string; onChange: (next: { from: string; to: string }) => void }) {
  return (
    <fieldset className="tg-group tg-dates">
      <legend>Published date</legend>
      <label>From<input type="date" value={from} max={to || undefined} onChange={(e) => onChange({ from: e.target.value, to })} /></label>
      <label>To<input type="date" value={to} min={from || undefined} onChange={(e) => onChange({ from, to: e.target.value })} /></label>
    </fieldset>
  );
}

export type TenderCardData = { id: string; title: string; buyer: string; location: string; value: string; type: string; published: string; closes: string; sme: boolean; meta?: string };

export function TenderCard({ row, asOf }: { row: TenderCardData; asOf: string }) {
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const split = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menu) return;
    const close = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === 'Escape' : !split.current?.contains(e.target as Node)) setMenu(false); };
    document.addEventListener('mousedown', close); document.addEventListener('keydown', close);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', close); };
  }, [menu]);
  async function share() {
    const data = { title: row.title, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    } catch { /* the visitor closed the share sheet */ }
  }
  const left = closesIn(asOf, row.closes);
  return (
    <article className="tg-card">
      <div className="tg-tags">
        <NoticeTag tone="green">Open for bids</NoticeTag>
        {row.sme && <NoticeTag tone="tender">SME friendly</NoticeTag>}
        <NoticeTag className="tg-type">{row.type}</NoticeTag>
      </div>
      <h3><a href={trial}>{row.title}</a></h3>
      <p className="tg-buyer"><span aria-hidden="true">{row.buyer.charAt(0)}</span>{row.buyer}</p>
      <p className="tg-place"><MapPin size={15} /><span>{row.location}{row.meta && <small> · {row.meta}</small>}</span><strong>{row.value}</strong></p>
      <div className="tg-window">
        <span>Published <b>{shortDate(row.published).replace(/ \d{4}$/, '')}</b></span>
        <span><b>Closes {shortDate(row.closes)}</b> · {left}</span>
        <div className="tg-bar" role="img" aria-label={`Bidding window ${windowProgress(row.published, row.closes, asOf)}% used`}><i style={{ width: `${windowProgress(row.published, row.closes, asOf)}%` }} /></div>
      </div>
      <div className="tg-actions">
        <button type="button" className="tg-share" aria-label={copied ? 'Link copied' : `Share ${row.title}`} title={copied ? 'Link copied' : 'Share'} onClick={share}>{copied ? <Check size={16} /> : <Share2 size={16} />}</button>
        <a className="tg-view" href={trial}>View details</a>
        <div className="tg-split" ref={split}>
          <Link to="/services/bid-services">Request for bid service</Link>
          <button type="button" aria-label="Choose a bid service" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><ChevronDown size={15} /></button>
          {menu && <div className="tg-menu" role="menu">{bidServices.map((s) => <Link key={s.to} to={s.to} role="menuitem">{s.label}</Link>)}</div>}
        </div>
      </div>
    </article>
  );
}

/** Each card sits in its own cell so it can adapt to the cell's width rather than the screen's. */
export function TenderGrid({ children }: { children: ReactNode[] }) { return <div className="tg-grid">{children.map((child, i) => <div key={i}>{child}</div>)}</div>; }
