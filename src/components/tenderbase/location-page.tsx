import { dual } from "./dual-title";
import { Link } from '@tanstack/react-router';
import { ArrowRight, Bell, Check, ChevronLeft, ChevronRight, MapPin, Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { FilterGroup, PublishedFilter, SmeSwitch, TenderCard, TenderGrid, ValueFilter } from './tender-grid';
import { toggleIn, valueBands, type ValueBandId } from './tender-grid-data';
import { draftContent, portalsFor } from './location-content';
import { childrenOf, locations, nations, trailOf, type LocationPlace } from './location-data';
import { locationMaps } from './location-maps';
import { filterLocationTenders, locationAsOf, locationNoticeTypes, locationPageSize, locationSectors, locationStats, sectorExamplesFor, type LocationSector } from './location-tenders';

const trial = 'https://tenderbase.co.uk/register';
const search = 'https://tenderbase.co.uk/search-tenders';
const sectors = ['Construction', 'IT & software', 'Healthcare', 'Education', 'Transportation', 'Cleaning', 'Facilities management', 'Security services', 'Consultancy'];
const levelLabels: Record<LocationPlace['level'], string> = { country: 'Countrywide', nation: 'Nation', region: 'Region' };

function Crumbs({ trail }: { trail: LocationPlace[] }) {
  return (
    <nav className="loc-crumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link><ChevronRight size={14} />
      <Link to="/locations">Locations</Link>
      {trail.map((p) => (<span key={p.slug}><ChevronRight size={14} /><Link to="/locations/$slug" params={{ slug: p.slug }}>{p.name}</Link></span>))}
    </nav>
  );
}

function MapVisual({ place, eager }: { place: LocationPlace; eager?: boolean }) {
  const src = locationMaps[place.slug] ?? locationMaps['united-kingdom'];
  return (
    <div className="sb-hero-visual loc-map-visual">
      <div className="loc-map-card">
        <img src={src} alt={`Map of ${place.name}`} width={1024} height={768} loading={eager ? 'eager' : 'lazy'} />
      </div>
      <span className="construction-float construction-float-top"><MapPin size={16} /><span><strong>{place.name}</strong><small>{levelLabels[place.level]}</small></span></span>
      <span className="construction-float construction-float-bottom"><Bell size={14} />Alerts for {place.name}</span>
    </div>
  );
}

function PlaceCard({ place }: { place: LocationPlace }) {
  const count = childrenOf(place.slug).length;
  return (
    <Link to="/locations/$slug" params={{ slug: place.slug }} className="loc-card">
      <MapPin size={18} />
      <div><strong>{place.name} tenders</strong><small>{count ? `${count} regions` : place.areas.slice(0, 3).join(' · ')}</small></div>
      <ArrowRight size={16} />
    </Link>
  );
}

function FinalBand({ place }: { place?: string }) {
  return (
    <section className="sb-section construction-final"><div className="tb-wrap construction-final-band">
      <div><h2>Get {place ? `${place} ` : ''}tender alerts</h2><p>Save a search once and hear about matching notices as soon as they are published. 14-day free trial.</p></div>
      <Button asChild><a href={trial}>Start a free 14-day trial<ArrowRight size={16} /></a></Button>
    </div></section>
  );
}

const uk = locations.find((l) => l.slug === 'united-kingdom')!;

export function LocationHub() {
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();
  const matches = locations.filter((l) => l.name.toLowerCase().includes(needle) || l.areas.some((a) => a.toLowerCase().includes(needle)));
  return (
    <div className="tb-middle sb-page solution-page loc-page">
      <section className="sb-hero construction-hero"><div className="tb-wrap sb-hero-grid"><div>
        <p className="tb-eyebrow construction-eyebrow"><MapPin size={14} />Tenders by location</p>
        <h1>Find public sector tenders <span>where you work</span></h1>
        <p>Public sector buyers procure locally as well as nationally. Browse tenders by nation and region to find contracts you can realistically deliver, then set alerts for the areas you cover.</p>
        <div className="sb-ctas"><Button asChild><a href={trial}>Start a free 14-day trial<ArrowRight size={16} /></a></Button><Button variant="outline" asChild><a href={search}><Search size={15} />Search tenders</a></Button></div>
        <ul className="sb-ticks">{['UK & Ireland coverage', 'Alerts for your patch', 'Local buyer research'].map((x) => <li key={x}><Check size={14} />{x}</li>)}</ul>
      </div><MapVisual place={uk} eager /></div></section>

      <section className="sb-section"><div className="tb-wrap">
        <div className="construction-heading"><p className="tb-eyebrow"><span />Search</p><div className="tb-section-head"><h2>Search a nation, region or city</h2><p>Type a place to jump straight to its tender page.</p></div></div>
        <div className="loc-search"><Search size={18} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a nation, region or city" aria-label="Search locations" /></div>
        {needle && <div className="loc-grid loc-search-results">{matches.length ? matches.map((p) => <PlaceCard key={p.slug} place={p} />) : <p className="loc-muted">No matching location yet.</p>}</div>}
      </div></section>

      {nations().map((n) => (
        <section key={n.slug} className="sb-section loc-band"><div className="tb-wrap">
          <div className="loc-band-head"><h2>{n.name}</h2><Link to="/locations/$slug" params={{ slug: n.slug }}>All {n.name} tenders <ArrowRight size={14} /></Link></div>
          <div className="loc-grid">
            {(childrenOf(n.slug).length ? childrenOf(n.slug) : [n]).map((p) => <PlaceCard key={p.slug} place={p} />)}
          </div>
        </div></section>
      ))}

      <section className="sb-section"><div className="tb-wrap">
        <div className="construction-heading"><p className="tb-eyebrow"><span />Why location matters</p><div className="tb-section-head"><h2>Why search by location</h2></div></div>
        <div className="loc-points">
          <div><strong>Local buyers</strong><p>Councils, NHS trusts and housing providers often favour suppliers who can deliver nearby.</p></div>
          <div><strong>Regional frameworks</strong><p>Many contracts are let through regional frameworks with their own timelines and lots.</p></div>
          <div><strong>Workable contracts</strong><p>Focus on work within reach of your team, so every bid is one you can deliver.</p></div>
        </div>
      </div></section>

      <FinalBand />
    </div>
  );
}

export function LocationDetail({ place }: { place: LocationPlace }) {
  const trail = trailOf(place.slug);
  const c = draftContent(place);
  const [sector, setSector] = useState<'All' | LocationSector>('All');
  return (
    <div className="tb-middle sb-page solution-page loc-page">
      <section className="sb-hero construction-hero"><div className="tb-wrap sb-hero-grid"><div>
        <Crumbs trail={trail} />
        <p className="tb-eyebrow construction-eyebrow"><MapPin size={14} />{levelLabels[place.level]} tenders</p>
        <h1><span>{place.name}</span> tenders and contracts</h1>
        <p>{c.intro}</p>
        <div className="sb-ctas"><Button asChild><a href={trial}>Start a free 14-day trial<ArrowRight size={16} /></a></Button><Button variant="outline" asChild><a href={search}><Search size={15} />Search {place.name} tenders</a></Button></div>
        <ul className="sb-ticks">{[portalsFor(place), 'Local buyer research', 'Email alerts'].map((x) => <li key={x}><Check size={14} />{x}</li>)}</ul>
      </div><MapVisual place={place} eager /></div></section>

      <SectorTenders place={place} sector={sector} onSector={setSector} />

      <LocationLinks place={place} />

      <FinalBand place={place.name} />
    </div>
  );
}

function SectorTenders({ place, sector, onSector }: { place: LocationPlace; sector: 'All' | LocationSector; onSector: (s: 'All' | LocationSector) => void }) {
  const all = sectorExamplesFor(place);
  // The heading and headline totals name a sector only while exactly one is ticked.
  const [sectors, setSectorList] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [types, setTypes] = useState<string[]>([]);
  const [buyers, setBuyers] = useState<string[]>([]);
  const [bands, setBands] = useState<ValueBandId[]>([]);
  const [sme, setSme] = useState(false);
  const [dates, setDates] = useState({ from: '', to: '' });
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const stats = locationStats(place.slug, sector);
  const setSectors = (next: string[]) => { setSectorList(next); onSector(next.length === 1 ? next[0] as LocationSector : 'All'); };
  const count = (key: 'sector' | 'type' | 'buyer', ids: readonly string[], tag = false) => ids.map((id) => ({ id, label: id, count: all.filter((t) => t[key] === id).length, tag }));
  const rows = filterLocationTenders(all, { query, sectors, types, buyers, bands, sme, sort, from: dates.from, to: dates.to });
  const pages = Math.max(1, Math.ceil(rows.length / locationPageSize));
  const cur = Math.min(page, pages);
  const start = (cur - 1) * locationPageSize;
  const go = (fn: () => void) => { fn(); setPage(1); };
  const chips = [
    ...sectors.map((x) => ({ label: x, clear: () => setSectors(sectors.filter((r) => r !== x)) })),
    ...types.map((x) => ({ label: x, clear: () => setTypes(types.filter((r) => r !== x)) })),
    ...buyers.map((x) => ({ label: x, clear: () => setBuyers(buyers.filter((r) => r !== x)) })),
    ...bands.map((x) => ({ label: valueBands.find((b) => b.id === x)?.label ?? x, clear: () => setBands(bands.filter((r) => r !== x)) })),
    ...(sme ? [{ label: 'Suitable for SME', clear: () => setSme(false) }] : []),
    ...(dates.from || dates.to ? [{ label: `Published ${dates.from || '…'} – ${dates.to || '…'}`, clear: () => setDates({ from: '', to: '' }) }] : []),
  ];
  const filtered = !!query || chips.length > 0;
  function reset() { setQuery(''); setSectors([]); setTypes([]); setBuyers([]); setBands([]); setSme(false); setDates({ from: '', to: '' }); setPage(1); }
  return (
    <section className="sb-section loc-band"><div className="tb-wrap">
      <div className="construction-heading"><p className="tb-eyebrow"><span />Latest notices</p><div className="loc-list-head"><h2>Latest {sector === 'All' ? '' : `${sector} `}{place.name} tenders</h2><p className="loc-stats"><strong>{stats.total.toLocaleString('en-GB')}</strong> matching {sector === 'All' ? '' : `${sector} `}notices from public sector buyers in {place.name}, <strong>{stats.recent}</strong> published in the last 30 days.</p><p aria-live="polite">Showing {rows.length} example {types.length === 1 ? `${types[0]} ` : ''}{rows.length === 1 ? 'notice' : 'notices'}{buyers.length === 1 ? ` from ${buyers[0]}` : ''}{query ? ` matching “${query}”` : ''}. Start a free trial to see live {sector === 'All' ? '' : `${sector} `}{place.name} tenders.</p></div></div>
      <div className="ct-browser">
        <div className="ct-search-bar"><label className="ct-search"><Search size={18} /><input aria-label={`Search ${place.name} tenders`} value={query} placeholder="Search by sector, buyer or keyword…" onChange={(e) => go(() => setQuery(e.target.value))} />{query && <Button variant="ghost" size="icon" aria-label="Clear search" onClick={() => go(() => setQuery(''))}><X size={15} /></Button>}</label><Button className="ct-filter-toggle" variant="outline" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={16} />Filters</Button><Button asChild><a href={trial}><span>Set tender alerts</span><ArrowRight size={15} /></a></Button></div>
        <div className="ct-layout"><aside className={`tg-rail ${showFilters ? 'is-open' : ''}`} aria-label="Tender filters">
          <div className="tg-rail-head"><h3><SlidersHorizontal size={15} />Filter by</h3>{filtered && <button type="button" onClick={reset}>Reset</button>}</div>
          <FilterGroup title="Sectors" options={count('sector', locationSectors)} selected={sectors} onToggle={(id) => go(() => setSectors(toggleIn(sectors, id)))} />
          <FilterGroup title="Notice type" options={count('type', locationNoticeTypes, true)} selected={types} onToggle={(id) => go(() => setTypes(toggleIn(types, id)))} />
          <FilterGroup title="Buyers" options={count('buyer', [...new Set(all.map((t) => t.buyer))])} selected={buyers} onToggle={(id) => go(() => setBuyers(toggleIn(buyers, id)))} />
          <ValueFilter amounts={all.map((t) => t.amount)} selected={bands} onToggle={(id) => go(() => setBands(toggleIn(bands, id)))} />
          <SmeSwitch checked={sme} onChange={(next) => go(() => setSme(next))} />
          <PublishedFilter from={dates.from} to={dates.to} onChange={(next) => go(() => setDates(next))} />
        </aside><div className="ct-results"><div className="ct-results-head"><div aria-live="polite"><strong>{rows.length} example {rows.length === 1 ? 'notice' : 'notices'}</strong><span>{place.name}</span></div><label className="ct-sort">Sort by<select aria-label="Sort tenders" value={sort} onChange={(e) => go(() => setSort(e.target.value))}><option value="default">Featured</option><option value="closing">Closing date</option><option value="value">Value (high to low)</option></select></label></div>
          {chips.length > 0 && <div className="ct-active-filters">{chips.map((chip) => <button type="button" key={chip.label} className="tg-chip" onClick={() => go(chip.clear)} aria-label={`Remove filter ${chip.label}`}>{chip.label}<X size={11} /></button>)}<Button variant="ghost" onClick={reset}><X size={12} />Clear filters</Button></div>}
          <TenderGrid>{rows.slice(start, start + locationPageSize).map((row) => <TenderCard key={row.id} asOf={locationAsOf} row={{ id: row.id, title: row.title, buyer: row.buyer, location: row.location, value: row.value, type: row.type, published: row.published, closes: row.date, sme: row.sme, meta: row.sector }} />)}</TenderGrid>
          {!rows.length && <div className="ct-empty"><Search size={30} /><h3>No matching tenders</h3><p>Try a different sector, buyer or keyword.</p><Button variant="outline" onClick={reset}>Clear filters</Button></div>}
          <div className="ct-pagination"><span aria-live="polite">{rows.length ? `${start + 1}–${Math.min(start + locationPageSize, rows.length)} of ${rows.length}` : '0 results'}</span><nav aria-label="Tender list pages"><Button variant="outline" size="icon" aria-label="Previous page" disabled={cur === 1} onClick={() => setPage(cur - 1)}><ChevronLeft size={16} /></Button>{Array.from({ length: pages }, (_, i) => <Button key={i} variant={cur === i + 1 ? 'default' : 'outline'} size="icon" aria-label={`Page ${i + 1}`} aria-current={cur === i + 1 ? 'page' : undefined} onClick={() => setPage(i + 1)}>{i + 1}</Button>)}<Button variant="outline" size="icon" aria-label="Next page" disabled={cur === pages} onClick={() => setPage(cur + 1)}><ChevronRight size={16} /></Button></nav></div>
        </div></div>
      </div>
    </div></section>
  );
}

function LocationLinks({ place }: { place: LocationPlace }) {
  const others = locations.filter((l) => l.slug !== place.slug);
  return (
    <section className="sb-section loc-links" aria-label={`More tenders around ${place.name}`}><div className="tb-wrap">
      <div className="loc-links-row">
        <div className="loc-links-head"><h2>Other locations</h2><p>Browse tenders and contracts in other UK nations and regions.</p></div>
        <ul>{others.map((l) => <li key={l.slug}><Link to="/locations/$slug" params={{ slug: l.slug }}><MapPin size={14} />{l.level === 'country' ? 'All UK locations' : `Tenders in ${l.name}`}</Link></li>)}</ul>
      </div>
      <div className="loc-links-row">
        <div className="loc-links-head"><h2>Related sectors</h2><p>Other sectors with public sector spend in {place.name}.</p></div>
        <ul>{sectors.map((sec) => <li key={sec}><a href={`${search}?search_keyword=${encodeURIComponent(`${sec} ${place.name}`)}`}><Search size={14} />{sec} tenders in {place.name}</a></li>)}</ul>
      </div>
    </div></section>
  );
}
