import { useMemo, useState } from 'react';
import { Search, Star, ChevronDown, Info, RotateCcw, Download, X, Plus, Minus, Eye, CheckCheck, Bookmark, BookmarkCheck, Settings, ArrowDown, ArrowUp } from 'lucide-react';
import type { CSSProperties, ReactElement, ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { NoticeTag } from './notice-tag';
import {
  SAMPLE_NOTICES, STATUS_TABS, VEHICLES, VALUE_BANDS, EXTRA, CPV_SECTORS, DATE_PRESETS, filterNotices, statusCounts, sectionCounts,
  MATCHES, INSIGHT, KEYWORD_MODES, SEARCH_TODAY, addKeyword, deadlineTone, groupLabel, matchCounts, sortNotices, statedValue,
  type Keyword, type KeywordMode, type Match, type SortKey, type SearchFilters, type Vehicle, type DateField,
} from './core-search-data';
import './core-search.css';

const TODAY = new Date(SEARCH_TODAY);
const fmtDate = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const fmtValue = (v: number) => v >= 1e6 ? `£${(v / 1e6).toFixed(v % 1e6 ? 2 : 0)}M` : `£${Math.round(v / 1e3)}K`;
function relative(d: string) {
  const days = Math.round((new Date(d).getTime() - TODAY.getTime()) / 864e5);
  if (days === 0) return 'Today';
  if (days < 0) return `${-days} days ago`;
  return days < 31 ? `in ${days} days` : `in ${Math.round(days / 30)} month${days >= 45 ? 's' : ''}`;
}
const STAGE_HINT: Record<string, string> = {
  Open: 'Accepting bids now', PIN: 'Early notice, not open yet', Pipeline: 'Planned for the future',
  'Pre-Tender': 'Buyer is engaging the market', Awarded: 'Contract has been awarded', Closed: 'Deadline has passed',
};
const COLUMNS = [
  { id: 'lifecycle', label: 'Lifecycle', width: '90px' }, { id: 'stage', label: 'Stage', width: '90px' },
  { id: 'location', label: 'Location', width: '105px' }, { id: 'published', label: 'Published', width: '100px' },
  { id: 'deadline', label: 'Deadline', width: '100px' }, { id: 'value', label: 'Value', width: '80px' },
] as const;
type ColumnId = (typeof COLUMNS)[number]['id'];
const DEFAULT_COLUMNS: ColumnId[] = ['stage', 'location', 'published', 'deadline', 'value'];
const SORTS: { id: SortKey; label: string }[] = [
  { id: 'default', label: 'Default' }, { id: 'relevance', label: 'Relevance' }, { id: 'published', label: 'Published' },
  { id: 'deadline', label: 'Deadline' }, { id: 'value', label: 'Value' }, { id: 'title', label: 'Title' },
];
// Compares filters by meaning: key order and empty values do not count as changes.
const sig = (f: SearchFilters) => JSON.stringify(Object.entries(f).filter(([, v]) => v && (!Array.isArray(v) || v.length)).sort(([a], [b]) => a.localeCompare(b)));
const keywordText = (k: Keyword) => k.mode === 'exact' ? `“${k.term}”` : k.mode === 'exclude' ? `Not ${k.term}` : k.term;

function Tip({ text, children }: { text: string; children: ReactElement }) {
  return <Tooltip><TooltipTrigger asChild>{children}</TooltipTrigger><TooltipContent className="max-w-60 border border-border bg-popover text-popover-foreground">{text}</TooltipContent></Tooltip>;
}
function Dots({ match }: { match: Match }) {
  const on = MATCHES.find((m) => m.id === match)?.dots ?? 0;
  return <span className="cs-dots" data-m={match} aria-hidden="true">{[1, 2, 3].map((i) => <i key={i} data-on={i <= on} />)}</span>;
}

const LOCATIONS = ['all', ...Array.from(new Set(SAMPLE_NOTICES.map((n) => n.location))).sort()];
const empty: SearchFilters = { status: 'all', vehicles: [], location: 'all', value: 'any', query: '' };

export function CoreSearch({ initialQuery = '' }: { initialQuery?: string }) {
  // A term arriving from another page searches every status, so the visitor is not left with an empty Live tab.
  const [f, setF] = useState<SearchFilters>(initialQuery ? { ...empty, query: initialQuery } : { ...empty, status: 'live' });
  const [d, setD] = useState<SearchFilters>(f); // draft, applied with the button
  const [open, setOpen] = useState<string | null>('core');
  const [kw, setKw] = useState('');
  const [kwMode, setKwMode] = useState<KeywordMode>('contains');
  const [sort, setSort] = useState<SortKey>('default');
  const [desc, setDesc] = useState(true);
  const [columns, setColumns] = useState<ColumnId[]>(DEFAULT_COLUMNS);
  const [savedSearch, setSavedSearch] = useState('');
  const [rowNote, setRowNote] = useState<Record<string, string>>({});
  const rows = useMemo(() => sortNotices(filterNotices(SAMPLE_NOTICES, f), sort, desc), [f, sort, desc]);
  const matches = useMemo(() => matchCounts(SAMPLE_NOTICES, f), [f]);
  const draft = useMemo(() => addKeyword(d, kw, kwMode), [d, kw, kwMode]); // typed but not yet entered text still counts
  const counts = useMemo(() => statusCounts(SAMPLE_NOTICES, f), [f]);
  const sc = sectionCounts(d);
  const totalActive = Object.values(sc).reduce((a, b) => a + b, 0);
  const dirty = sig(draft) !== sig(f);
  const preview = useMemo(() => filterNotices(SAMPLE_NOTICES, draft).length, [draft]);
  const toggle = (v: Vehicle) => setD((p) => ({ ...p, vehicles: p.vehicles.includes(v) ? p.vehicles.filter((x) => x !== v) : [...p.vehicles, v] }));
  // Changes made outside the panel keep any unapplied panel choices.
  const apply = (n: SearchFilters) => {
    const changed = Object.fromEntries(Object.entries(n).filter(([k, v]) => f[k as keyof SearchFilters] !== v));
    setF(n); setD((p) => ({ ...p, ...changed }));
  };
  const clearAll = () => { const n = { ...empty, status: f.status }; setF(n); setD(n); setKw(''); };
  const flip = (list: Match[] | undefined, m: Match) => list?.includes(m) ? list.filter((x) => x !== m) : [...(list ?? []), m];
  const shown = COLUMNS.filter((c) => columns.includes(c.id));
  const has = (id: ColumnId) => columns.includes(id);
  const isSaved = savedSearch === sig(f);
  const saveSearch = () => setSavedSearch(isSaved ? '' : sig(f));
  const preset = f.datePreset && DATE_PRESETS[f.dateField ?? 'deadline'].find((p) => p.id === f.datePreset);
  const dateName = f.dateField === 'published' ? 'Published' : 'Deadline';
  const group = (name: string, values: string[], clear: () => void) => values.length ? [{ k: groupLabel(name, values), full: `${name}: ${values.join(', ')}`, clear }] : [];
  const chips = [
    ...group('Keyword', (f.keywords ?? []).map(keywordText), () => apply({ ...f, keywords: [] })),
    ...group('Type', f.vehicles, () => apply({ ...f, vehicles: [] })),
    ...group('Relevance', f.relevance ?? [], () => apply({ ...f, relevance: [] })),
    ...group('Value', f.value !== 'any' ? [VALUE_BANDS.find((b) => b.id === f.value)?.label ?? ''] : [], () => apply({ ...f, value: 'any' })),
    ...group(dateName, preset ? [preset.label] : f.from || f.to ? [`${f.from ?? '…'} – ${f.to ?? '…'}`] : [], () => apply({ ...f, datePreset: undefined, from: undefined, to: undefined })),
    ...group('Location', f.location !== 'all' ? [f.location] : [], () => apply({ ...f, location: 'all' })),
    ...group('Sector', f.cpv ?? [], () => apply({ ...f, cpv: [] })),
    ...group('SME', f.sme ? ['Suitable'] : [], () => apply({ ...f, sme: false })),
    ...group('Buyer', f.buyer?.trim() ? [f.buyer] : [], () => apply({ ...f, buyer: '' })),
    ...group('Supplier', f.supplier?.trim() ? [f.supplier] : [], () => apply({ ...f, supplier: '' })),
    ...group('My tenders', f.shortlist ? ['Shortlisted'] : [], () => apply({ ...f, shortlist: false })),
    ...group('ID', f.tbId?.trim() ? [f.tbId] : [], () => apply({ ...f, tbId: '' })),
  ];

  return (
    <TooltipProvider delayDuration={200}><div className="cs-page">
      <div className="cs-note">Preview with sample notices — not live procurement data.</div>
      <div className="cs-layout">
        <aside className="cs-rail" aria-label="Filters">
          <div className="cs-rail-head">
            <h2>Filter by{totalActive > 0 && <b>{totalActive}</b>}</h2>
            <Tip text="Reset filters in this panel"><button type="button" aria-label="Reset all filters" onClick={() => { setD({ ...empty, status: f.status, query: f.query }); setKw(''); }}><RotateCcw size={14} /></button></Tip>
          </div>
          <div className="cs-sections">
            <Section id="core" title="Core Tender" hint="Keywords, type, relevance and value" count={sc.core} open={open} setOpen={setOpen}>
              <label className="cs-label" htmlFor="cs-kw">Keyword search</label>
              <div className="cs-kw">
                <div className="cs-kw-field"><Search size={14} aria-hidden="true" /><input id="cs-kw" placeholder="Title, description or buyer" value={kw} onChange={(e) => setKw(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); setD(draft); setKw(''); } }} /></div>
                <div className="cs-kw-modes" role="group" aria-label="Keyword matching">
                  {KEYWORD_MODES.map((m) => <Tip key={m.id} text={m.hint}><button type="button" aria-pressed={kwMode === m.id} onClick={() => setKwMode(m.id)}>{m.label}</button></Tip>)}
                </div>
              </div>
              {d.keywords?.length ? <div className="cs-kw-chips">{d.keywords.map((k) => (
                <Tip key={k.term} text={`${KEYWORD_MODES.find((m) => m.id === k.mode)?.label}: click to remove`}><button type="button" data-mode={k.mode} aria-label={`Remove keyword ${keywordText(k)}`} onClick={() => setD((p) => ({ ...p, keywords: (p.keywords ?? []).filter((x) => x.term !== k.term) }))}><span>{keywordText(k)}</span><X size={11} /></button></Tip>
              ))}</div> : <small className="cs-kw-help">Press Enter to add a keyword</small>}
              <p className="cs-label">Procurement type</p>
              {VEHICLES.map((v) => (
                <label key={v.id} className="cs-check">
                  <input type="checkbox" checked={d.vehicles.includes(v.id)} onChange={() => toggle(v.id)} />
                  <NoticeTag>{v.id}</NoticeTag><small>{v.hint}</small>
                </label>
              ))}
              <p className="cs-label">Tender relevance</p>
              {MATCHES.map((m) => (
                <Tip key={m.id} text={m.hint}><label className="cs-check">
                  <input type="checkbox" checked={!!d.relevance?.includes(m.id)} onChange={() => setD((p) => ({ ...p, relevance: flip(p.relevance, m.id) }))} />
                  <span>{m.id} match</span><Dots match={m.id} />
                </label></Tip>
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
            <Tip text={dirty ? 'Update results with these filters' : 'Change a filter first'}><span className="block"><button type="button" className="cs-apply-btn" disabled={!dirty} onClick={() => { setF(draft); setD(draft); setKw(''); }}>Apply changes{dirty && ` (${preview} notices)`}</button></span></Tip>
          </div>
        </aside>

        <main className="cs-main">
          <div className="cs-top">
            <label className="cs-search">
              <Search size={17} />
              <input aria-label="Search tenders" placeholder="nhs tenders published in this month" value={f.query} onChange={(e) => apply({ ...f, query: e.target.value })} />
              <span>Powered by AI</span>
            </label>
            <Tip text="Download results"><button type="button" className="cs-icon" aria-label="Download results"><Download size={16} /></button></Tip>
          </div>

          <div className="cs-tabs" role="tablist" aria-label="Opportunity status">
            {STATUS_TABS.map((t) => (
              <Tip key={t.id} text={t.hint}><button type="button" role="tab" aria-selected={f.status === t.id} onClick={() => apply({ ...f, status: t.id })}>
                {t.label}<b>{counts[t.id]}</b>
              </button></Tip>
            ))}
          </div>
          <div className="cs-bar">
            <div className="cs-summary">
              <span><strong>{rows.length}</strong> sample notices</span>
              {MATCHES.map((m) => <Tip key={m.id} text={f.relevance?.includes(m.id) ? 'Click to remove this filter' : `${m.hint}. Click to filter`}><button type="button" className="cs-match" data-m={m.id} aria-pressed={!!f.relevance?.includes(m.id)}
                onClick={() => { setF((p) => ({ ...p, relevance: flip(p.relevance, m.id) })); setD((p) => ({ ...p, relevance: flip(f.relevance, m.id) })); }}>{m.id} {matches[m.id]}</button></Tip>)}
            </div>
            <div className="cs-tools">
              <Tip text="Choose the results order"><select aria-label="Sort results" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>{SORTS.map((o) => <option key={o.id} value={o.id}>Sort: {o.label}</option>)}</select></Tip>
              <Tip text={sort === 'default' ? 'Pick a sort order first' : desc ? 'Descending. Click to reverse' : 'Ascending. Click to reverse'}><button type="button" className="cs-tool" aria-label="Reverse sort order" aria-disabled={sort === 'default'} onClick={() => { if (sort !== 'default') setDesc(!desc); }}>{desc ? <ArrowDown size={15} /> : <ArrowUp size={15} />}</button></Tip>
              <Tip text={isSaved ? 'Search saved. Click to undo' : 'Save this search'}><button type="button" className="cs-tool" aria-label="Save this search" aria-pressed={isSaved} onClick={saveSearch}>{isSaved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}</button></Tip>
              <DropdownMenu>
                <Tip text="Show or hide columns"><DropdownMenuTrigger asChild><button type="button" className="cs-tool" aria-label="Column settings"><Settings size={15} /></button></DropdownMenuTrigger></Tip>
                <DropdownMenuContent align="end"><DropdownMenuLabel>Columns</DropdownMenuLabel>
                  {COLUMNS.map((c) => <DropdownMenuCheckboxItem key={c.id} checked={has(c.id)} onSelect={(e) => e.preventDefault()} onCheckedChange={(on) => setColumns((p) => on ? [...p, c.id] : p.filter((x) => x !== c.id))}>{c.label}</DropdownMenuCheckboxItem>)}
                </DropdownMenuContent>
              </DropdownMenu>
              <Tip text="Reset sort and columns"><button type="button" className="cs-tool" aria-label="Reset sort and columns" onClick={() => { setSort('default'); setDesc(true); setColumns(DEFAULT_COLUMNS); }}><RotateCcw size={15} /></button></Tip>
            </div>
          </div>

          {chips.length > 0 && (
            <div className="cs-chips">
              {chips.map((c) => <Tip key={c.k} text={c.full}><button type="button" aria-label={`Remove filter ${c.full}`} onClick={c.clear}><span>{c.k}</span><X size={12} /></button></Tip>)}
              <Tip text={isSaved ? 'Click to undo' : 'Keep these filters for later'}><button type="button" className="cs-clearall" onClick={saveSearch}>{isSaved ? 'Saved' : 'Save search'}</button></Tip>
              <Tip text="Remove every filter"><button type="button" className="cs-clearall" onClick={clearAll}>Clear all</button></Tip>
            </div>
          )}

          <div className="cs-table" role="table" aria-label="Tender results" style={{ '--cs-cols': `minmax(230px,1fr) ${shown.map((c) => c.width).join(' ')} 95px` } as CSSProperties}>
            <div className="cs-row cs-head" role="row">
              <span role="columnheader">Title & buyer</span>{shown.map((c) => <span key={c.id} role="columnheader">{c.label}</span>)}<span role="columnheader">Action</span>
            </div>
            {rows.map((n) => {
              const info = INSIGHT[n.id];
              const value = statedValue(n.value);
              const starred = !!EXTRA[n.id]?.shortlisted;
              return (
              <div className="cs-row" role="row" key={n.id}>
                <div className="cs-title" role="cell">
                  <div className="cs-tags">
                    <Tip text={starred ? 'On your shortlist' : 'Not shortlisted'}><span><Star size={15} className="cs-star" fill={starred ? 'currentColor' : 'none'} /></span></Tip>
                    {info && <Tip text={MATCHES.find((m) => m.id === info.match)?.hint ?? ''}><span className="cs-match" data-m={info.match}>{info.match} match <Dots match={info.match} /></span></Tip>}
                    <Tip text={VEHICLES.find((v) => v.id === n.vehicle)?.hint ?? ''}><span><NoticeTag>{n.vehicle}</NoticeTag></span></Tip>
                    {info && <Tip text="Views by your team"><span className="cs-meta"><Eye size={13} aria-label="Team views" />{info.views}</span></Tip>}
                    {info?.seen && <Tip text="You have viewed this"><span className="cs-meta"><CheckCheck size={14} aria-label="Viewed" /></span></Tip>}
                    <small>ID {n.id}</small>
                  </div>
                  <strong>{n.title}</strong>
                  <a href="#" onClick={(e) => e.preventDefault()}>{n.buyer}</a>
                  <Tip text="See likely bidders on a sample tender"><Link to="/tenders/hounslow-homecare-services" hash="competitors" className="cs-comp">Possible bidding competitors</Link></Tip>
                </div>
                {has('lifecycle') && <span role="cell">Not started</span>}
                {has('stage') && <span role="cell"><Tip text={STAGE_HINT[n.stage] ?? ''}><span><NoticeTag>{n.stage}</NoticeTag></span></Tip></span>}
                {has('location') && <span role="cell">{n.location}</span>}
                {has('published') && <span role="cell">{fmtDate(n.published)}<em>{relative(n.published)}</em></span>}
                {has('deadline') && <span role="cell">{n.deadline ? <>{fmtDate(n.deadline)}<em data-tone={deadlineTone(n.deadline, SEARCH_TODAY)}>{relative(n.deadline)}</em></> : <em>Not stated</em>}</span>}
                {has('value') && <span role="cell" className={value === null ? '' : 'cs-val'}>{value === null ? <em>Not stated</em> : fmtValue(value)}</span>}
                <span role="cell">
                  <DropdownMenu>
                    <Tip text="Save or assign this tender"><DropdownMenuTrigger asChild><button type="button" className="cs-save">Save to <ChevronDown size={14} /></button></DropdownMenuTrigger></Tip>
                    <DropdownMenuContent align="end">
                      {['Pipeline', 'Shortlist', 'Folder'].map((x) => <DropdownMenuItem key={x} onSelect={() => setRowNote((p) => ({ ...p, [n.id]: `In ${x}` }))}>{x}</DropdownMenuItem>)}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onSelect={() => setRowNote((p) => ({ ...p, [n.id]: 'Assigned to me' }))}>Assign to me</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  {rowNote[n.id] && <em>{rowNote[n.id]}</em>}
                </span>
              </div>
              );
            })}
            {rows.length === 0 && <div className="cs-empty">No sample notices match these filters.</div>}
          </div>
        </main>
      </div>
    </div></TooltipProvider>
  );
}

function Section({ id, title, hint, count, open, setOpen, children }: { id: string; title: string; hint: string; count: number; open: string | null; setOpen: (v: string | null) => void; children: ReactNode }) {
  const isOpen = open === id;
  return (
    <section className={`cs-sec${isOpen ? ' is-open' : ''}`}>
      <button type="button" className="cs-sec-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : id)}>
        <span>{title}<Tip text={hint}><span className="cs-info"><Info size={12} aria-label={hint} /></span></Tip>{count > 0 && <b>{count}</b>}</span>
        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
      </button>
      {isOpen && <div className="cs-sec-body">{children}</div>}
    </section>
  );
}
