import { Link } from '@tanstack/react-router';
import { ArrowRight, Bell, Building2, ChevronRight, MapPin, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { childrenOf, nations, trailOf, type LocationPlace } from './location-data';

const trial = 'https://tenderbase.co.uk/register';
const sectors = ['Construction', 'IT & software', 'Healthcare', 'Security services', 'Consultancy', 'Facilities management'];

/** Placeholder block: marks where supplied copy will go, so the skeleton is visible but honest. */
function Slot({ label }: { label: string }) {
  return <div className="loc-slot" aria-hidden="true"><span>{label}</span><i /><i /><i className="short" /></div>;
}

function Crumbs({ trail }: { trail: LocationPlace[] }) {
  return (
    <nav className="loc-crumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link><ChevronRight size={14} />
      <Link to="/locations">Locations</Link>
      {trail.map((p) => (<span key={p.slug}><ChevronRight size={14} /><Link to="/locations/$slug" params={{ slug: p.slug }}>{p.name}</Link></span>))}
    </nav>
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

export function LocationHub() {
  return (
    <div className="loc-page">
      <section className="loc-hero">
        <nav className="loc-crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><span>Locations</span></nav>
        <h1>Browse tenders by location</h1>
        <Slot label="Intro: 1–2 sentences on finding UK & Ireland public sector tenders by area" />
        <div className="loc-search"><Search size={18} /><input placeholder="Search a nation, region or city" aria-label="Search locations" /></div>
      </section>
      {nations().map((n) => (
        <section key={n.slug} className="loc-band">
          <div className="loc-band-head"><h2>{n.name}</h2><Link to="/locations/$slug" params={{ slug: n.slug }}>All {n.name} tenders <ArrowRight size={14} /></Link></div>
          <div className="loc-grid">
            {(childrenOf(n.slug).length ? childrenOf(n.slug) : [n]).map((p) => <PlaceCard key={p.slug} place={p} />)}
          </div>
        </section>
      ))}
      <section className="loc-band"><h2>Why search by location</h2><Slot label="Benefits: local buyers, regional frameworks, travel-viable contracts" /></section>
      <Cta />
    </div>
  );
}

export function LocationDetail({ place }: { place: LocationPlace }) {
  const trail = trailOf(place.slug);
  const kids = childrenOf(place.slug);
  const parent = trail.length > 1 ? trail[trail.length - 2] : undefined;
  const siblings = parent ? childrenOf(parent.slug).filter((s) => s.slug !== place.slug) : nations().filter((s) => s.slug !== place.slug);
  return (
    <div className="loc-page">
      <section className="loc-hero">
        <Crumbs trail={trail} />
        <h1>{place.name} tenders and public sector contracts</h1>
        <Slot label={`Intro: what's procured in ${place.name}, volume, who buys`} />
        <div className="loc-actions"><Button asChild><a href={trial}>Start free trial</a></Button><Button variant="outline" asChild><a href="https://tenderbase.co.uk/search-tenders">Search tenders</a></Button></div>
      </section>

      <section className="loc-band"><h2>Latest {place.name} tenders</h2><Slot label="Live tender list (data feed) with sector filter + pagination" /></section>

      {kids.length > 0 && (
        <section className="loc-band"><h2>Regions in {place.name}</h2><div className="loc-grid">{kids.map((k) => <PlaceCard key={k.slug} place={k} />)}</div></section>
      )}
      {place.areas.length > 0 && (
        <section className="loc-band"><h2>Key areas</h2><div className="loc-chips">{place.areas.map((a) => <span key={a}>{a}</span>)}</div></section>
      )}

      <section className="loc-band"><h2>Popular sectors in {place.name}</h2>
        <div className="loc-chips">{sectors.map((s) => <a key={s} href={`https://tenderbase.co.uk/search-tenders?search_keyword=${encodeURIComponent(`${s} ${place.name}`)}`}>{s}</a>)}</div>
      </section>

      <section className="loc-band loc-two">
        <div><h2><Building2 size={18} /> Top buyers in {place.name}</h2><Slot label="Councils, NHS trusts, housing associations, universities" /></div>
        <div><h2><Bell size={18} /> Procurement insight</h2><Slot label="Spend trends, frameworks, upcoming renewals (PINs)" /></div>
      </section>

      <section className="loc-band"><h2>How to win tenders in {place.name}</h2><Slot label="3–4 steps / local tips (portals, social value, frameworks)" /></section>
      <section className="loc-band"><h2>{place.name} tenders: FAQs</h2><Slot label="4–6 location-specific questions (adds FAQ schema when filled)" /></section>

      {siblings.length > 0 && (
        <section className="loc-band"><h2>Nearby locations</h2><div className="loc-grid">{siblings.map((s) => <PlaceCard key={s.slug} place={s} />)}</div></section>
      )}
      <Cta place={place.name} />
    </div>
  );
}

function Cta({ place }: { place?: string }) {
  return (
    <section className="loc-cta">
      <h2>Get {place ? `${place} ` : ''}tender alerts</h2>
      <p>14-day free trial.</p>
      <Button asChild><a href={trial}>Start free trial</a></Button>
    </section>
  );
}
