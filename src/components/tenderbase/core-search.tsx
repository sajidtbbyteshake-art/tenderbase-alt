import { useMemo, useState } from 'react';
import { Search, Star, ChevronDown, Info, RotateCcw, Download, X, Plus, Minus } from 'lucide-react';
import type { ReactNode } from 'react';
import { NoticeTag } from './notice-tag';
import {
  SAMPLE_NOTICES, STATUS_TABS, VEHICLES, VALUE_BANDS, CPV_SECTORS, DATE_PRESETS, filterNotices, statusCounts, sectionCounts,
  type SearchFilters, type Vehicle, type DateField,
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

export function CoreSearch({ initialQuery = '' }: { initialQuery?: string }) {
  // A term arriving from another page searches every status, so the visitor is not left with an empty Live tab.
  const [f, setF] = useState<SearchFilters>(initialQuery ? { ...empty, query: initialQuery } : { ...empty, status: 'live' });
  const [d, setD] = useState<SearchFilters>(f); // draft, applied with the button
  const [open, setOpen] = useState<string | null>('core');
  const rows = useMemo(() => filterNotices(SAMPLE_NOTICES, f), [f]);
  const counts = useMemo(() => statusCounts(SAMPLE_NOTICES, f), [f]);
  const sc = sectionCounts(d);
  const totalActive = Object.values(sc).reduce((a, b) => a + b, 0);
  const dirty = JSON.stringify(d) !== JSON.stringify(f);
  const preview = useMemo(() => filterNotices(SAMPLE_NOTICES, d).length, [d]);
  const toggle = (v: Vehicle) => setD((p) => ({ ...p, vehicles: p.vehicles.includes(v) ? p.vehicles.filter((x) => x !== v) : [...p.vehicles, v] }));
  const apply = (n: SearchFilters) => { setF(n); setD(n); };
  const preset = f.datePreset && DATE_PRESETS[f.dateField ?? 'deadline'].find((p) => p.id === f.datePreset);
  const chips = [
    ...f.vehicles.map((v) => ({ k: v, clear: () => apply({ ...f, vehicles: f.vehicles.filter((x) => x !== v) }) })),
    ...(f.value !== 'any' ? [{ k: VALUE_BANDS.find((b) => b.id === f.value)!.label, clear: () => apply({ ...f, value: 'any' }) }] : []),
    ...(preset ? [{ k: `${f.dateField === 'published' ? 'Published' : 'Deadline'}: ${preset.label}`, clear: () => apply({ ...f, datePreset: undefined }) }] : []),
    ...(f.from || f.to ? [{ k: `${f.dateField === 'published' ? 'Published' : 'Deadline'}: ${f.from ?? '…'} – ${f.to ?? '…'}`, clear: () => apply({ ...f, from: undefined, to: undefined }) }] : []),
    ...(f.location !== 'all' ? [{ k: f.location, clear: () => apply({ ...f, location: 'all' }) }] : []),
    ...(f.cpv ?? []).map((c) => ({ k: c, clear: () => apply({ ...f, cpv: f.cpv!.filter((x) => x !== c) }) })),
    ...(f.sme ? [{ k: 'SME suitable', clear: () => apply({ ...f, sme: false }) }] : []),
    ...(f.buyer?.trim() ? [{ k: `Buyer: ${f.buyer}`, clear: () => apply({ ...f, buyer: '' }) }] : []),
    ...(f.supplier?.trim() ? [{ k: `Supplier: ${f.supplier}`, clear: () => apply({ ...f, supplier: '' }) }] : []),
    ...(f.shortlist ? [{ k: 'Shortlisted', clear: () => apply({ ...f, shortlist: false }) }] : []),
    ...(f.tbId?.trim() ? [{ k: `ID ${f.tbId}`, clear: () => apply({ ...f, tbId: '' }) }] : []),
  ];

  return (
    <div className="cs-page">
      <div className="cs-note">Preview with sample notices — not live procurement data.</div>
      <div className="cs-layout">
        <aside className="cs-rail" aria-label="Filters">
          <div className="cs-rail-head">
            <h2>Filter by{totalActive > 0 && <b>{totalActive}</b>}</h2>
            <button type="button" aria-label="Reset all filters" title="Reset all" onClick={() => setD({ ...empty, status: f.status })}><RotateCcw size={14} /></button>
          </div>
          <div className="cs-sections">
            <Section id="core" title="Core Tender" hint="Procurement type and contract value" count={sc.core} open={open} setOpen={setOpen}>
              <p className="cs-label">Procurement type</p>
              {VEHICLES.map((v) => (
                <label key={v.id} className="cs-check">
                  <input type="checkbox" checked={d.vehicles.includes(v.id)} onChange={() => toggle(v.id)} />
                  <NoticeTag>{v.id}</NoticeTag><small>{v.hint}</small>
                </label>
              ))}
              <p className="cs-label">Contract value</p>
              <div className="cs-pills">
                {VALUE_BANDS.map((b) => <button key={b.id} type="button" aria-pressed={d.value === b.id} onClick={() => setD({ ...d, value: b.id })}>{b.label}</button>)}
              </div>
            </Section>
            <Section id="dates" title="Dates & Location" hint="One date filter at a time, plus location" count={sc.dates} open={open} setOpen={setOpen}>
              <div className="cs-seg" role="radiogroup" aria-label="Date type">
                {(['deadline', 'published'] as DateField[]).map((k) => (
                  <button key={k} type="button" role="radio" aria-checked={(d.dateField ?? 'deadline') === k} onClick={() => setD({ ...d, dateField: k, datePreset: undefined })}>{k === 'deadline' ? 'Deadline' : 'Published'}</button>
                ))}
              </div>
              <div className="cs-pills">
                {DATE_PRESETS[d.dateField ?? 'deadline'].map((p) => <button key={p.id} type="button" aria-pressed={d.datePreset === p.id} onClick={() => setD({ ...d, datePreset: d.datePreset === p.id ? undefined : p.id, from: undefined, to: undefined })}>{p.label}</button>)}
              </div>
              <div className="cs-range">
                <label>From<input type="date" value={d.from ?? ''} onChange={(e) => setD({ ...d, from: e.target.value || undefined, datePreset: undefined })} /></label>
                <label>To<input type="date" value={d.to ?? ''} onChange={(e) => setD({ ...d, to: e.target.value || undefined, datePreset: undefined })} /></label>
              </div>
              <label className="cs-field">Tender location
                <select value={d.location} onChange={(e) => setD({ ...d, location: e.target.value })}>
                  {LOCATIONS.map((l) => <option key={l} value={l}>{l === 'all' ? 'All locations' : l}</option>)}
                </select>
              </label>
            </Section>
            <Section id="classification" title="Classification" hint="Sector (CPV) and SME suitability" count={sc.classification} open={open} setOpen={setOpen}>
              <p className="cs-label">Sector / CPV</p>
              <div className="cs-pills">
                {CPV_SECTORS.map((c) => <button key={c} type="button" aria-pressed={!!d.cpv?.includes(c)} onClick={() => setD({ ...d, cpv: d.cpv?.includes(c) ? d.cpv.filter((x) => x !== c) : [...(d.cpv ?? []), c] })}>{c}</button>)}
              </div>
              <label className="cs-switch"><span>Suitable for SMEs only</span><input type="checkbox" role="switch" checked={!!d.sme} onChange={(e) => setD({ ...d, sme: e.target.checked })} /></label>
            </Section>
            <Section id="parties" title="Parties" hint="Buyer or awarded supplier name" count={sc.parties} open={open} setOpen={setOpen}>
              <label className="cs-field">Buyer<input placeholder="e.g. Kent County Council" value={d.buyer ?? ''} onChange={(e) => setD({ ...d, buyer: e.target.value })} /></label>
              <label className="cs-field">Awarded supplier<input placeholder="e.g. Mitie" value={d.supplier ?? ''} onChange={(e) => setD({ ...d, supplier: e.target.value })} /></label>
            </Section>
            <Section id="mine" title="My Tenders" hint="Your shortlist or a Tenderbase ID" count={sc.mine} open={open} setOpen={setOpen}>
              <label className="cs-switch"><span>Show shortlisted only</span><input type="checkbox" role="switch" checked={!!d.shortlist} onChange={(e) => setD({ ...d, shortlist: e.target.checked })} /></label>
              <label className="cs-field">Tenderbase ID<input inputMode="numeric" placeholder="8-digit ID" value={d.tbId ?? ''} onChange={(e) => setD({ ...d, tbId: e.target.value.replace(/\D/g, '').slice(0, 8) })} /></label>
            </Section>
          </div>
          <div className="cs-apply">
            <button type="button" className="cs-apply-btn" disabled={!dirty} onClick={() => setF(d)}>Apply changes{dirty && ` (${preview} notices)`}</button>
          </div>
        </aside>

        <main className="cs-main">
          <div className="cs-top">
            <label className="cs-search">
              <Search size={17} />
              <input aria-label="Search tenders" placeholder="nhs tenders published in this month" value={f.query} onChange={(e) => apply({ ...f, query: e.target.value })} />
              <span>Powered by AI</span>
            </label>
            <button type="button" className="cs-icon" aria-label="Download results"><Download size={16} /></button>
          </div>

          <div className="cs-tabs" role="tablist" aria-label="Opportunity status">
            {STATUS_TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={f.status === t.id} title={t.hint} onClick={() => apply({ ...f, status: t.id })}>
                {t.label}<b>{counts[t.id]}</b>
              </button>
            ))}
          </div>
          <p className="cs-hint">{STATUS_TABS.find((t) => t.id === f.status)!.hint} · <strong>{rows.length}</strong> sample notices</p>

          {chips.length > 0 && (
            <div className="cs-chips">{chips.length > 1 && <button type="button" className="cs-clearall" onClick={() => apply({ ...empty, status: f.status, query: f.query })}>Clear all</button>}{chips.map((c) => <button key={c.k} type="button" onClick={c.clear}>{c.k} <X size={12} /></button>)}</div>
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

function Section({ id, title, hint, count, open, setOpen, children }: { id: string; title: string; hint: string; count: number; open: string | null; setOpen: (v: string | null) => void; children: ReactNode }) {
  const isOpen = open === id;
  return (
    <section className={`cs-sec${isOpen ? ' is-open' : ''}`}>
      <button type="button" className="cs-sec-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : id)}>
        <span>{title}<span className="cs-info" title={hint}><Info size={12} /></span>{count > 0 && <b>{count}</b>}</span>
        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
      </button>
      {isOpen && <div className="cs-sec-body">{children}</div>}
    </section>
  );
}
