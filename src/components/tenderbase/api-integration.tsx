import { useState } from 'react';
import { ArrowRight, Building2, CalendarClock, Check, ChevronRight, Clock, Fingerprint, KeyRound, MapPin, MessageSquare, Search, Send, ShieldCheck, FileText, Plug, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dual } from './dual-title';
import { Header } from './header';
import { SiteFooter } from './site-footer';
import { LinkedCopy, ToolCta, ToolLink } from './platform-tools';

/* Copy from the supplied API Integration document. */
export const apiMeta = {
  title: 'Tender API Integration: Search & Notice APIs | Tenderbase',
  description: 'Integrate Tenderbase tender data with your systems. Use the Search API and Notice API to filter by stage, type, region, value, dates and CPV code.',
};
const ticks = ['Search notices by stage and type', 'Filter by region, value and CPV', 'Retrieve any notice by tender ID', 'Buyer, lots, awards and attachments'];
const steps: [LucideIcon, string, string, string][] = [
  [KeyRound, 'Register for REST API Access', "Start on the REST API registration page. You'll need an api_token and a licence_key for the next step.", 'REST API registration'],
  [ShieldCheck, 'Request an Access Token', 'Every Web API call needs authentication, so request a token first. Send a POST to the token endpoint with basic authorization carrying your api_token and licence_key.', 'POST token endpoint'],
  [Search, 'Search Notices With the Search API', 'Send a POST to api/tender/search with the criteria you want. Every criterion is optional, so you can start broad and narrow down.', 'POST api/tender/search'],
  [FileText, 'Retrieve a Full Notice With the Notice API', 'Send a POST to api/tender/notice with a tender ID. The response is that single notice, with its buyer, lots, awards and attachments.', 'POST api/tender/notice'],
];
const criteria: { title: string; rows: [string, string][] }[] = [
  { title: 'Filter by Stage, Type and Location', rows: [
    ['tenderStages', 'Limits results by stage. Accepts ALL, PIN, Pipeline, Pre-Tender, Open, Closed and Awarded.'],
    ['tenderTypes', 'Limits results by type. Accepts Tender, Framework and DPS.'],
    ['keyword', 'Matches notices on a keyword.'],
    ['regions', 'Limits results to the regions you choose.'],
    ['town', 'Limits results to a town.'],
    ['postcode', 'Limits results to a postcode.'],
  ] },
  { title: 'Filter by Value, Dates, SME Suitability and CPV Code', rows: [
    ['valueLow, valueHigh', 'Set the lower and upper contract value.'],
    ['publishedDate', 'Filters by when the notice was published.'],
    ['deadlineDate', "Filters by the notice's deadline."],
    ['awardedDate', 'Filters by when the contract was awarded.'],
    ['suitableForSme', 'Limits results to tenders suited to SMEs.'],
    ['cpvCodes', 'Limits results to the CPV codes you list.'],
  ] },
];
const fields: [string, string][] = [
  ['buyerDetails', 'The buyer behind the notice.'], ['tenderAwards', 'Award details for the tender.'], ['tenderCpvs', 'The CPV codes on the notice.'],
  ['tenderLots', 'The lots the tender is split into.'], ['tenderLocations', 'Where the work will be delivered.'], ['tenderAttachments', 'The documents attached to the notice.'],
];
const conventions: [LucideIcon, string, string][] = [
  [Clock, 'Dates and Times in UK Local Time', "Times are UK local time, and a Z or +01:00 offset shows whether it's GMT or BST. The time component applies to the deadline date on notices published from 1 August 2020."],
  [Fingerprint, 'Two Identifiers for Every Notice', "Each notice has one identifier from its creator and one from Tenderbase. The creator's must be unique within their organisation, while Tenderbase returns a GUID once the notice is created."],
  [MapPin, 'Delivery Locations by Region or Postcode', "A notice's delivery location is one or more regions, postcode information or the Any Region option. Where a postcode is given, Tenderbase uses it to find geo-coordinates and work out the region."],
  [Send, 'Notice Types Providers Can Publish', 'Providers can publish future opportunities, live opportunities, awards and early engagements. The valid notice types come from the NoticeType enumeration.'],
];
const connections: [LucideIcon, string, string, string, string][] = [
  [MessageSquare, 'Platform Integrations for Teams, CRM and Chat', 'Tenderbase connects with Microsoft Teams, HubSpot, Salesforce, WhatsApp and Monday. Most plans include a self set-up guide, and Tenderbase sets them up for you on UK + Ireland.', 'See integrations', '/services/tender-management'],
  [Search, 'Search Tenders in Tenderbase First', "Search tenders in Tenderbase and filter by region, sector, value and SME suitability. It's a quick way to see what notices look like before you build.", 'Search tenders', '/search-tenders'],
];
/* Illustrative request shapes using only the documented criteria and fields; values are examples. */
const samples = {
  search: `POST api/tender/search
Authorization: Bearer <access_token>

{
  "tenderStages": ["Open"],
  "tenderTypes": ["Tender", "Framework"],
  "keyword": "roofing",
  "regions": ["North West"],
  "valueLow": 50000,
  "valueHigh": 1000000,
  "suitableForSme": true,
  "cpvCodes": ["45261000"]
}`,
  notice: `POST api/tender/notice
Authorization: Bearer <access_token>

{ "tenderId": "<tender-id>" }

→ {
  "buyerDetails": { … },
  "tenderLots": [ … ],
  "tenderAwards": [ … ],
  "tenderCpvs": [ … ],
  "tenderLocations": [ … ],
  "tenderAttachments": [ … ]
}`,
};
const tones = ['teal', 'blue', 'tender', 'violet', 'green', 'red'];
const register = 'https://tenderbase.co.uk/api-integration';

export function ApiIntegrationPage() {
  const [tab, setTab] = useState<'search' | 'notice'>('search');
  return <><Header /><main className="tm tf pt api">
    <section className="tm-hero"><div className="tb-wrap">
      <nav className="tf-breadcrumb" aria-label="Breadcrumb"><a href="https://tenderbase.co.uk/">Home</a><ChevronRight size={13} /><span>API Integration</span></nav>
      <div className="tm-hero-grid"><div>
        <h1>{dual('Tender API Integration to Search and Retrieve Public Sector Notices')}</h1>
        <h2 className="api-sub">Tenderbase API Integration With the Search API and Notice API</h2>
        <p className="tm-lead">Copying tender notices into your own systems by hand is slow, and the copies fall out of date. The Tenderbase Search API and Notice API are REST endpoints that return the published notices held in Tenderbase. Search by stage and type, filter by region, value and CPV code, then retrieve any notice by tender ID. Each notice includes its buyer, lots, awards and attachments.</p>
        <ul className="tm-ticks">{ticks.map(t => <li key={t}><Check size={16} />{t}</li>)}</ul>
        <div className="tm-ctas"><Button asChild><a href={register}>Register for the REST API<ArrowRight size={16} /></a></Button><Button asChild variant="outline"><a href="https://calendly.com/d/cvrs-3g7-trn/tenderbase-presentation"><CalendarClock size={16} />Book a Demo</a></Button></div>
      </div>
      <div className="api-code" aria-label="Example request">
        <div className="api-code-tabs" role="tablist">{(['search', 'notice'] as const).map(k => <button key={k} role="tab" aria-selected={tab === k} type="button" onClick={() => setTab(k)}>{k === 'search' ? 'Search API' : 'Notice API'}</button>)}</div>
        <pre><code>{samples[tab]}</code></pre>
        <p className="api-code-note">Example request shape. Values are illustrative.</p>
      </div></div>
    </div></section>

    <section className="tm-sec tm-soft" id="how-it-works"><div className="tb-wrap">
      <div className="tm-head"><h2>{dual('How Tenderbase API Integration Works, Step by Step')}</h2><p>Four steps take you from registration to your first notice. Each call is a POST request.</p></div>
      <ol className="api-steps">{steps.map(([I, t, c, e], i) => <li key={t}><div className="api-step-top"><span className="mi-ic lg" data-tone={tones[i]}><I size={20} /></span><span className="api-num">0{i + 1}</span></div><h3>{t}</h3><p>{c}</p><code>{e}</code></li>)}</ol>
      <p className="api-note">API access isn't part of the plan prices on our pricing page. <a href="https://calendly.com/d/cvrs-3g7-trn/tenderbase-presentation">Book a demo</a> to talk through access for your use.</p>
    </div></section>

    <section className="tm-sec" id="criteria"><div className="tb-wrap">
      <div className="tm-head"><h2>{dual('Search API Criteria for Filtering Tender Notices')}</h2><p>Combine any of these criteria in one request. Here's what each one does.</p></div>
      <div className="api-tables">{criteria.map(g => <div key={g.title} className="api-table"><h3>{g.title}</h3><table><thead><tr><th>Criterion</th><th>What it does</th></tr></thead><tbody>{g.rows.map(([k, v]) => <tr key={k}><td><code>{k}</code></td><td>{v}</td></tr>)}</tbody></table></div>)}</div>
    </div></section>

    <section className="tm-sec tm-soft" id="response"><div className="tb-wrap">
      <div className="tm-head"><h2>{dual('Notice API Response Fields for a Single Tender')}</h2><p>One tender ID returns one notice. These are the fields that come with it.</p></div>
      <div className="api-fields">{fields.map(([k, v], i) => <div key={k} className="tm-card"><span className="mi-ic" data-tone={tones[i]}><Building2 size={16} /></span><div><code>{k}</code><p>{v}</p></div></div>)}</div>
    </div></section>

    <section className="tm-sec" id="conventions"><div className="tb-wrap">
      <div className="tm-head"><h2>{dual('Data Conventions to Build Around')}</h2><p>Four points from the specification shape how you store and read notices.</p></div>
      <div className="tf-grid">{conventions.map(([I, t, c], i) => <article key={t} className="tm-card tf-card mi-card"><span className="mi-ic lg" data-tone={tones[i]}><I size={20} strokeWidth={1.8} /></span><div><h3>{t}</h3><p>{c}</p></div></article>)}</div>
    </div></section>

    <section className="tm-sec tm-soft" id="connections"><div className="tb-wrap">
      <div className="tm-head"><h2>{dual('Connect Tenderbase to the Tools Your Team Already Uses')}</h2><p>Not every workflow needs code. These two cover the rest.</p></div>
      <div className="tf-grid pt-two">{connections.map(([I, t, c, l, h], i) => <article key={t} className="tm-card tf-card mi-card"><span className="mi-ic lg" data-tone={tones[i + 2]}><I size={20} strokeWidth={1.8} /></span><div><h3>{t}</h3><p><LinkedCopy text={c} /></p><Button asChild variant="outline" className="tf-card-link"><ToolLink href={h}><Plug size={15} />{l}</ToolLink></Button></div></article>)}</div>
    </div></section>

    <ToolCta title="Start Your API Integration, or Talk It Through With Us First" copy="Register for REST API access when you're ready to build. Not sure it fits your system? Book a demo, and we'll talk it through." primary="Register for the REST API" primaryHref={register} />
  </main><SiteFooter /></>;
}
