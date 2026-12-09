import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { constructionAsOf, constructionTrades, countBy, filterRegions, filterTenders, noticeTypes, pageSize, tenderExamples } from './construction-list-data';
import { FilterGroup, PublishedFilter, SmeSwitch, TenderCard, TenderGrid, ValueFilter } from './tender-grid';
import { toggleIn, valueBands, type ValueBandId } from './tender-grid-data';

export type ListSeed = { query?: string | undefined; trade?: string | undefined; region?: string | undefined };
const tradeCounts = countBy('trade');
const regionCounts = countBy('location');
const typeCounts = countBy('type');
const amounts = tenderExamples.map(row => row.amount);
const options = (ids: string[], counts: Map<string, number>, tag = false) => ids.map(id => ({ id, label: id, count: counts.get(id) ?? 0, tag }));

const trial = 'https://tenderbase.co.uk/signup';
export function ConstructionTenderList({ closing = false, seed = {} }: { closing?: boolean; seed?: ListSeed }) {
  const [query, setQuery] = useState(seed.query ?? '');
  const [trades, setTrades] = useState<string[]>(seed.trade ? [seed.trade] : []);
  const [regions, setRegions] = useState<string[]>(seed.region ? [seed.region] : []);
  const [types, setTypes] = useState<string[]>([]);
  const [bands, setBands] = useState<ValueBandId[]>([]);
  const [sme, setSme] = useState(false);
  const [dates, setDates] = useState({ from: '', to: '' });
  const [sort, setSort] = useState(closing ? 'closing' : 'default');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const rows = filterTenders({ query, regions, trades, types, bands, sme, sort, from: dates.from, to: dates.to });
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * pageSize;
  const go = (fn: () => void) => { fn(); setPage(1); };
  const chips = [
    ...regions.map(x => ({ label: x, clear: () => setRegions(regions.filter(r => r !== x)) })),
    ...trades.map(x => ({ label: x, clear: () => setTrades(trades.filter(r => r !== x)) })),
    ...types.map(x => ({ label: x, clear: () => setTypes(types.filter(r => r !== x)) })),
    ...bands.map(x => ({ label: valueBands.find(b => b.id === x)?.label ?? x, clear: () => setBands(bands.filter(r => r !== x)) })),
    ...(sme ? [{ label: 'Suitable for SME', clear: () => setSme(false) }] : []),
    ...(dates.from || dates.to ? [{ label: `Published ${dates.from || '…'} – ${dates.to || '…'}`, clear: () => setDates({ from: '', to: '' }) }] : []),
  ];
  const filtered = !!query || chips.length > 0;
  function reset() { setQuery(''); setRegions([]); setTrades([]); setTypes([]); setBands([]); setSme(false); setDates({ from: '', to: '' }); setPage(1); }
  const scope = regions.length === 1 ? regions[0] : regions.length ? `${regions.length} regions` : 'UK & Ireland';
  return <div className="ct-browser">
    <div className="ct-search-bar"><label className="ct-search"><Search size={18} /><input aria-label="Search construction tenders" value={query} placeholder="Search by trade, buyer or location…" onChange={e => go(() => setQuery(e.target.value))} />{query && <Button variant="ghost" size="icon" aria-label="Clear search" onClick={() => go(() => setQuery(''))}><X size={15} /></Button>}</label><Button className="ct-filter-toggle" variant="outline" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={16} />Filters</Button><Button asChild><a href={trial}><span>Set tender alerts</span><ArrowRight size={15} /></a></Button></div>
    <div className="ct-layout"><aside className={`tg-rail ${showFilters ? 'is-open' : ''}`} aria-label="Tender filters">
      <div className="tg-rail-head"><h3><SlidersHorizontal size={15} />Filter by</h3>{filtered && <button type="button" onClick={reset}>Reset</button>}</div>
      <FilterGroup title="Regions" options={options(filterRegions, regionCounts)} selected={regions} onToggle={id => go(() => setRegions(toggleIn(regions, id)))} />
      <FilterGroup title="Work type" options={options(constructionTrades, tradeCounts)} selected={trades} onToggle={id => go(() => setTrades(toggleIn(trades, id)))} />
      <FilterGroup title="Notice type" options={options(noticeTypes, typeCounts, true)} selected={types} onToggle={id => go(() => setTypes(toggleIn(types, id)))} />
      <ValueFilter amounts={amounts} selected={bands} onToggle={id => go(() => setBands(toggleIn(bands, id)))} />
      <SmeSwitch checked={sme} onChange={next => go(() => setSme(next))} />
      <PublishedFilter from={dates.from} to={dates.to} onChange={next => go(() => setDates(next))} />
    </aside><div className="ct-results"><div className="ct-results-head"><div aria-live="polite"><strong>{rows.length} example {rows.length === 1 ? 'notice' : 'notices'}</strong><span>{scope}</span></div><label className="ct-sort">Sort by<select aria-label="Sort tenders" value={sort} onChange={e => go(() => setSort(e.target.value))}><option value="default">Featured</option><option value="closing">Closing date</option></select></label></div>
      {chips.length > 0 && <div className="ct-active-filters">{chips.map(chip => <button type="button" key={chip.label} className="tg-chip" onClick={() => go(chip.clear)} aria-label={`Remove filter ${chip.label}`}>{chip.label}<X size={11} /></button>)}<Button variant="ghost" onClick={reset}><X size={12} />Clear filters</Button></div>}
      <TenderGrid>{rows.slice(start, start + pageSize).map(row => <TenderCard key={row.id} asOf={constructionAsOf} row={{ id: row.id, title: row.title, buyer: row.buyer, location: row.location, value: row.value, type: row.type, published: row.published, closes: row.date, sme: row.sme, meta: row.trade }} />)}</TenderGrid>
      {!rows.length && <div className="ct-empty"><Search size={30} /><h3>No matching tenders</h3><p>Try a different trade, buyer or location.</p><Button variant="outline" onClick={reset}>Clear filters</Button></div>}
      <div className="ct-pagination"><span aria-live="polite">{rows.length ? `${start + 1}–${Math.min(start + pageSize, rows.length)} of ${rows.length}` : '0 results'}</span><nav aria-label="Tender list pages"><Button variant="outline" size="icon" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}><ChevronLeft size={16} /></Button>{Array.from({ length: pages }, (_, i) => <Button key={i} variant={currentPage === i + 1 ? 'default' : 'outline'} size="icon" aria-label={`Page ${i + 1}`} aria-current={currentPage === i + 1 ? 'page' : undefined} onClick={() => setPage(i + 1)}>{i + 1}</Button>)}<Button variant="outline" size="icon" aria-label="Next page" disabled={currentPage === pages} onClick={() => setPage(currentPage + 1)}><ChevronRight size={16} /></Button></nav></div>
    </div></div>
  </div>;
}
