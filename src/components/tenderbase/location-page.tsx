import { dual } from "./dual-title";
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Bell, Building2, CalendarDays, Check, ChevronLeft, ChevronRight, Layers, MapPin, Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { NoticeTag } from './notice-tag';
import { draftContent, portalsFor } from './location-content';
import { childrenOf, locations, nations, trailOf, type LocationPlace } from './location-data';
import { locationMaps } from './location-maps';
import { filterBySector, filterLocationTenders, locationNoticeTypes, locationPageSize, locationSectors, locationStats, sectorExamplesFor, type LocationSector } from './location-tenders';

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
  const stats = locationStats(place.slug, sector);
  return (
    <div className="tb-middle sb-page solution-page loc-page">
      <section className="sb-hero construction-hero"><div className="tb-wrap sb-hero-grid"><div>
        <Crumbs trail={trail} />
        <p className="tb-eyebrow construction-eyebrow"><MapPin size={14} />{levelLabels[place.level]} tenders</p>
        <h1><span>{place.name}</span> tenders and contracts</h1>
        <p className="loc-stats" aria-live="polite"><strong>{stats.total.toLocaleString('en-GB')}</strong> matching {sector === 'All' ? '' : `${sector} `}notices from public sector buyers in {place.name}, <strong>{stats.recent}</strong> published in the last 30 days.</p>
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
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [buyer, setBuyer] = useState('All');
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const buyers = [...new Set(all.map((t) => t.buyer))];
  const rows = filterLocationTenders(all, { query, sector, type, buyer, sort });
  const pages = Math.max(1, Math.ceil(rows.length / locationPageSize));
  const cur = Math.min(page, pages);
  const start = (cur - 1) * locationPageSize;
  const filtered = !!query || sector !== 'All' || type !== 'All' || buyer !== 'All';
  const go = (fn: () => void) => { fn(); setPage(1); };
  function reset() { setQuery(''); onSector('All'); setType('All'); setBuyer('All'); setPage(1); }
  return (
    <section className="sb-section loc-band"><div className="tb-wrap">
      <div className="construction-heading"><p className="tb-eyebrow"><span />Latest notices</p><div className="loc-list-head"><h2>Latest {sector === 'All' ? '' : `${sector} `}{place.name} tenders</h2><p aria-live="polite">Showing {rows.length} example {type === 'All' ? '' : `${type} `}{rows.length === 1 ? 'notice' : 'notices'}{buyer === 'All' ? '' : ` from ${buyer}`}{query ? ` matching “${query}”` : ''}. Start a free trial to see live {sector === 'All' ? '' : `${sector} `}{place.name} tenders.</p></div></div>
      <div className="ct-browser">
        <div className="ct-search-bar"><label className="ct-search"><Search size={18} /><input aria-label={`Search ${place.name} tenders`} value={query} placeholder="Search by sector, buyer or keyword…" onChange={(e) => go(() => setQuery(e.target.value))} />{query && <Button variant="ghost" size="icon" aria-label="Clear search" onClick={() => go(() => setQuery(''))}><X size={15} /></Button>}</label><Button className="ct-filter-toggle" variant="outline" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={16} />Filters</Button><Button asChild><a href={trial}><span>Set tender alerts</span><ArrowRight size={15} /></a></Button></div>
        <div className="ct-trades" role="group" aria-label="Filter by sector"><Button variant={sector === 'All' ? 'default' : 'outline'} size="sm" aria-pressed={sector === 'All'} onClick={() => go(() => onSector('All'))}>All sectors</Button>{locationSectors.map((s) => <Button key={s} variant={sector === s ? 'default' : 'outline'} size="sm" aria-pressed={sector === s} onClick={() => go(() => onSector(sector === s ? 'All' : s))}>{s}<span className="ct-count">{filterBySector(all, s).length}</span></Button>)}</div>
        <div className="ct-layout"><aside className={`ct-filters ${showFilters ? 'is-open' : ''}`} aria-label="Tender filters"><div className="ct-filter-head"><h3><SlidersHorizontal size={15} />Refine your search</h3>{filtered && <Button variant="ghost" onClick={reset}>Reset</Button>}</div>
          <div className="ct-types"><span>Notice type</span><div role="group" aria-label="Notice type">{['All', ...locationNoticeTypes].map((nt) => <button type="button" key={nt} className="ct-type-pill" data-tone={nt === 'Tender' ? 'tender' : nt === 'Framework' ? 'blue' : nt === 'DPS' ? 'green' : 'neutral'} aria-pressed={type === nt} onClick={() => go(() => setType(nt))}>{nt !== 'All' && <i aria-hidden="true" />}{nt === 'All' ? 'All types' : nt}<small>{nt === 'All' ? all.length : all.filter((t) => t.type === nt).length}</small></button>)}</div></div>
          <div className="ct-types"><span>Buyer</span><div role="group" aria-label="Buyer">{['All', ...buyers].map((b) => <button type="button" key={b} className="ct-type-pill" data-tone="neutral" aria-pressed={buyer === b} onClick={() => go(() => setBuyer(b))}>{b === 'All' ? 'All buyers' : b}<small>{b === 'All' ? all.length : all.filter((t) => t.buyer === b).length}</small></button>)}</div></div>
        </aside><div className="ct-results"><div className="ct-results-head"><div aria-live="polite"><strong>{rows.length} {rows.length === 1 ? 'notice' : 'notices'}</strong><span>{place.name}</span></div><label className="ct-sort">Sort by<select aria-label="Sort tenders" value={sort} onChange={(e) => go(() => setSort(e.target.value))}><option value="default">Featured</option><option value="closing">Closing date</option><option value="value">Value (high to low)</option></select></label></div>
          {filtered && <div className="ct-active-filters">{[query && `“${query}”`, sector !== 'All' && sector, type !== 'All' && type, buyer !== 'All' && buyer].filter(Boolean).map((x) => <span key={String(x)}>{x}</span>)}<Button variant="ghost" onClick={reset}><X size={12} />Clear filters</Button></div>}
          <div className="ct-notices">{rows.slice(start, start + locationPageSize).map((row) => <article key={row.id} className="ct-notice"><div className="ct-notice-top"><NoticeTag>{row.type}</NoticeTag><small>Example notice</small></div><h3><a href={trial}>{row.title}</a></h3><div className="ct-buyer"><Building2 size={14} />{row.buyer}<span className="ct-trade"><Layers size={12} />{row.sector}</span></div><div className="ct-notice-bottom"><div className="ct-metadata"><span><MapPin size={13} />{row.location}</span><span><CalendarDays size={13} />{row.deadline}</span><strong>{row.value}</strong></div><Button variant="ghost" asChild><a href={trial}>View details<ArrowUpRight size={14} /></a></Button></div></article>)}</div>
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
