import './construction-sme.css';
import './browse-services.css';
import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, BriefcaseBusiness, Bus, Calculator, ChevronRight, Cpu, Globe, HardHat, HeartPulse, Leaf, MapPin, Monitor, Package, Search, type LucideIcon } from 'lucide-react';
import { matchServices, serviceSorts, services, sortServices, type ServiceEntry, type ServiceIcon, type ServiceSort } from './browse-services-data';

const trial = 'https://tenderbase.co.uk/register';
const icons: Record<ServiceIcon, LucideIcon> = { construction: HardHat, it: Monitor, transport: Bus, health: HeartPulse, consultancy: BriefcaseBusiness, web: Globe, accounting: Calculator, materials: Package, electronics: Cpu, food: Leaf };
const top = Math.max(...services.map((s) => s.count));

function CardBody({ s }: { s: ServiceEntry }) {
  const Icon = icons[s.icon];
  return (
    <>
      <div className="bs-card-head"><span className="bs-icon"><Icon size={20} aria-hidden="true" /></span><span className="bs-count"><strong>{s.count.toLocaleString('en-GB')}</strong> open tenders</span></div>
      <h2>{s.title}</h2>
      <ul className="bs-tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      <span className="bs-bar" aria-hidden="true"><i style={{ width: `${Math.round((s.count / top) * 100)}%` }} /></span>
      <span className="bs-foot">View tenders<span className="bs-arrow"><ArrowRight size={16} aria-hidden="true" /></span></span>
    </>
  );
}

export function BrowseServices() {
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<ServiceSort>('az');
  const shown = sortServices(matchServices(services, q), sort);
  return (
    <div className="tb-middle bs-page">
      <div className="sx-top"><nav aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={13} /><span aria-current="page">Browse by Service</span></nav><p><a href={trial}>Start 14 days free trial</a> and explore beyond tenders &amp; contracts</p><span /></div>
      <div className="bs-wrap">
        <header className="sx-hero">
          <p className="bs-badge"><i aria-hidden="true" />UK &amp; Ireland Tenders</p>
          <h1>Browse Tenders by <span>Service</span></h1>
          <p>Explore public sector opportunities by service category. Pick a category to see its tenders, or search for the kind of work you deliver.</p>
        </header>
        <div className="bs-tools">
          <label className="bs-search"><Search size={17} aria-hidden="true" /><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a service, e.g. roofing or cloud" aria-label="Search services" /></label>
          <label className="bs-sort">Sort by<select value={sort} onChange={(e) => setSort(e.target.value as ServiceSort)}>{serviceSorts.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}</select></label>
        </div>
        <p className="bs-result" aria-live="polite">Showing {shown.length} of {services.length} service categories · example figures</p>
        {shown.length ? (
          <div className="bs-grid">
            {shown.map((s) => s.local
              ? <Link key={s.slug} to={s.local} className="bs-card"><CardBody s={s} /></Link>
              : <a key={s.slug} href={`https://tenderbase.co.uk/search-tenders/${s.slug}-tenders`} className="bs-card"><CardBody s={s} /></a>)}
          </div>
        ) : <p className="bs-empty">No service matches “{q}”. <button type="button" onClick={() => setQ('')}>Clear search</button></p>}
        <div className="bs-switch"><Link to="/locations"><MapPin size={15} aria-hidden="true" />Browse tenders by location<ArrowRight size={15} aria-hidden="true" /></Link></div>
      </div>
    </div>
  );
}
