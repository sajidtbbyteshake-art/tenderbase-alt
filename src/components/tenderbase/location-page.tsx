import { dual } from "./dual-title";
import { Link } from '@tanstack/react-router';
import { ArrowRight, Bell, Building2, CalendarClock, Check, ChevronRight, MapPin, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { NoticeTag } from './notice-tag';
import { draftContent, portalsFor } from './location-content';
import { childrenOf, locations, nations, trailOf, type LocationPlace } from './location-data';
import { locationMaps } from './location-maps';
import { filterBySector, locationSectors, sectorExamplesFor, type LocationSector } from './location-tenders';

const trial = 'https://tenderbase.co.uk/register';
const search = 'https://tenderbase.co.uk/search-tenders';
const contact = 'https://tenderbase.co.uk/contact';
const sectors = ['Construction', 'IT & software', 'Healthcare', 'Security services', 'Consultancy', 'Facilities management'];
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
  const kids = childrenOf(place.slug);
  const parent = trail.length > 1 ? trail[trail.length - 2] : undefined;
  const c = draftContent(place);
  const siblings = parent ? childrenOf(parent.slug).filter((s) => s.slug !== place.slug) : nations().filter((s) => s.slug !== place.slug);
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

      <SectorTenders place={place} />

      {kids.length > 0 && (
        <section className="sb-section loc-band"><div className="tb-wrap">
          <div className="construction-heading"><p className="tb-eyebrow"><span />Browse deeper</p><div className="tb-section-head"><h2>Regions in {place.name}</h2></div></div>
          <div className="loc-grid">{kids.map((k) => <PlaceCard key={k.slug} place={k} />)}</div>
        </div></section>
      )}
      {place.areas.length > 0 && (
        <section className="sb-section loc-band"><div className="tb-wrap">
          <div className="construction-heading"><p className="tb-eyebrow"><span />Coverage</p><div className="tb-section-head"><h2>Key areas in {place.name}</h2></div></div>
          <div className="loc-chips">{place.areas.map((a) => <span key={a}>{a}</span>)}</div>
        </div></section>
      )}

      <section className="sb-section loc-band"><div className="tb-wrap">
        <div className="construction-heading"><p className="tb-eyebrow"><span />Sectors</p><div className="tb-section-head"><h2>Popular sectors in {place.name}</h2></div></div>
        <div className="loc-chips">{sectors.map((s) => <a key={s} href={`${search}?search_keyword=${encodeURIComponent(`${s} ${place.name}`)}`}>{s}</a>)}</div>
      </div></section>

      <section className="sb-section loc-band"><div className="tb-wrap">
        <div className="construction-heading"><p className="tb-eyebrow"><span />Buyers &amp; insight</p><div className="tb-section-head"><h2>Who buys in {place.name}, and how</h2></div></div>
        <div className="construction-checks">
          <article className="construction-check-card"><span className="construction-check-head"><span className="construction-early-icon"><Building2 size={18} /></span><small>Top buyers</small></span><h3>Top buyers in {place.name}</h3><ul>{c.buyers.map((b) => <li key={b}><span><Check size={13} /></span>{b}</li>)}</ul></article>
          <article className="construction-check-card"><span className="construction-check-head"><span className="construction-early-icon"><Bell size={18} /></span><small>Insight</small></span><h3>Procurement insight</h3><ul>{c.insights.map((i) => <li key={i.label}><span><Check size={13} /></span><div><strong>{i.label}.</strong> {i.text}</div></li>)}</ul></article>
        </div>
      </div></section>

      <section className="sb-section loc-band"><div className="tb-wrap">
        <div className="construction-heading"><p className="tb-eyebrow"><span />Win locally</p><div className="tb-section-head"><h2>How to win tenders in {place.name}</h2></div></div>
        <ol className="loc-steps">{c.steps.map((st, i) => <li key={st.title}><span>{i + 1}</span><div><strong>{st.title}</strong><p>{st.text}</p></div></li>)}</ol>
      </div></section>

      <section className="sb-section"><div className="tb-wrap construction-faq-grid">
        <aside className="construction-faq-aside"><h2>{place.name} tenders: FAQs</h2>
          <div className="construction-faq-card"><h3>Still unsure?</h3><p>Talk to us about the sectors and areas you cover, and we will help you set up the right searches and alerts.</p><Button variant="outline" asChild><a href={contact}><CalendarClock size={15} />Book a meeting</a></Button></div>
        </aside>
        <div className="solution-faq construction-faq-list">{c.faqs.map((f, i) => <details key={f.q} name="loc-faq"><summary><span className="construction-faq-num">0{i + 1}</span>{f.q}<span aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div>
      </div></section>

      {siblings.length > 0 && (
        <section className="sb-section loc-band"><div className="tb-wrap">
          <div className="construction-heading"><p className="tb-eyebrow"><span />Keep browsing</p><div className="tb-section-head"><h2>Nearby locations</h2></div></div>
          <div className="loc-grid">{siblings.map((s) => <PlaceCard key={s.slug} place={s} />)}</div>
        </div></section>
      )}

      <FinalBand place={place.name} />
    </div>
  );
}

function SectorTenders({ place }: { place: LocationPlace }) {
  const [sector, setSector] = useState<'All' | LocationSector>('All');
  const all = sectorExamplesFor(place);
  const rows = filterBySector(all, sector);
  const kw = sector === 'All' ? place.name : `${sector} ${place.name}`;
  return (
    <section className="sb-section loc-band"><div className="tb-wrap">
      <div className="construction-heading"><p className="tb-eyebrow"><span />Latest notices</p><div className="tb-section-head"><h2>Latest {place.name} tenders by sector</h2><p>Example notices to show what you can find. Start a free trial to see live {place.name} tenders.</p></div></div>
      <div className="loc-tabs" role="tablist" aria-label="Filter by sector">
        {(['All', ...locationSectors] as const).map((s) => (
          <button key={s} role="tab" aria-selected={sector === s} className={sector === s ? 'is-on' : ''} onClick={() => setSector(s)}>
            {s === 'All' ? 'All sectors' : s}<span>{filterBySector(all, s).length}</span>
          </button>
        ))}
      </div>
      <ul className="loc-tenders loc-sector-list">{rows.map((t) => (
        <li key={t.id}>
          <div className="loc-tags"><NoticeTag>{t.type}</NoticeTag><span className="loc-pill">{t.sector}</span><span className="loc-pill loc-portal">{t.portal}</span></div>
          <strong>{t.title}</strong>
          <small>{t.buyer} · {t.location} · {t.value} · Closes {t.deadline}</small>
        </li>
      ))}</ul>
      <Button variant="outline" asChild><a href={`${search}?search_keyword=${encodeURIComponent(kw)}`}>Search all {sector === 'All' ? '' : `${sector} `}{place.name} tenders <ArrowRight size={14} /></a></Button>
    </div></section>
  );
}
