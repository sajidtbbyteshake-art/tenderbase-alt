import { useMemo, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Building2, CalendarClock, ChevronDown, ChevronRight, Filter, Lock, MapPin, Search, Share2, Sparkles, Swords, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dual } from './dual-title';
import { Header } from './header';
import { SiteFooter } from './site-footer';
import { NoticeTag } from './notice-tag';
import { counts, results, toolLinks, toolPages, valueBands, type Result, type ToolKind } from './platform-tools-content';
import toolFaqs from './platform-tools-faq.json';

const signup = 'https://tenderbase.co.uk/signup';
const demo = 'https://calendly.com/d/cvrs-3g7-trn/tenderbase-presentation';
const site = 'https://tenderbase-alt.lovable.app';
type Tone = 'teal' | 'blue' | 'tender' | 'violet' | 'green' | 'red';
const tones: Tone[] = ['teal', 'blue', 'tender', 'violet', 'green', 'red'];
const fmt = (n: number) => n.toLocaleString('en-GB');

function ToolFaq({ kind }: { kind: ToolKind }) {
  const [open, setOpen] = useState<number | null>(null);
  const headings = {
    tenders: 'Questions About Finding Public Sector Tenders',
    buyers: 'Questions About Researching Public Sector Buyers',
    suppliers: 'Questions About Tracking Public Sector Suppliers',
  };
  return <section className="tm-sec pt-faq-section" aria-labelledby="pt-faq-heading"><div className="tb-wrap pt-wide">
    <div className="tm-faq-wrap">
      <div className="tm-faq-aside"><h2 id="pt-faq-heading">{dual(headings[kind])}</h2>
        <div className="pt-faq-help"><h3>Still unsure?</h3><p>Talk to our team about coverage, plans and support.</p><Button asChild><a href={demo}><CalendarClock size={15} />Book a meeting</a></Button></div>
      </div>
      <div className="tm-faq-list">{toolFaqs[kind].map((faq, i) => <article className="tm-faq" data-open={open === i} key={faq.question}>
        <h3><Button variant="ghost" className="tm-faq-trigger" aria-expanded={open === i} aria-controls={`pt-faq-answer-${i}`} id={`pt-faq-question-${i}`} onClick={() => setOpen(open === i ? null : i)}>
          <span className="tm-faq-number">{String(i + 1).padStart(2, '0')}</span><span className="tm-faq-label">{faq.question}</span><span className="tm-faq-toggle"><ChevronDown size={15} /></span>
        </Button></h3>
        <p id={`pt-faq-answer-${i}`} role="region" aria-labelledby={`pt-faq-question-${i}`} hidden={open !== i}>{faq.answer}</p>
      </article>)}</div>
    </div>
  </div></section>;
}

export function toolHead(kind: ToolKind) {
  const p = toolPages[kind];
  const url = `${site}${p.path}`;
  return { meta: [{ title: p.metaTitle }, { name: 'description', content: p.metaDescription }, { property: 'og:title', content: p.metaTitle }, { property: 'og:description', content: p.metaDescription }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: url }, { name: 'twitter:card', content: 'summary_large_image' }], links: [{ rel: 'canonical', href: url }] };
}

export function ToolLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  if (href.startsWith('http')) return <a href={href} className={className}>{children}</a>;
  return <Link to={href} className={className}>{children}</Link>;
}

export function LinkedCopy({ text }: { text: string }) {
  const anchors = Object.keys(toolLinks).filter(a => text.includes(a)).sort((a, b) => b.length - a.length);
  if (!anchors.length) return <>{text}</>;
  const re = new RegExp(`(${anchors.map(a => a.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('|')})`, 'g');
  return <>{text.split(re).map((part, i) => toolLinks[part] ? <ToolLink key={i} href={toolLinks[part]!} className="pt-inline">{part}</ToolLink> : <span key={i}>{part}</span>)}</>;
}

export function CtaPings() {
  const pings = [['l1','Construction','North West','Tender'],['l2','Healthcare','Scotland','Framework'],['r1','Facilities management','London','PIN'],['r2','IT & digital','Wales','Awarded']];
  return <div className="tm-cta-pings" aria-hidden="true">{pings.map(([pos,sector,region,stage]) => <span key={pos} className="tm-ping" data-pos={pos}><i /><span><strong>{sector}</strong><small>{region}</small></span><NoticeTag>{stage!}</NoticeTag></span>)}</div>;
}

export function ToolCta({ title, copy, primary = 'Start Your Free Trial', primaryHref = signup }: { title: string; copy: string; primary?: string; primaryHref?: string }) {
  return <section className="tm-cta"><CtaPings /><div className="tb-wrap pt-wide"><h2>{dual(title)}</h2><p>{copy}</p>
    <div className="tm-ctas"><Button asChild><a href={primaryHref}>{primary}<ArrowRight size={16} /></a></Button><Button asChild variant="outline"><a href={demo}><CalendarClock size={16} />Book a Demo</a></Button></div>
  </div></section>;
}

function FilterGroup({ title, rows, picked, toggle, limit }: { title: string; rows: [string, number][]; picked: string[]; toggle: (v: string) => void; limit: number }) {
  const [all, setAll] = useState(false);
  const shown = all ? rows : rows.slice(0, limit);
  return <fieldset className="pt-group"><legend>{title}</legend>
    {shown.map(([name, n]) => <label key={name} className="pt-check"><input type="checkbox" checked={picked.includes(name)} onChange={() => toggle(name)} /><span>{name}</span><em>{fmt(n)}</em></label>)}
    {rows.length > limit && <button type="button" className="pt-more" onClick={() => setAll(!all)}>{all ? 'Show less' : `Show ${rows.length - limit} more`}</button>}
  </fieldset>;
}

function ResultCard({ kind, r, i }: { kind: ToolKind; r: Result; i: number }) {
  if (kind === 'tenders') return <article className="pt-card">
    <div className="pt-tags">{r.type && <NoticeTag>{r.type}</NoticeTag>}{r.stage && <NoticeTag>{r.stage}</NoticeTag>}{r.sme && <span className="pt-sme">SME suitable</span>}</div>
    <h3>{r.title}</h3><p className="pt-org"><Building2 size={14} />{r.org}</p>
    <dl className="pt-meta"><div><dt>Location</dt><dd>{r.region}</dd></div><div><dt>Sector</dt><dd>{r.sector}</dd></div><div><dt>Value</dt><dd>{i === 0 ? r.value : <span className="pt-lock"><Lock size={12} />Sign up</span>}</dd></div><div><dt>Deadline</dt><dd>{r.date}</dd></div></dl>
    <div className="pt-card-foot"><Button asChild size="sm" variant="outline"><a href={signup}>View details<ArrowRight size={14} /></a></Button></div>
  </article>;
  if (kind === 'buyers') return <article className="pt-card">
    <div className="pt-card-top"><span className="mi-ic" data-tone={tones[i % tones.length]}><Building2 size={17} /></span><div><h3>{r.org}</h3><p className="pt-org"><MapPin size={13} />{r.region}</p></div></div>
    <p className="pt-last"><span>Last published</span>{r.title} · {r.date}</p>
    <dl className="pt-meta two"><div><dt>Total tender value</dt><dd>{r.value}</dd></div><div><dt>Tenders</dt><dd>{r.count}</dd></div></dl>
    <ul className="pt-cpv">{r.cpvs?.map(([c, s]) => <li key={c}><span>{c}</span><em>{s}%</em><i style={{ width: `${s}%` }} /></li>)}</ul>
    <div className="pt-card-foot"><Button asChild size="sm" variant="outline"><Link to="/buyers/hampshire-and-isle-of-wight-constabulary">View profile<ArrowRight size={14} /></Link></Button></div>
  </article>;
  return <article className="pt-card">
    <div className="pt-card-top"><span className="mi-ic" data-tone={tones[(i + 3) % tones.length]}><Swords size={17} /></span><div><h3>{r.org}</h3><p className="pt-org"><MapPin size={13} />{r.areas?.join(' · ')}</p></div><button type="button" className="pt-share" aria-label={`Share ${r.org}`}><Share2 size={15} /></button></div>
    <p className="pt-last"><span>Last awarded</span><span className="pt-blur">{r.title}</span> · {r.date}</p>
    <dl className="pt-meta two"><div><dt>Total awarded value</dt><dd>{r.value}</dd></div><div><dt>Sector</dt><dd>{r.sector}</dd></div></dl>
    <div className="pt-card-foot"><Button asChild size="sm" variant="outline"><a href={signup}><Lock size={13} />Unlock award details</a></Button></div>
  </article>;
}

export function ToolPage({ kind }: { kind: ToolKind }) {
  const p = toolPages[kind];
  const c = counts[kind];
  const [q, setQ] = useState('');
  const [regions, setRegions] = useState<string[]>([]);
  const [sectors, setSectors] = useState<string[]>([]);
  const [values, setValues] = useState<string[]>([]);
  const [sme, setSme] = useState(false);
  const [open, setOpen] = useState(false);
  const flip = (set: React.Dispatch<React.SetStateAction<string[]>>) => (v: string) => set(s => s.includes(v) ? s.filter(x => x !== v) : [...s, v]);
  const sectorRows = useMemo(() => c.sectors.filter(([, n]) => n > 0), [c]);
  const list = results[kind].filter(r => {
    const text = `${r.title} ${r.org} ${r.sector} ${r.region}`.toLowerCase();
    return (!q || q.toLowerCase().split(/\s+/).some(w => w.length > 2 && text.includes(w)))
      && (!regions.length || regions.includes(r.region) || r.areas?.some(a => regions.includes(a)))
      && (!sectors.length || sectors.includes(r.sector))
      && (!values.length || values.includes(valueBands[r.band]!))
      && (!sme || r.sme);
  });
  const active = regions.length + sectors.length + values.length + (sme ? 1 : 0);
  const clear = () => { setRegions([]); setSectors([]); setValues([]); setSme(false); setQ(''); };
  return <><Header /><main className="tm tf pt">
    <div className="pt-breadcrumb-band">
      <nav className="tf-breadcrumb" aria-label="Breadcrumb"><a href="https://tenderbase.co.uk/">Home</a><ChevronRight size={13} /><span>{p.crumb}</span></nav>
    </div>
     <section className="pt-dir"><div className="pt-layout">
      <aside className="pt-filters" data-open={open}>
        <div className="pt-filters-head"><strong><Filter size={15} />Filters{active ? ` (${active})` : ''}</strong>{active > 0 && <button type="button" onClick={clear}>Clear all</button>}<button type="button" className="pt-close" aria-label="Close filters" onClick={() => setOpen(false)}><X size={18} /></button></div>
        <FilterGroup title="Filter by Region" rows={c.regions} picked={regions} toggle={flip(setRegions)} limit={8} />
        <FilterGroup title="Sectors" rows={sectorRows} picked={sectors} toggle={flip(setSectors)} limit={8} />
        <FilterGroup title="Contract Value" rows={c.values} picked={values} toggle={flip(setValues)} limit={6} />
        <label className="pt-check pt-sme-toggle"><input type="checkbox" checked={sme} onChange={() => setSme(!sme)} /><span>Suitable for SME</span></label>
        <Button className="pt-apply" onClick={() => setOpen(false)}>Apply Filters</Button>
      </aside>
      <div className="pt-results">
         <header className="pt-directory-heading"><h1>{dual(p.h1)}</h1><p className="tm-lead">{p.lead}</p></header>
        <form className="pt-search" onSubmit={e => e.preventDefault()} role="search">
          <label htmlFor="pt-q">{kind === 'tenders' && <Sparkles size={14} />}{p.searchLabel}</label>
          <div><Search size={18} /><input id="pt-q" value={q} onChange={e => setQ(e.target.value)} placeholder={p.placeholder} /><Button type="submit">Search</Button></div>
        </form>
         <div className="pt-bar"><span>Showing {list.length} example {p.unit}</span><Button type="button" variant="outline" size="sm" className="pt-open" onClick={() => setOpen(true)}><Filter size={14} />Filters{active ? ` (${active})` : ''}</Button></div>
        {list.length ? <div className="pt-list">{list.map((r, i) => <ResultCard key={r.org + r.title} kind={kind} r={r} i={i} />)}</div>
          : <div className="pt-empty"><p>No example {p.unit} match these filters.</p><Button variant="outline" onClick={clear}>Clear filters</Button></div>}
        <div className="pt-gate"><span className="mi-ic" data-tone="teal"><Lock size={17} /></span><div><strong>Sign up for more {p.unit}</strong><p>Unlock the details of all {p.unit} in your regions.</p></div><Button asChild><a href={signup}>Sign up now<ArrowRight size={15} /></a></Button></div>
        <p className="pt-note">Results shown here are illustrative examples.</p>
      </div>
    </div></section>
    <ToolCta title={p.cta.title} copy={p.cta.copy} />
    <ToolFaq kind={kind} />
  </main><SiteFooter /></>;
}
