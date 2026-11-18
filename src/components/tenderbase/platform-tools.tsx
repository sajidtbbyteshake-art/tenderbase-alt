import { useMemo, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Building2, CalendarClock, CalendarRange, Check, ChevronRight, ClipboardCheck, Clock, FileSearch, FileText, Filter, Layers, ListChecks, Lock, MapPin, Paperclip, PenLine, FilePen, PoundSterling, Scale, Search, Share2, Sparkles, Swords, Tags, Users, UserRound, Wallet, X, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dual } from './dual-title';
import { Header } from './header';
import { SiteFooter } from './site-footer';
import { NoticeTag } from './notice-tag';
import { counts, results, toolLinks, toolPages, valueBands, type Result, type ToolKind } from './platform-tools-content';

const signup = 'https://tenderbase.co.uk/signup';
const demo = 'https://calendly.com/d/cvrs-3g7-trn/tenderbase-presentation';
const site = 'https://tenderbase-alt.lovable.app';
type Tone = 'teal' | 'blue' | 'tender' | 'violet' | 'green' | 'red';
const tones: Tone[] = ['teal', 'blue', 'tender', 'violet', 'green', 'red'];
const fmt = (n: number) => n.toLocaleString('en-GB');

const icons: Record<string, LucideIcon[]> = {
  'tenders:filters': [MapPin, Layers, PoundSterling, Check],
  'tenders:the-notice': [FileText, CalendarRange, Tags, ListChecks, Paperclip, Building2],
  'tenders:next-steps': [FileSearch, Scale, PenLine, FilePen],
  'buyers:buyer-profile': [FileText, Users, Tags, UserRound],
  'buyers:buyer-card': [Clock, MapPin, Wallet, Tags],
  'buyers:next-steps': [Building2, Swords],
  'suppliers:supplier-card': [ClipboardCheck, MapPin, PoundSterling, Share2],
  'suppliers:plan-coverage': [MapPin, MapPin, MapPin, MapPin],
  'suppliers:next-steps': [Swords, Building2],
};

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

export function ToolCta({ title, copy, primary = 'Start Your Free Trial', primaryHref = signup }: { title: string; copy: string; primary?: string; primaryHref?: string }) {
  return <section className="tm-cta"><div className="tb-wrap"><h2>{dual(title)}</h2><p>{copy}</p>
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
    <section className="pt-top"><div className="tb-wrap">
      <nav className="tf-breadcrumb" aria-label="Breadcrumb"><a href="https://tenderbase.co.uk/">Home</a><ChevronRight size={13} /><span>{p.crumb}</span></nav>
      <h1>{dual(p.h1)}</h1><p className="tm-lead">{p.lead}</p>
      <a className="pt-trial" href={signup}><Sparkles size={15} />Start 14 days free trial and explore beyond tenders & contracts<ArrowRight size={15} /></a>
    </div></section>
    <section className="pt-dir"><div className="tb-wrap pt-layout">
      <aside className="pt-filters" data-open={open}>
        <div className="pt-filters-head"><strong><Filter size={15} />Filters{active ? ` (${active})` : ''}</strong>{active > 0 && <button type="button" onClick={clear}>Clear all</button>}<button type="button" className="pt-close" aria-label="Close filters" onClick={() => setOpen(false)}><X size={18} /></button></div>
        <FilterGroup title="Filter by Region" rows={c.regions} picked={regions} toggle={flip(setRegions)} limit={8} />
        <FilterGroup title="Sectors" rows={sectorRows} picked={sectors} toggle={flip(setSectors)} limit={8} />
        <FilterGroup title="Contract Value" rows={c.values} picked={values} toggle={flip(setValues)} limit={6} />
        <label className="pt-check pt-sme-toggle"><input type="checkbox" checked={sme} onChange={() => setSme(!sme)} /><span>Suitable for SME</span></label>
        <Button className="pt-apply" onClick={() => setOpen(false)}>Apply Filters</Button>
      </aside>
      <div className="pt-results">
        <form className="pt-search" onSubmit={e => e.preventDefault()} role="search">
          <label htmlFor="pt-q">{kind === 'tenders' && <Sparkles size={14} />}{p.searchLabel}</label>
          <div><Search size={18} /><input id="pt-q" value={q} onChange={e => setQ(e.target.value)} placeholder={p.placeholder} /><Button type="submit">Search</Button></div>
        </form>
        <div className="pt-bar"><span>Showing {list.length} example {p.unit}</span><button type="button" className="pt-open" onClick={() => setOpen(true)}><Filter size={14} />Filters{active ? ` (${active})` : ''}</button></div>
        {list.length ? <div className="pt-list">{list.map((r, i) => <ResultCard key={r.org + r.title} kind={kind} r={r} i={i} />)}</div>
          : <div className="pt-empty"><p>No example {p.unit} match these filters.</p><Button variant="outline" onClick={clear}>Clear filters</Button></div>}
        <div className="pt-gate"><span className="mi-ic" data-tone="teal"><Lock size={17} /></span><div><strong>Sign up for more {p.unit}</strong><p>Unlock the details of all {p.unit} in your regions.</p></div><Button asChild><a href={signup}>Sign up now<ArrowRight size={15} /></a></Button></div>
        <p className="pt-note">Results shown here are illustrative examples.</p>
      </div>
    </div></section>
    {p.sections.map((s, si) => {
      const set = icons[`${kind}:${s.id}`] ?? [];
      const plans = s.id === 'plan-coverage';
      const grid = s.items.length === 6 ? ' tf-grid-three' : s.items.length === 2 ? ' pt-two' : '';
      return <section key={s.id} id={s.id} className={`tm-sec${si % 2 === 0 ? ' tm-soft' : ''}`}><div className="tb-wrap">
        <div className="tm-head"><h2>{dual(s.title)}</h2><p><LinkedCopy text={s.copy} /></p></div>
        <div className={`tf-grid${grid}${plans ? ' pt-plans' : ''}`}>{s.items.map((it, i) => { const I = set[i] ?? Check; const price = plans ? it.copy.match(/£\d+/)?.[0] : undefined;
          return <article key={it.title} className="tm-card tf-card mi-card">
            <span className="mi-ic lg" data-tone={tones[i % tones.length]}><I size={20} strokeWidth={1.8} /></span>
            <div>{price && <p className="pt-price">{price}<span> a month</span></p>}<h3>{it.title}</h3><p><LinkedCopy text={it.copy} /></p></div>
          </article>; })}</div>
        {plans && <div className="pt-plan-link"><Button asChild variant="outline" className="tm-outline-cta"><a href="https://tenderbase.co.uk/pricing">Compare plans<ArrowUpRight size={15} /></a></Button></div>}
      </div></section>;
    })}
    <ToolCta title={p.cta.title} copy={p.cta.copy} />
  </main><SiteFooter /></>;
}
