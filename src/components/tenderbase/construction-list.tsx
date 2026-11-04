import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2, HardHat, CalendarDays, ChevronLeft, ChevronRight, MapPin, Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NoticeTag } from './notice-tag';
import { constructionTrades, countBy, filterTenders, pageSize, ukRegions } from './construction-list-data';

export type ListSeed = { query?: string; trade?: string; region?: string };
const tradeCounts = countBy('trade');
const regionCounts = countBy('location');
const maxRegion = Math.max(...regionCounts.values());

const trial = 'https://tenderbase.co.uk/signup';
export function ConstructionTenderList({ closing = false, seed = {} }: { closing?: boolean; seed?: ListSeed }) {
  const [query, setQuery] = useState(seed.query ?? '');
  const [trade, setTrade] = useState(seed.trade ?? 'All');
  const [nation, setNation] = useState('All');
  const [region, setRegion] = useState(seed.region ?? 'All');
  const [type, setType] = useState('All');
  const [sort, setSort] = useState(closing ? 'closing' : 'default');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const rows = filterTenders({ query, nation, region, type, trade, sort });
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * pageSize;
  const filtered = query || nation !== 'All' || region !== 'All' || type !== 'All' || trade !== 'All';
  const regions = ukRegions.filter(r => nation === 'All' || nation === 'UK' || (nation === 'England' ? !['Scotland', 'Wales', 'Northern Ireland'].includes(r) : r === nation));
  function reset() { setQuery(''); setNation('All'); setRegion('All'); setType('All'); setTrade('All'); setPage(1); }
  function pickRegion(r: string) { setNation('All'); setRegion(region === r ? 'All' : r); setPage(1); }
  return <div className="ct-browser">
    <div className="ct-search-bar"><label className="ct-search"><Search size={18} /><input aria-label="Search construction examples" value={query} placeholder="Search by trade, buyer or location…" onChange={e => { setQuery(e.target.value); setPage(1); }} />{query && <Button variant="ghost" size="icon" aria-label="Clear search" onClick={() => { setQuery(''); setPage(1); }}><X size={15} /></Button>}</label><Button className="ct-filter-toggle" variant="outline" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={16} />Filters</Button><Button asChild><a href={trial}><span>Set tender alerts</span><ArrowRight size={15} /></a></Button></div>
    <div className="ct-trades" role="group" aria-label="Filter by work type"><Button variant={trade === 'All' ? 'default' : 'outline'} size="sm" aria-pressed={trade === 'All'} onClick={() => { setTrade('All'); setPage(1); }}>All work types</Button>{constructionTrades.map(t => <Button key={t} variant={trade === t ? 'default' : 'outline'} size="sm" aria-pressed={trade === t} onClick={() => { setTrade(trade === t ? 'All' : t); setPage(1); }}>{t}<span className="ct-count">{tradeCounts.get(t) ?? 0}</span></Button>)}</div>
    <div className="ct-layout"><aside className={`ct-filters ${showFilters ? 'is-open' : ''}`} aria-label="Tender filters"><div className="ct-filter-head"><h3><SlidersHorizontal size={15} />Refine your search</h3>{filtered && <Button variant="ghost" onClick={reset}>Reset</Button>}</div>
      <label>Country<select aria-label="Country" value={nation} onChange={e => { setNation(e.target.value); setRegion('All'); setPage(1); }}><option value="All">UK & Ireland</option><option value="UK">All United Kingdom</option>{['England', 'Scotland', 'Wales', 'Northern Ireland', 'Ireland'].map(x => <option key={x}>{x}</option>)}</select></label>
      <label>Region<select aria-label="Region" value={region} onChange={e => { setRegion(e.target.value); setPage(1); }}><option value="All">All regions</option>{regions.map(x => <option key={x}>{x}</option>)}{nation === 'Ireland' && <option>Ireland</option>}</select></label>
      <label>Work type<select aria-label="Work type" value={trade} onChange={e => { setTrade(e.target.value); setPage(1); }}><option value="All">All work types</option>{constructionTrades.map(x => <option key={x}>{x}</option>)}</select></label>
      <label>Notice type<select aria-label="Notice type" value={type} onChange={e => { setType(e.target.value); setPage(1); }}><option value="All">All notice types</option><option>Tender</option><option>Framework</option></select></label>
      <div className="ct-regions"><span>Examples by region</span><div>{ukRegions.map(r => { const n = regionCounts.get(r) ?? 0; return <button type="button" key={r} className="ct-region-tile" aria-pressed={region === r} style={{ ['--heat' as string]: String(n / maxRegion) }} onClick={() => pickRegion(r)} title={`${r}: ${n} example${n === 1 ? '' : 's'}`}><small>{r}</small><strong>{n}</strong></button>; })}</div></div><div className="ct-filter-note"><MapPin size={18} /><p>Search across all UK regions. Irish coverage is included on the UK + Ireland plan.</p></div><a className="ct-guide-link" href="#construction-early">Explore pipeline notices<ArrowUpRight size={14} /></a>
    </aside><div className="ct-results"><div className="ct-results-head"><div aria-live="polite"><strong>{rows.length} example {rows.length === 1 ? 'notice' : 'notices'}</strong><span>{region !== 'All' ? region : nation === 'All' ? 'UK & Ireland' : nation} · Not a live feed</span></div><label className="ct-sort">Sort by<select aria-label="Sort tenders" value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}><option value="default">Featured</option><option value="closing">Closing date</option></select></label></div>
      {filtered && <div className="ct-active-filters">{[trade !== 'All' && trade, nation !== 'All' && nation, region !== 'All' && region, type !== 'All' && type].filter(Boolean).map(x => <span key={String(x)}>{x}</span>)}<Button variant="ghost" onClick={reset}><X size={12} />Clear filters</Button></div>}
      <div className="ct-notices">{rows.slice(start, start + pageSize).map(row => <article key={row.id} className="ct-notice"><div className="ct-notice-top"><NoticeTag>{row.type}</NoticeTag><NoticeTag>{row.status}</NoticeTag><small>{row.id}</small></div><h3><a href={trial}>{row.title}</a></h3><div className="ct-buyer"><Building2 size={14} />{row.buyer}<span className="ct-trade"><HardHat size={12} />{row.trade}</span></div><div className="ct-notice-bottom"><div className="ct-metadata"><span><MapPin size={13} />{row.location}</span><span><CalendarDays size={13} />{row.deadline}</span><strong>{row.value}</strong></div><Button variant="ghost" asChild><a href={trial}>View details<ArrowUpRight size={14} /></a></Button></div><details className="ct-description"><summary>Scope summary</summary><p>{row.description}</p></details></article>)}</div>
      {!rows.length && <div className="ct-empty"><Search size={30} /><h3>No matching examples</h3><p>Try a different trade, buyer or location.</p><Button variant="outline" onClick={reset}>Clear filters</Button></div>}
      <div className="ct-pagination"><span aria-live="polite">{rows.length ? `${start + 1}–${Math.min(start + pageSize, rows.length)} of ${rows.length}` : '0 results'}</span><nav aria-label="Tender list pages"><Button variant="outline" size="icon" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}><ChevronLeft size={16} /></Button>{Array.from({ length: pages }, (_, i) => <Button key={i} variant={currentPage === i + 1 ? 'default' : 'outline'} size="icon" aria-label={`Page ${i + 1}`} aria-current={currentPage === i + 1 ? 'page' : undefined} onClick={() => setPage(i + 1)}>{i + 1}</Button>)}<Button variant="outline" size="icon" aria-label="Next page" disabled={currentPage === pages} onClick={() => setPage(currentPage + 1)}><ChevronRight size={16} /></Button></nav></div>
    </div></div>
  </div>;
}