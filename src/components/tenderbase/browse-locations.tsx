import './construction-sme.css';
import './browse-services.css';
import { getRouteApi, Link } from '@tanstack/react-router';
import { ArrowRight, BriefcaseBusiness, ChevronRight, MapPin } from 'lucide-react';
import { serviceSorts, type ServiceSort } from './browse-services-data';
import { locationEntries, sortLocations } from './browse-locations-data';

const route = getRouteApi('/locations/');
const top = Math.max(...locationEntries.map((place) => place.count));

export function BrowseLocations() {
  const { sort: requestedSort } = route.useSearch();
  const navigate = route.useNavigate();
  const sort: ServiceSort = requestedSort === 'za' || requestedSort === 'count' ? requestedSort : 'az';
  const shown = sortLocations(locationEntries, sort);
  return (
    <div className="tb-middle bs-page">
      <div className="sx-top"><nav aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={13} /><span aria-current="page">Browse by Location</span></nav><p><a href="https://tenderbase.co.uk/register">Start 14 days free trial</a> and explore beyond tenders &amp; contracts</p><span /></div>
      <div className="bs-wrap">
        <header className="sx-hero">
          <p className="bs-badge"><i aria-hidden="true" />UK &amp; Ireland Tenders</p>
          <h1>Browse Tenders by <span>Location</span></h1>
          <p>Explore public sector opportunities by nation and region. Pick a location to see its tenders.</p>
        </header>
        <div className="bs-tools">
          <label className="bs-sort">Sort by<select value={sort} onChange={(e) => { void navigate({ search: { sort: e.target.value }, replace: true }); }}>{serviceSorts.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}</select></label>
        </div>
        <p className="bs-result" aria-live="polite">Showing {shown.length} locations · example figures</p>
        <div className="bs-grid">
          {shown.map((place) => (
            <Link key={place.slug} to="/locations/$slug" params={{ slug: place.slug }} className="bs-card">
              <div className="bs-card-head"><span className="bs-icon"><MapPin size={20} aria-hidden="true" /></span><span className="bs-count"><strong>{place.count.toLocaleString('en-GB')}</strong> open tenders</span></div>
              <h2>{place.name}</h2>
              <ul className="bs-tags">{(place.areas.length ? place.areas.slice(0, 3) : ['England', 'Scotland', 'Wales', 'Northern Ireland']).map((area) => <li key={area}>{area}</li>)}</ul>
              <span className="bs-bar" aria-hidden="true"><i style={{ width: `${Math.round(place.count / top * 100)}%` }} /></span>
              <span className="bs-foot">View tenders<span className="bs-arrow"><ArrowRight size={16} aria-hidden="true" /></span></span>
            </Link>
          ))}
        </div>
        <div className="bs-switch"><Link to="/search-by-service"><BriefcaseBusiness size={15} aria-hidden="true" />Browse tenders by service<ArrowRight size={15} aria-hidden="true" /></Link></div>
      </div>
    </div>
  );
}