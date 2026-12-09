import { useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { constructionAsOf, constructionTrades, countBy, filterRegions, filterTenders, pageSize, tenderExamples } from './construction-list-data';
import { FilterGroup, PublishedFilter, SmeSwitch, TenderCard, TenderGrid, ValueFilter } from './tender-grid';
import { toggleIn, valueBands, type ValueBandId } from './tender-grid-data';

export type ListSeed = { trade?: string | undefined; region?: string | undefined };
export const constructionKeywords = ['construction tenders', 'building contracts', 'groundworks', 'civil engineering', 'roofing', 'refurbishment', 'demolition', 'fit out', 'cladding', 'highways', 'drainage', 'fire safety', 'asbestos removal', 'mechanical and electrical', 'social housing', 'school buildings', 'construction framework', 'maintenance works'];
const tradeCounts = countBy('trade');
const regionCounts = countBy('location');
const amounts = tenderExamples.map(row => row.amount);
const options = (ids: string[], counts: Map<string, number>) => ids.map(id => ({ id, label: id, count: counts.get(id) ?? 0 }));

/** Filter rail plus results column; `header` sits above the search and `children` below the list, inside the same column. */
export function ConstructionTenderList({ seed = {}, header, children }: { seed?: ListSeed; header?: ReactNode; children?: ReactNode }) {
  const [query, setQuery] = useState('');
  const [trades, setTrades] = useState<string[]>(seed.trade ? [seed.trade] : []);
  const [regions, setRegions] = useState<string[]>(seed.region ? [seed.region] : []);
  const [bands, setBands] = useState<ValueBandId[]>([]);
  const [sme, setSme] = useState(false);
  const [dates, setDates] = useState({ from: '', to: '' });
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const rows = filterTenders({ query, regions, trades, bands, sme, from: dates.from, to: dates.to });
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * pageSize;
  const go = (fn: () => void) => { fn(); setPage(1); };
  const chips = [
    ...regions.map(x => ({ label: x, clear: () => setRegions(regions.filter(r => r !== x)) })),
    ...trades.map(x => ({ label: x, clear: () => setTrades(trades.filter(r => r !== x)) })),
    ...bands.map(x => ({ label: valueBands.find(b => b.id === x)?.label ?? x, clear: () => setBands(bands.filter(r => r !== x)) })),
    ...(sme ? [{ label: 'Suitable for SME', clear: () => setSme(false) }] : []),
    ...(dates.from || dates.to ? [{ label: `Published ${dates.from || '…'} – ${dates.to || '…'}`, clear: () => setDates({ from: '', to: '' }) }] : []),
  ];
  function reset() { setQuery(''); setRegions([]); setTrades([]); setBands([]); setSme(false); setDates({ from: '', to: '' }); setPage(1); }
  return <div className="sx-body">
    <aside className={`tg-rail sx-rail ${showFilters ? 'is-open' : ''}`} aria-label="Tender filters">
      <div className="tg-rail-head"><h2>Filter by</h2><button type="button" className="sx-reset" aria-label="Reset filters" title="Reset filters" onClick={reset}><RotateCcw size={15} /></button></div>
      <FilterGroup title="Region" options={options(filterRegions, regionCounts)} selected={regions} onToggle={id => go(() => setRegions(toggleIn(regions, id)))} />
      <FilterGroup title="Work type" options={options(constructionTrades, tradeCounts)} selected={trades} onToggle={id => go(() => setTrades(toggleIn(trades, id)))} />
      <ValueFilter amounts={amounts} selected={bands} onToggle={id => go(() => setBands(toggleIn(bands, id)))} />
      <SmeSwitch checked={sme} onChange={next => go(() => setSme(next))} />
      <PublishedFilter from={dates.from} to={dates.to} onChange={next => go(() => setDates(next))} />
      <fieldset className="tg-group sx-keywords"><legend>Keywords</legend><div>{constructionKeywords.map(k => <button type="button" key={k} aria-pressed={query === k} onClick={() => go(() => setQuery(query === k ? '' : k))}>{k}</button>)}</div></fieldset>
    </aside>
    <div className="sx-main">
      {header}
      <form className="sx-search" role="search" onSubmit={e => e.preventDefault()}><Search size={19} /><input aria-label="Search construction tenders" value={query} placeholder="Search by trade, buyer or location…" onChange={e => go(() => setQuery(e.target.value))} />{query && <button type="button" className="sx-clear" aria-label="Clear search" onClick={() => go(() => setQuery(''))}><X size={15} /></button>}<Button type="submit">Search</Button></form>
      <div className="sx-list-head"><span aria-live="polite"><strong>{rows.length}</strong> example {rows.length === 1 ? 'notice' : 'notices'}</span><Button className="sx-filter-toggle" variant="outline" size="sm" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={15} />Filters</Button></div>
      {chips.length > 0 && <div className="ct-active-filters">{chips.map(chip => <button type="button" key={chip.label} className="tg-chip" onClick={() => go(chip.clear)} aria-label={`Remove filter ${chip.label}`}>{chip.label}<X size={11} /></button>)}</div>}
      <TenderGrid>{rows.slice(start, start + pageSize).map(row => <TenderCard key={row.id} asOf={constructionAsOf} row={{ id: row.id, title: row.title, buyer: row.buyer, location: row.location, value: row.value, type: row.type, published: row.published, closes: row.date, sme: row.sme, meta: row.trade }} />)}</TenderGrid>
      {!rows.length && <div className="ct-empty"><Search size={30} /><h3>No matching tenders</h3><p>Try a different trade, buyer or location.</p><Button variant="outline" onClick={reset}>Clear filters</Button></div>}
      <div className="ct-pagination"><span aria-live="polite">{rows.length ? `${start + 1}–${Math.min(start + pageSize, rows.length)} of ${rows.length}` : '0 results'}</span><nav aria-label="Tender list pages"><Button variant="outline" size="icon" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}><ChevronLeft size={16} /></Button>{Array.from({ length: pages }, (_, i) => <Button key={i} variant={currentPage === i + 1 ? 'default' : 'outline'} size="icon" aria-label={`Page ${i + 1}`} aria-current={currentPage === i + 1 ? 'page' : undefined} onClick={() => setPage(i + 1)}>{i + 1}</Button>)}<Button variant="outline" size="icon" aria-label="Next page" disabled={currentPage === pages} onClick={() => setPage(currentPage + 1)}><ChevronRight size={16} /></Button></nav></div>
      {children}
    </div>
  </div>;
}
