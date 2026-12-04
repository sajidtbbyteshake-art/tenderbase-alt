import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, CalendarDays, ChevronDown, Download, ExternalLink, FileText, Filter, FolderSearch, Layers, List, RotateCcw, Star, Users, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { arrangements, barStatus, canJoin, datePct, dateLabel, dpsStatus, dpsStatusLabel, nextCutoff, recentCallOffs, demoToday, filterArrangements, monthDate, monthIndex, statusLabel, visibleBar, type Arrangement } from './framework-tracker-data';
import './framework-tracker.css';

const ranges = [{ label: '3 Months', months: 3 }, { label: '6 Months', months: 6 }, { label: 'Year', months: 12 }, { label: 'All', months: 0 }];
const monthName = (m: number, o: Intl.DateTimeFormatOptions) => monthDate(m).toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });

export function FrameworkTracker() {
  const [kind, setKind] = useState<Arrangement['kind']>('Framework');
  const [menu, setMenu] = useState(false);
  const [view, setView] = useState<'Timeline' | 'List'>('Timeline');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('');
  const [status, setStatus] = useState('');
  const [notifiedOnly, setNotifiedOnly] = useState(false);
  const [starred, setStarred] = useState(['10028471']);
  const [alerts] = useState(['10028472', '10028477']);
  const [collapsed, setCollapsed] = useState(false);
  const [range, setRange] = useState(12);
  const [first, setFirst] = useState(monthIndex(demoToday) - 1);
  const [selected, setSelected] = useState<Arrangement | null>(null);

  const all = arrangements.filter(r => r.kind === kind);
  const rows = filterArrangements(arrangements, { kind, query, region, category: '', quick: notifiedOnly ? 'Notifications enabled' : 'All', saved: [], alerts })
    .filter(r => !status || (kind === 'DPS' ? dpsStatus(r) === status : barStatus(r) === status)).sort((a, b) => a.expiry.localeCompare(b.expiry));
  const allStart = Math.min(...all.map(r => monthIndex(r.start)));
  const allEnd = Math.max(...all.map(r => monthIndex(r.expiry)));
  const months = range || allEnd - allStart + 1;
  const start = range ? first : allStart;
  const cols = Array.from({ length: months }, (_, i) => start + i);
  const years = cols.reduce<{ year: number; span: number }[]>((acc, m) => { const y = monthDate(m).getUTCFullYear(); const last = acc[acc.length - 1]; if (last?.year === y) last.span++; else acc.push({ year: y, span: 1 }); return acc; }, []);
  const grid = { gridTemplateColumns: `repeat(${months}, minmax(34px, 1fr))` };
  const todayCol = monthIndex(demoToday) - start;
  const todayPct = ((todayCol + (new Date(`${demoToday}T00:00:00Z`).getUTCDate() - 1) / 31) / months) * 100;
  const isDps = kind === 'DPS';
  const label = (r: Arrangement) => r.kind === 'DPS' ? dpsStatusLabel[dpsStatus(r)] : statusLabel[barStatus(r)];
  const cutoff = (r: Arrangement) => { const c = nextCutoff(r); return c ? dateLabel(c) : 'No cut-off set'; };
  const renewal = (r: Arrangement) => r.kind === 'DPS' ? cutoff(r) : r.renewal ? dateLabel(r.renewal) : 'Not confirmed';
  const tone = (r: Arrangement) => r.kind === 'DPS' ? `dps-${dpsStatus(r)}` : barStatus(r);
  const reset = () => { setQuery(''); setRegion(''); setStatus(''); setNotifiedOnly(false); setFirst(monthIndex(demoToday) - 1); setRange(12); };
  const exportRows = () => {
    const cells = isDps
      ? [['Tenderbase ID', 'Title', 'Buyer', 'Lots', 'Status', 'Next cut-off', 'Typical review', 'Admitted suppliers', 'Call-offs (12 months)', 'Runs until'], ...rows.map(r => [r.id, r.title, r.buyer, (r.dps?.lots ?? []).join('; '), label(r), nextCutoff(r) ?? '', r.dps?.reviewDays ?? '', String(r.suppliers), String(recentCallOffs(r).length), r.expiry])]
      : [['Tenderbase ID', 'Title', 'Buyer', 'Start', 'Expiry', 'Estimated renewal', 'Status'], ...rows.map(r => [r.id, r.title, r.buyer, r.start, r.expiry, r.renewal ?? '', label(r)])];
    const url = URL.createObjectURL(new Blob([cells.map(c => c.map(v => `"${v.replaceAll('"', '""')}"`).join(',')).join('\r\n')], { type: 'text/csv' }));
    const a = document.createElement('a'); a.href = url; a.download = `tenderbase-${kind.toLowerCase()}-pipeline.csv`; a.click(); URL.revokeObjectURL(url);
  };
  const count = (s: string) => all.filter(r => barStatus(r) === s).length;
  const soon = new Date(Date.parse(demoToday) + 30 * 86400000).toISOString().slice(0, 10);

  return <div className="fp-page">
    <aside className="fp-rail"><Link to="/dashboard3" aria-label="Dashboard"><Layers size={20} /></Link><span><FolderSearch size={17} /></span><span className="on"><FileText size={17} /></span></aside>
    <header className="fp-nav">
      <Link to="/dashboard3">Dashboard</Link><span>Manage tender <ChevronDown size={14} /></span>
      <div className="fp-menu-wrap"><Button variant="ghost" className="fp-nav-on" aria-expanded={menu} onClick={() => setMenu(!menu)}>Pipeline <ChevronDown size={14} /></Button>
        {menu && <div className="fp-menu" role="menu">{(['DPS', 'Framework'] as const).map(k => <Button key={k} variant="ghost" role="menuitem" className={kind === k ? 'on' : ''} onClick={() => { setKind(k); setMenu(false); }}>{k === 'DPS' ? <FolderSearch size={15} /> : <FileText size={15} />}{k} Pipeline</Button>)}</div>}</div>
      <span>Buyer <ChevronDown size={14} /></span><span>My Competitors</span><span>Team</span><span>Manage bid</span>
      <span className="fp-avatar">TF</span>
    </header>
    <main className="fp-main">
      <div className="fp-title"><div><h1>{kind} Pipeline</h1><p>{isDps ? 'Find dynamic purchasing systems you can join now, their next evaluation cut-off and recent call-off activity.' : 'Monitor framework arrangements and their expected renewal dates.'}</p></div>
        {isDps ? <div className="fp-stats" aria-label="Pipeline summary"><span className="open"><b>{all.filter(canJoin).length} of {all.length}</b> Open to join</span><span className="approaching"><b>{all.filter(r => { const c = nextCutoff(r); return c && c <= soon; }).length}</b> Cut-offs in 30 days</span><span><b>{all.reduce((n, r) => n + recentCallOffs(r).length, 0)}</b> Call-offs in 12 months</span><span><b>{all.reduce((n, r) => n + r.suppliers, 0)}</b> Admitted suppliers</span></div>
        : <div className="fp-stats" aria-label="Pipeline summary"><span><b>{all.length}</b> Total tracked</span><span className="approaching"><b>{count('approaching')}</b> Renewing soon</span><span className="expiring"><b>{count('expiring')}</b> Expiring soon</span></div>}</div>

      <div className="fp-toolbar">
        <div className="fp-tl"><Button variant="outline" size="icon" aria-label="Filters" aria-pressed={filtersOpen} onClick={() => setFiltersOpen(!filtersOpen)}><Filter size={16} /></Button><span>{rows.length} {kind} available</span></div>
        {view === 'Timeline' && <div className="fp-period">
          <div className="fp-seg" role="group" aria-label="Timeline range">{ranges.map(r => <Button key={r.label} variant="ghost" aria-pressed={range === r.months} className={range === r.months ? 'on' : ''} onClick={() => setRange(r.months)}>{r.label}</Button>)}</div>
          {range > 0 && <><Button variant="outline" size="icon" aria-label="Previous period" onClick={() => setFirst(first - range)}><ArrowLeft size={16} /></Button><strong>{monthName(start, { month: 'short', year: 'numeric' })} – {monthName(start + months - 1, { month: 'short', year: 'numeric' })}</strong><Button variant="outline" size="icon" aria-label="Next period" onClick={() => setFirst(first + range)}><ArrowRight size={16} /></Button></>}
        </div>}
        <div className="fp-tr">
          <div className="fp-seg" role="group" aria-label="View">{(['Timeline', 'List'] as const).map(v => <Button key={v} variant="ghost" aria-pressed={view === v} className={view === v ? 'on' : ''} onClick={() => setView(v)}>{v === 'Timeline' ? <CalendarDays size={14} /> : <List size={14} />}{v}</Button>)}</div>
          <label className="fp-switch">Show Notified<input type="checkbox" checked={notifiedOnly} onChange={e => setNotifiedOnly(e.target.checked)} /><i /></label>
          <Button variant="outline" size="icon" aria-label="Reset" onClick={reset}><RotateCcw size={15} /></Button>
          <Button variant="outline" size="icon" aria-label="Download list" onClick={exportRows}><Download size={15} /></Button>
        </div>
      </div>

      {filtersOpen && <div className="fp-filters">
        <input aria-label="Search pipeline" placeholder="Search title, buyer or Tenderbase ID" value={query} onChange={e => setQuery(e.target.value)} />
        <select aria-label="Region" value={region} onChange={e => setRegion(e.target.value)}><option value="">All regions</option>{[...new Set(all.map(r => r.region))].sort().map(v => <option key={v}>{v}</option>)}</select>
        <select aria-label="Status" value={status} onChange={e => setStatus(e.target.value)}><option value="">All statuses</option>{Object.entries(isDps ? dpsStatusLabel : statusLabel).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <Button variant="ghost" onClick={reset}><X size={14} />Clear</Button>
      </div>}

      {view === 'Timeline' && <Button variant="outline" className="fp-collapse" onClick={() => setCollapsed(!collapsed)}>{collapsed ? '▸ Expand' : '◂ Collapse'}</Button>}

      {!rows.length ? <div className="fp-empty"><h3>No {kind.toLowerCase()} arrangements found</h3><p>Try another search or clear your filters.</p><Button variant="outline" onClick={reset}>Clear filters</Button></div>
      : <div className={`fp-board ${view === 'List' ? 'list' : ''} ${collapsed ? 'collapsed' : ''}`}>
        <div className="fp-scroll" tabIndex={0} aria-label={`${kind} pipeline`}>
          <div className="fp-row fp-head">
            <div className="fp-table"><span>Title</span><span>{isDps ? 'Next cut-off' : 'Estimated renewal date'}</span><span /><span>Buyer name</span><span>{isDps ? 'Admitted suppliers' : 'Awarded suppliers'}</span><span>Actions</span></div>
            {view === 'Timeline' && <div className="fp-chart-head"><div className="fp-years" style={grid}>{years.map(y => <span key={y.year} style={{ gridColumn: `span ${y.span}` }}>{y.year}</span>)}</div><div className="fp-months" style={grid}>{cols.map(m => <span key={m} className={m === monthIndex(demoToday) ? 'today' : ''}>{monthName(m, { month: 'short' })}</span>)}</div></div>}
          </div>
          {rows.map(r => { const bar = visibleBar(r.start, r.expiry, start, months); const st = tone(r); return <div className="fp-row" key={r.id}>
            <div className="fp-table">
              <div className="fp-cell-title"><span className={`fp-match ${r.match ? 'excellent' : ''}`}>{r.match ? 'Excellent Match' : 'Good Match'}</span><Button variant="link" className="fp-link" onClick={() => setSelected(r)} title={r.title}>{r.title}</Button></div>
              <span>{renewal(r)}</span>
              <Button variant="ghost" size="icon" aria-label={`Star ${r.title}`} aria-pressed={starred.includes(r.id)} className={`fp-star ${starred.includes(r.id) ? 'on' : ''}`} onClick={() => setStarred(s => s.includes(r.id) ? s.filter(v => v !== r.id) : [...s, r.id])}><Star size={17} /></Button>
              <span className="fp-buyer">{r.buyer}</span>
              <span className="fp-sup"><Users size={13} />{r.suppliers}</span>
              {isDps ? <span className="fp-save"><Button variant="ghost" disabled={!canJoin(r)} onClick={() => setSelected(r)}>{canJoin(r) ? <>Apply <ExternalLink size={12} /></> : 'Paused'}</Button><Button variant="ghost" size="icon" aria-label="Save to folder"><ChevronDown size={13} /></Button></span>
              : <span className="fp-save"><Button variant="ghost">Save to</Button><Button variant="ghost" size="icon" aria-label="Choose folder"><ChevronDown size={13} /></Button></span>}
            </div>
            {view === 'Timeline' && <div className="fp-track" style={grid}>
              {cols.map((m, i) => <span key={m} className="fp-gl" style={{ gridColumn: i + 1 }} />)}
              {bar && <Button className={`fp-bar h-4 ${st}`} style={bar} onClick={() => setSelected(r)} aria-label={`${r.title}: ${label(r)}`}>
                <span className="fp-tip" role="tooltip"><strong>{r.title}</strong><em>{r.buyer}</em><span>Start <b>{dateLabel(r.start)}</b></span><span>Expiry <b>{dateLabel(r.expiry)}</b></span>{isDps ? <><span>Next cut-off <b>{cutoff(r)}</b></span><span>Call-offs (12 mo) <b>{recentCallOffs(r).length}</b></span></> : <span>Est. renewal <b>{r.renewal ? dateLabel(r.renewal) : 'Not confirmed'}</b></span>}<span>Suppliers <b>{r.suppliers}</b></span><span>Status <b>{label(r)}</b></span></span>
              </Button>}
              {isDps && r.dps && <div className="fp-marks" aria-hidden="true">{r.dps.cutoffs.map(d => { const x = datePct(d, start, months); return x === null ? null : <i key={d} className="cut" style={{ left: `${x}%` }} title={`Cut-off ${dateLabel(d)}`} />; })}{r.dps.callOffs.map(d => { const x = datePct(d, start, months); return x === null ? null : <i key={d} className="call" style={{ left: `${x}%` }} />; })}</div>}
            </div>}
          </div>; })}
          {view === 'Timeline' && todayCol >= 0 && todayCol < months && <div className="fp-today-layer" aria-hidden="true"><i style={{ left: `${todayPct}%` }}><span>Today</span></i></div>}
        </div>
      </div>}

      {view === 'Timeline' && isDps && <div className="fp-legend"><span><i className="dps-open" />Open to join</span><span><i className="dps-review" />Batch review soon</span><span><i className="dps-paused" />Paused</span><span><em className="cut" />Evaluation cut-off</span><span><em className="call" />Call-off published</span><span><b>│</b>Today · {dateLabel(demoToday)}</span><small>Illustrative sample data · Bars show when the DPS accepts suppliers</small></div>}
      {view === 'Timeline' && !isDps && <div className="fp-legend"><span><i className="active" />Active</span><span><i className="approaching" />Renewal approaching</span><span><i className="expiring" />Expiring soon</span><span><i className="expired" />Expired</span><span><b>│</b>Today · {dateLabel(demoToday)}</span><small>Illustrative sample data · Hover a bar for details, click to open</small></div>}
    </main>

    <Dialog open={selected !== null} onOpenChange={o => { if (!o) setSelected(null); }}><DialogContent className="fp-detail">{selected && <>
      <span className={`fp-pill ${tone(selected)}`}>{label(selected)}</span>
      <DialogTitle>{selected.title}</DialogTitle><DialogDescription>{selected.buyer} · Tenderbase ID {selected.id}</DialogDescription>
      {selected.kind === 'DPS' && selected.dps ? <>
        <dl><dt>Region</dt><dd>{selected.region}</dd><dt>Category</dt><dd>{selected.category}</dd><dt>Next cut-off</dt><dd>{cutoff(selected)}</dd><dt>Typical review</dt><dd>{selected.dps.reviewDays}</dd><dt>Admitted suppliers</dt><dd>{selected.suppliers}</dd><dt>Accepts suppliers until</dt><dd>{dateLabel(selected.expiry)}</dd></dl>
        <h4 className="fp-sub">Lots</h4><div className="fp-chips">{selected.dps.lots.map(l => <span key={l}>{l}</span>)}</div>
        <h4 className="fp-sub">What you need to apply</h4><ul className="fp-check">{selected.dps.criteria.map(c => <li key={c}>{c}</li>)}</ul>
        <h4 className="fp-sub">Recent call-offs</h4><p className="fp-note">{recentCallOffs(selected).length ? `${recentCallOffs(selected).length} competitions published to members in the last 12 months, most recently ${dateLabel(recentCallOffs(selected).at(-1)!)}.` : 'No call-offs published in the last 12 months.'}</p>
        <Button disabled={!canJoin(selected)}>{canJoin(selected) ? <>Apply to join <ExternalLink size={14} /></> : 'Applications paused'}</Button>
        <p className="fp-note">Suppliers can join a DPS at any time while it is open. Applications are evaluated in batches at each cut-off.</p>
      </> : <>
      <dl><dt>Region</dt><dd>{selected.region}</dd><dt>Category</dt><dd>{selected.category}</dd><dt>Start</dt><dd>{dateLabel(selected.start)}</dd><dt>Expiry</dt><dd>{dateLabel(selected.expiry)}</dd><dt>Estimated renewal</dt><dd>{selected.renewal ? dateLabel(selected.renewal) : 'Not confirmed'}</dd><dt>Awarded suppliers</dt><dd>{selected.suppliers}</dd></dl>
      <p className="fp-note">Renewal dates are estimates. An arrangement may expire without being replaced.</p>
      </>}
    </>}</DialogContent></Dialog>
  </div>;
}
