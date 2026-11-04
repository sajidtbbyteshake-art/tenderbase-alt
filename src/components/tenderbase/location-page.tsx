import { Link } from '@tanstack/react-router';
import { ArrowRight, Bell, Building2, ChevronRight, MapPin, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { NoticeTag } from './notice-tag';
import { draftContent, examplesFor } from './location-content';
import { childrenOf, locations, nations, trailOf, type LocationPlace } from './location-data';

const trial = 'https://tenderbase.co.uk/register';
const sectors = ['Construction', 'IT & software', 'Healthcare', 'Security services', 'Consultancy', 'Facilities management'];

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
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();
  const matches = locations.filter((l) => l.name.toLowerCase().includes(needle) || l.areas.some((a) => a.toLowerCase().includes(needle)));
  return (
    <div className="loc-page">
      <section className="loc-hero">
        <nav className="loc-crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><span>Locations</span></nav>
        <h1>Browse tenders by location</h1>
        <p className="loc-intro">Public sector buyers procure locally as well as nationally. Browse tenders by nation and region to find contracts you can realistically deliver, then set alerts for the areas you cover.</p>
        <div className="loc-search"><Search size={18} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a nation, region or city" aria-label="Search locations" /></div>
        {needle && <div className="loc-grid">{matches.length ? matches.map((p) => <PlaceCard key={p.slug} place={p} />) : <p className="loc-muted">No matching location yet.</p>}</div>}
      </section>
      {nations().map((n) => (
        <section key={n.slug} className="loc-band">
          <div className="loc-band-head"><h2>{n.name}</h2><Link to="/locations/$slug" params={{ slug: n.slug }}>All {n.name} tenders <ArrowRight size={14} /></Link></div>
          <div className="loc-grid">
            {(childrenOf(n.slug).length ? childrenOf(n.slug) : [n]).map((p) => <PlaceCard key={p.slug} place={p} />)}
          </div>
        </section>
      ))}
      <section className="loc-band"><h2>Why search by location</h2>
        <div className="loc-points">
          <div><strong>Local buyers</strong><p>Councils, NHS trusts and housing providers often favour suppliers who can deliver nearby.</p></div>
          <div><strong>Regional frameworks</strong><p>Many contracts are let through regional frameworks with their own timelines and lots.</p></div>
          <div><strong>Workable contracts</strong><p>Focus on work within reach of your team, so every bid is one you can deliver.</p></div>
        </div></section>
      <Cta />
    </div>
  );
}

export function LocationDetail({ place }: { place: LocationPlace }) {
  const trail = trailOf(place.slug);
  const kids = childrenOf(place.slug);
  const parent = trail.length > 1 ? trail[trail.length - 2] : undefined;
  const c = draftContent(place);
  const examples = examplesFor(place);
  const siblings = parent ? childrenOf(parent.slug).filter((s) => s.slug !== place.slug) : nations().filter((s) => s.slug !== place.slug);
  return (
    <div className="loc-page">
      <section className="loc-hero">
        <Crumbs trail={trail} />
        <h1>{place.name} tenders and public sector contracts</h1>
        <p className="loc-intro">{c.intro}</p>
        <div className="loc-actions"><Button asChild><a href={trial}>Start free trial</a></Button><Button variant="outline" asChild><a href="https://tenderbase.co.uk/search-tenders">Search tenders</a></Button></div>
      </section>

      <section className="loc-band"><h2>Latest {place.name} tenders</h2>
        <p className="loc-muted">Example notices for illustration. Start a free trial to see live {place.name} tenders.</p>
        {examples.length ? <ul className="loc-tenders">{examples.map((t) => (
          <li key={t.id}><div className="loc-tags"><NoticeTag>{t.type}</NoticeTag><NoticeTag>Open</NoticeTag></div><strong>{t.title}</strong><small>{t.buyer} · {t.location} · {t.value} · Closes {t.deadline}</small></li>
        ))}</ul> : <p className="loc-muted">Sample notices for this area are coming soon.</p>}
        <Button variant="outline" asChild><a href="https://tenderbase.co.uk/search-tenders">Search all {place.name} tenders <ArrowRight size={14} /></a></Button></section>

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
        <div><h2><Building2 size={18} /> Top buyers in {place.name}</h2><ul className="loc-list">{c.buyers.map((b) => <li key={b}>{b}</li>)}</ul></div>
        <div><h2><Bell size={18} /> Procurement insight</h2><ul className="loc-list">{c.insights.map((i) => <li key={i.label}><strong>{i.label}.</strong> {i.text}</li>)}</ul></div>
      </section>

      <section className="loc-band"><h2>How to win tenders in {place.name}</h2><ol className="loc-steps">{c.steps.map((st, i) => <li key={st.title}><span>{i + 1}</span><div><strong>{st.title}</strong><p>{st.text}</p></div></li>)}</ol></section>
      <section className="loc-band"><h2>{place.name} tenders: FAQs</h2><div className="loc-faq">{c.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></section>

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
