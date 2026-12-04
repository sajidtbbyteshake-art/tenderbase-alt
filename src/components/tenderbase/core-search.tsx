import { useMemo, useState } from 'react';
import { Search, Star, ChevronDown, Info, RotateCcw, Download, X } from 'lucide-react';
import { NoticeTag } from './notice-tag';
import {
  SAMPLE_NOTICES, STATUS_TABS, VEHICLES, VALUE_BANDS, filterNotices, statusCounts,
  type SearchFilters, type Vehicle,
} from './core-search-data';
import './core-search.css';

const TODAY = new Date('2026-12-04');
const fmtDate = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const fmtValue = (v: number) => v >= 1e6 ? `£${(v / 1e6).toFixed(v % 1e6 ? 2 : 0)}M` : `£${Math.round(v / 1e3)}K`;
function relative(d: string) {
  const days = Math.round((new Date(d).getTime() - TODAY.getTime()) / 864e5);
  if (days === 0) return 'Today';
  if (days < 0) return `${-days} days ago`;
  return days < 31 ? `in ${days} days` : `in ${Math.round(days / 30)} month${days >= 45 ? 's' : ''}`;
}
const LOCATIONS = ['all', ...Array.from(new Set(SAMPLE_NOTICES.map((n) => n.location))).sort()];
const empty: SearchFilters = { status: 'all', vehicles: [], location: 'all', value: 'any', query: '' };

export function CoreSearch() {
  const [f, setF] = useState<SearchFilters>({ ...empty, status: 'live' });
  const [more, setMore] = useState(true);
  const rows = useMemo(() => filterNotices(SAMPLE_NOTICES, f), [f]);
  const counts = useMemo(() => statusCounts(SAMPLE_NOTICES, f), [f]);
  const toggle = (v: Vehicle) => setF((p) => ({ ...p, vehicles: p.vehicles.includes(v) ? p.vehicles.filter((x) => x !== v) : [...p.vehicles, v] }));
  const chips = [
    ...f.vehicles.map((v) => ({ k: v, clear: () => toggle(v) })),
    ...(f.location !== 'all' ? [{ k: f.location, clear: () => setF((p) => ({ ...p, location: 'all' })) }] : []),
    ...(f.value !== 'any' ? [{ k: VALUE_BANDS.find((b) => b.id === f.value)!.label, clear: () => setF((p) => ({ ...p, value: 'any' })) }] : []),
  ];

  return (
    <div className="cs-page">
      <div className="cs-note">Preview with sample notices — not live procurement data.</div>
      <div className="cs-layout">
        <aside className="cs-rail" aria-label="Filters">
          <h2>Filters</h2>
          <fieldset>
            <legend>Procurement type <span title="How the contract is bought"><Info size={13} /></span></legend>
            {VEHICLES.map((v) => (
              <label key={v.id} className="cs-check">
                <input type="checkbox" checked={f.vehicles.includes(v.id)} onChange={() => toggle(v.id)} />
                <NoticeTag>{v.id}</NoticeTag><small>{v.hint}</small>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <button type="button" className="cs-acc" aria-expanded={more} onClick={() => setMore(!more)}>
              Tender information <ChevronDown size={15} className={more ? 'up' : ''} />
            </button>
            {more && (
              <div className="cs-more">
                <label>Location
                  <select value={f.location} onChange={(e) => setF({ ...f, location: e.target.value })}>
                    {LOCATIONS.map((l) => <option key={l} value={l}>{l === 'all' ? 'All locations' : l}</option>)}
                  </select>
                </label>
                <label>Contract value
                  <select value={f.value} onChange={(e) => setF({ ...f, value: e.target.value })}>
                    {VALUE_BANDS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
                  </select>
                </label>
              </div>
            )}
          </fieldset>
          <button type="button" className="cs-reset" onClick={() => setF({ ...empty, status: f.status })}><RotateCcw size={13} /> Clear filters</button>
        </aside>

        <main className="cs-main">
          <div className="cs-top">
            <label className="cs-search">
              <Search size={17} />
              <input aria-label="Search tenders" placeholder="nhs tenders published in this month" value={f.query} onChange={(e) => setF({ ...f, query: e.target.value })} />
              <span>Powered by AI</span>
            </label>
            <button type="button" className="cs-icon" aria-label="Download results"><Download size={16} /></button>
          </div>

          <div className="cs-tabs" role="tablist" aria-label="Opportunity status">
            {STATUS_TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={f.status === t.id} title={t.hint} onClick={() => setF({ ...f, status: t.id })}>
                {t.label}<b>{counts[t.id]}</b>
              </button>
            ))}
          </div>
          <p className="cs-hint">{STATUS_TABS.find((t) => t.id === f.status)!.hint} · <strong>{rows.length}</strong> sample notices</p>

          {chips.length > 0 && (
            <div className="cs-chips">{chips.map((c) => <button key={c.k} type="button" onClick={c.clear}>{c.k} <X size={12} /></button>)}</div>
          )}

          <div className="cs-table" role="table" aria-label="Tender results">
            <div className="cs-row cs-head" role="row">
              <span role="columnheader">Title & buyer</span><span role="columnheader">Stage</span><span role="columnheader">Location</span>
              <span role="columnheader">Published</span><span role="columnheader">Deadline</span><span role="columnheader">Value</span><span role="columnheader">Action</span>
            </div>
            {rows.map((n) => (
              <div className="cs-row" role="row" key={n.id}>
                <div className="cs-title" role="cell">
                  <div className="cs-tags"><Star size={15} className="cs-star" /><NoticeTag>{n.vehicle}</NoticeTag><small>ID {n.id}</small></div>
                  <strong>{n.title}</strong>
                  <a href="#" onClick={(e) => e.preventDefault()}>{n.buyer}</a>
                  <span className="cs-comp">Possible bidding competitors</span>
                </div>
                <span role="cell"><NoticeTag>{n.stage}</NoticeTag></span>
                <span role="cell">{n.location}</span>
                <span role="cell">{fmtDate(n.published)}<em className="ok">{relative(n.published)}</em></span>
                <span role="cell">{n.deadline ? <>{fmtDate(n.deadline)}<em className={new Date(n.deadline) < TODAY ? 'past' : 'due'}>{relative(n.deadline)}</em></> : <em>—</em>}</span>
                <span role="cell" className="cs-val">{fmtValue(n.value)}</span>
                <span role="cell"><button type="button" className="cs-save">Save to <ChevronDown size={14} /></button></span>
              </div>
            ))}
            {rows.length === 0 && <div className="cs-empty">No sample notices match these filters.</div>}
          </div>
        </main>
      </div>
    </div>
  );
}
