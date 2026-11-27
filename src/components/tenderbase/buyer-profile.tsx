import { createContext, useContext, useMemo, useState } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowRight, ArrowUpRight, Bell, Eye, Lock, X, Building2, CalendarClock, Download, FileText, Globe, Layers, MapPin, Plus, Search, Share2, ShieldCheck, Timer, TrendingUp, Users, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dual } from './dual-title';
import { NoticeTag } from './notice-tag';
import { buyer, categories, contacts, kpis, monthly, similarBuyers, spend, comparedBuyers, comparisonMetrics, thisBuyerComparison, suppliers, tenders, type Stage } from './buyer-profile-data';

const tabs = ['Summary', 'Tenders', 'Suppliers', 'CPV spend', 'Decision makers'] as const;
type Tab = (typeof tabs)[number];
const tone: Record<string, string> = { teal: 'var(--primary)', blue: 'var(--notice-blue)', green: 'var(--notice-green)', orange: 'var(--notice-tender)' };

const Gate = createContext({ guest: false, ask: () => {} });
const useGate = () => useContext(Gate);
function Blur({ children }: { children: React.ReactNode }) {
  const { guest, ask } = useGate();
  if (!guest) return <>{children}</>;
  return <button type="button" onClick={ask} title="Sign up to unlock" className="inline-flex items-center gap-1 align-middle"><span aria-hidden className="select-none blur-[5px]">{children}</span><Lock size={11} className="text-muted-foreground" /></button>;
}
function Locked({ title, text, cta = 'Start free trial', children }: { title: string; text: string; cta?: string; children: React.ReactNode }) {
  const { guest, ask } = useGate();
  if (!guest) return <>{children}</>;
  return <div className="relative overflow-hidden rounded-xl">
    <div aria-hidden className="pointer-events-none select-none blur-[6px] opacity-70">{children}</div>
    <div className="absolute inset-0 grid place-items-center bg-background/40 p-4"><div className="max-w-sm rounded-2xl border border-border bg-card p-5 text-center shadow-lg">
      <span className="mx-auto grid size-10 place-items-center rounded-full bg-accent text-primary"><Lock size={18} /></span>
      <p className="mt-3 font-semibold text-foreground">{title}</p><p className="mt-1 text-sm text-muted-foreground">{text}</p>
      <div className="mt-4 flex justify-center gap-2"><Button size="sm" onClick={ask}>{cta}</Button><Button size="sm" variant="outline" onClick={ask}>Sign in</Button></div>
    </div></div>
  </div>;
}
function SignupModal({ onClose }: { onClose: () => void }) {
  return <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4" onClick={onClose}><div role="dialog" aria-modal="true" aria-label="Unlock full buyer profile" className="relative w-full max-w-md rounded-2xl bg-card p-6 shadow-xl" onClick={e => e.stopPropagation()}>
    <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"><X size={18} /></button>
    <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary"><Lock size={20} /></span>
    <h2 className="mt-4 text-xl font-bold text-foreground">{dual('Unlock the full buyer profile')}</h2>
    <p className="mt-2 text-sm text-muted-foreground">Get contract values, spend history, incumbent suppliers, renewal dates and decision-maker contacts for every UK buyer.</p>
    <ul className="mt-4 grid gap-2 text-sm text-foreground">{['Full spend & publishing analytics', 'All incumbent suppliers and renewals', 'Decision-maker contact routes', 'Alerts, exports and pipeline tools'].map(f => <li key={f} className="flex gap-2"><ShieldCheck size={16} className="text-primary" />{f}</li>)}</ul>
    <div className="mt-6 grid gap-2"><Button>Start 14-day free trial</Button><Button variant="outline">Sign in</Button></div>
  </div></div>;
}

function Card({ title, icon: Icon, action, children, className = '' }: { title: string; icon: typeof Bell; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-border bg-card p-5 ${className}`}>
    <header className="mb-4 flex items-center gap-2.5"><span className="grid size-8 place-items-center rounded-lg bg-accent text-primary"><Icon size={16} /></span><h3 className="text-[15px] font-semibold text-foreground">{title}</h3>{action && <div className="ml-auto">{action}</div>}</header>
    {children}
  </section>;
}

function TenderTable({ rows }: { rows: typeof tenders }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-sm">
    <thead><tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground"><th className="py-2.5 pr-3 font-medium">Notice</th><th className="px-3 font-medium">Stage</th><th className="px-3 font-medium">Published</th><th className="px-3 font-medium">Deadline</th><th className="px-3 font-medium text-right">Value</th><th /></tr></thead>
    <tbody>{rows.map(t => <tr key={t.id} className="border-b border-border/70 last:border-0 hover:bg-muted/50">
      <td className="py-3 pr-3"><p className="font-medium text-foreground">{t.title}</p><p className="text-xs text-muted-foreground">Tenderbase ID {t.id} · {t.cpv}</p></td>
      <td className="px-3"><NoticeTag>{t.stage}</NoticeTag></td>
      <td className="px-3 whitespace-nowrap text-muted-foreground">{t.published}</td>
      <td className="px-3 whitespace-nowrap text-muted-foreground">{t.deadline}</td>
      <td className="px-3 text-right font-semibold text-foreground">{t.value}</td>
      <td className="pl-3 text-right"><Button size="sm" variant="ghost" className="text-primary">View <ArrowUpRight size={14} /></Button></td>
    </tr>)}</tbody></table></div>;
}

function Summary({ go }: { go: (t: Tab) => void }) {
  const latest = tenders[0];
  const { guest, ask } = useGate();
  if (!latest) return null;
  return <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
    <div className="grid gap-5">
      <Card title="Latest opportunity" icon={FileText} action={<NoticeTag>Open</NoticeTag>}>
        <h4 className="text-lg font-semibold leading-snug text-foreground">{latest.title}</h4>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground"><span>Tenderbase ID {latest.id}</span><span>Published {latest.published}</span><span>Deadline <b className="text-foreground">{latest.deadline}</b></span><span>Est. <b className="text-foreground"><Blur>{latest.value}</Blur></b></span></div>
        <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-full bg-[var(--notice-tender-bg)] px-3 py-1 text-xs font-semibold text-[var(--notice-tender)]"><Timer size={12} className="mr-1 inline" />11 days left</span><Button size="sm">View notice <ArrowRight size={14} /></Button><Button size="sm" variant="outline" onClick={guest ? ask : undefined}>{guest ? <Lock size={14} /> : <Plus size={14} />} Add to pipeline</Button></div>
      </Card>
      <Card title="Notices published · last 12 months" icon={TrendingUp}>
        <Locked title="Unlock publishing seasonality" text="See 3 years of monthly notice volumes to plan bids ahead of peaks."><div className="h-60"><ResponsiveContainer width="100%" height="100%"><BarChart data={monthly} margin={{ left: -20, right: 4 }}><CartesianGrid vertical={false} stroke="var(--border)" /><XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} /><YAxis tickLine={false} axisLine={false} fontSize={12} /><Tooltip cursor={{ fill: 'var(--muted)' }} /><Bar dataKey="notices" radius={[6, 6, 0, 0]} fill="var(--primary)" /></BarChart></ResponsiveContainer></div>
        <p className="mt-2 text-sm text-muted-foreground">Peak in <b className="text-foreground">July</b> — plan capacity ahead of summer publishing.</p></Locked>
      </Card>
      <Card title="Awarded spend by quarter (£m)" icon={Layers}>
        <Locked title="Unlock historical spend" text="Track awarded spend by quarter and spot budget cycles."><div className="h-56"><ResponsiveContainer width="100%" height="100%"><AreaChart data={spend} margin={{ left: -20, right: 4 }}><defs><linearGradient id="bp-spend" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="var(--primary)" stopOpacity={0.3} /><stop offset="100%" stopColor="var(--primary)" stopOpacity={0} /></linearGradient></defs><CartesianGrid vertical={false} stroke="var(--border)" /><XAxis dataKey="q" tickLine={false} axisLine={false} fontSize={12} /><YAxis tickLine={false} axisLine={false} fontSize={12} /><Tooltip /><Area dataKey="value" stroke="var(--primary)" strokeWidth={2} fill="url(#bp-spend)" /></AreaChart></ResponsiveContainer></div>
        <p className="mt-2 text-sm text-muted-foreground">Spending rises every <b className="text-foreground">Q4</b> as the financial year closes.</p></Locked>
      </Card>
      <BuyerComparison />
    </div>
    <aside className="grid content-start gap-5">
      <Card title="Commercial profile" icon={ShieldCheck}>
        <dl className="grid gap-3 text-sm">{[['Typical contract', '£250k – £1.2m'], ['SME award share', '42%'], ['Via frameworks', '61%']].map(([k, v]) => <div key={k} className="flex justify-between gap-3"><dt className="text-muted-foreground">{k}</dt><dd className="font-semibold text-foreground"><Blur>{v}</Blur></dd></div>)}</dl>
        <div className="mt-4 border-t border-border pt-4"><p className="mb-3 text-sm font-semibold text-foreground">Budget range</p><dl className="grid gap-3 text-sm"><div className="flex flex-wrap justify-between gap-2"><dt className="text-muted-foreground">Overall range</dt><dd className="font-semibold text-foreground"><Blur>£12k – £3.1m</Blur></dd></div><div className="flex flex-wrap justify-between gap-2"><dt className="text-muted-foreground">Average range</dt><dd className="font-semibold text-foreground"><Blur>£500k – £900k</Blur></dd></div></dl></div>
      </Card>
      <Card title="Top categories" icon={Layers} action={<Button size="sm" variant="ghost" className="text-primary" onClick={() => go('CPV spend')}>All</Button>}>
        <ol className="divide-y divide-border">{categories.slice(0, 5).map((c, i) => <li key={c.cpv} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"><span className="w-4 shrink-0 text-xs text-muted-foreground">{i + 1}</span><span className="min-w-0 flex-1 text-sm text-foreground">{c.name}</span><b className="shrink-0 text-sm text-foreground">{c.share}%</b></li>)}</ol>
      </Card>
      <Card title="Buyer information" icon={Building2}>
        <ul className="grid gap-3 text-sm"><li className="flex gap-2"><MapPin size={15} className="mt-0.5 shrink-0 text-primary" /><span className="text-muted-foreground">{buyer.address}</span></li><li className="flex gap-2"><Globe size={15} className="mt-0.5 shrink-0 text-primary" /><a href={buyer.website} target="_blank" rel="noreferrer" className="text-primary underline-offset-2 hover:underline">hampshire.police.uk</a></li><li className="flex gap-2"><FileText size={15} className="mt-0.5 shrink-0 text-primary" /><span className="text-muted-foreground">Publishes on {buyer.portal}</span></li></ul>
      </Card>
      <Card title="Similar buyers" icon={Users}><div className="flex flex-wrap gap-2">{similarBuyers.map(b => <span key={b} className="rounded-full border border-border px-3 py-1 text-xs text-foreground">{b}</span>)}</div></Card>
    </aside>
  </div>;
}

function Tenders() {
  const [stage, setStage] = useState<'All' | Stage>('All');
  const [q, setQ] = useState('');
  const { guest, ask } = useGate();
  const rows = useMemo(() => tenders.filter(t => (stage === 'All' || t.stage === stage) && t.title.toLowerCase().includes(q.toLowerCase())), [stage, q]);
  return <Card title={`Procurement notices (${rows.length})`} icon={FileText} action={<Button size="sm" variant="outline" onClick={guest ? ask : undefined}>{guest ? <Lock size={14} /> : <Download size={14} />} Export CSV</Button>}>
    <div className="mb-4 flex flex-wrap items-center gap-2"><label className="flex min-w-60 flex-1 items-center gap-2 rounded-lg border border-border px-3 py-2"><Search size={15} className="text-muted-foreground" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search this buyer's notices" className="w-full bg-transparent text-sm outline-none" /></label>
      {(['All', 'Open', 'PIN', 'Framework', 'Awarded', 'Closed'] as const).map(s => <Button key={s} size="sm" variant={stage === s ? 'default' : 'outline'} onClick={() => setStage(s)}>{s}</Button>)}</div>
    {rows.length ? guest ? <><TenderTable rows={rows.slice(0, 3)} />{rows.length > 3 && <div className="mt-3"><Locked title={`Viewing 3 of ${kpis[0]?.value ?? rows.length} notices`} text="Register free to browse every notice, value and deadline from this buyer." cta="Register free"><TenderTable rows={rows.slice(3)} /></Locked></div>}</> : <TenderTable rows={rows} /> : <p className="py-10 text-center text-sm text-muted-foreground">No notices match these filters.</p>}
  </Card>;
}

function Suppliers() {
  const { guest } = useGate();
  const head = <thead><tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground"><th className="py-2.5 font-medium">Supplier</th><th className="font-medium">Category</th><th className="font-medium">Awards</th><th className="font-medium">Value</th><th className="font-medium">Last award</th><th className="font-medium">Renewal due</th></tr></thead>;
  const row = (s: (typeof suppliers)[number]) => <tr key={s.name} className="border-b border-border/70 last:border-0"><td className="py-3 font-medium text-foreground">{s.name}</td><td className="text-muted-foreground">{s.trade}</td><td>{s.awards}</td><td className="font-semibold"><Blur>{s.value}</Blur></td><td className="text-muted-foreground">{s.last}</td><td><Blur><span className="rounded-full bg-[var(--notice-tender-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--notice-tender)]">{s.renewal}</span></Blur></td></tr>;
  if (guest) return <Card title="Incumbent suppliers" icon={Users} action={<span className="text-xs text-muted-foreground">42 suppliers identified</span>}>
    <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-sm">{head}<tbody>{suppliers.slice(0, 1).map(row)}</tbody></table></div>
    <div className="mt-2"><Locked title="42 incumbent suppliers identified" text="See who holds this buyer's contracts, what they won and when renewals fall due." cta="Unlock suppliers"><table className="w-full min-w-[620px] text-sm"><tbody>{suppliers.slice(1).map(row)}</tbody></table></Locked></div>
  </Card>;
  return <Card title="Incumbent suppliers" icon={Users} action={<span className="text-xs text-muted-foreground">42 suppliers identified</span>}>
    <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-sm"><thead><tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground"><th className="py-2.5 font-medium">Supplier</th><th className="font-medium">Category</th><th className="font-medium">Awards</th><th className="font-medium">Value</th><th className="font-medium">Last award</th><th className="font-medium">Renewal due</th></tr></thead>
      <tbody>{suppliers.map(s => <tr key={s.name} className="border-b border-border/70 last:border-0"><td className="py-3 font-medium text-foreground">{s.name}</td><td className="text-muted-foreground">{s.trade}</td><td>{s.awards}</td><td className="font-semibold">{s.value}</td><td className="text-muted-foreground">{s.last}</td><td><span className="rounded-full bg-[var(--notice-tender-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--notice-tender)]">{s.renewal}</span></td></tr>)}</tbody></table></div>
  </Card>;
}

function Cpv() {
  const { guest } = useGate();
  if (guest) return <Card title="Spend by CPV category" icon={Layers}><p className="mb-4 text-sm"><b className="text-foreground">{categories[0]?.name}</b> <span className="text-muted-foreground">is this buyer's largest category.</span></p><Locked title="Unlock category spend" text="See exact spend share and CPV codes, and set alerts for each category." cta="Unlock categories"><CpvDetails /></Locked></Card>;
  return <Cpv0 />;
}
function Cpv0() {
  return <Card title="Spend by CPV category" icon={Layers}><CpvDetails /></Card>;
}
function CpvSliceLabel({ cx, cy, midAngle, outerRadius, index }: { cx?: number | string; cy?: number | string; midAngle?: number; outerRadius?: number | string; index?: number }) {
  if (typeof cx !== 'number' || typeof cy !== 'number' || typeof outerRadius !== 'number' || midAngle === undefined || index === undefined) return null;
  const category = categories[index];
  const names = [['IT & software'], ['Police &', 'security'], ['Vehicles & fleet'], ['Facilities &', 'building'], ['Health &', 'forensics']];
  const lines = names[index];
  // Small slices stay in the outside legend rather than crowding the chart.
  if (!category || !lines) return null;
  const radians = -midAngle * Math.PI / 180;
  const x = cx + outerRadius * 0.65 * Math.cos(radians);
  const y = cy + outerRadius * 0.65 * Math.sin(radians);
  return <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fill="var(--primary-foreground)" className="pointer-events-none text-[11px] font-medium">
    {lines.map((line, i) => <tspan key={line} x={x} dy={i === 0 ? -(lines.length * 7) : 14}>{line}</tspan>)}
    <tspan x={x} dy={16} className="text-[13px] font-bold">{category.share}%</tspan>
  </text>;
}
function CpvDetails() {
  return <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
    <figure className="min-w-0"><div className="mx-auto aspect-square w-full max-w-[560px]" role="img" aria-label="Pie chart of awarded spend across all nine CPV categories"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categories} nameKey="name" dataKey="share" outerRadius="94%" paddingAngle={1} stroke="var(--card)" strokeWidth={2} isAnimationActive={false} labelLine={false} label={<CpvSliceLabel />}>{categories.map(c => <Cell key={c.cpv} fill={c.color} />)}</Pie><Tooltip formatter={(value: number) => `${value}%`} /></PieChart></ResponsiveContainer></div><figcaption className="mt-2 text-center text-xs text-muted-foreground">Share of awarded spend</figcaption></figure>
    <div className="min-w-0"><h4 className="mb-4 text-sm font-semibold text-foreground">CPV categories</h4><ul aria-label="CPV category legend" className="divide-y divide-border">{categories.map(c => <li key={c.cpv} className="flex items-center gap-3 py-3 first:pt-0"><span className="size-3 shrink-0 rounded-sm" style={{ background: c.color }} /><div className="min-w-0 flex-1"><p className="text-sm font-medium text-foreground">{c.name}</p><p className="mt-0.5 text-xs text-muted-foreground">CPV {c.cpv}</p></div><span className="shrink-0 text-sm font-semibold text-foreground">{c.share}%</span><Button size="icon" variant="ghost" className="size-8 shrink-0 text-primary" aria-label={`Set alert for ${c.name}`} title={`Set alert for ${c.name}`}><Bell size={14} /></Button></li>)}</ul></div>
  </div>;
}

function Contacts() {
  const { guest, ask } = useGate();
  const [q, setQ] = useState('');
  const rows = contacts.filter(c => `${c.name} ${c.role}`.toLowerCase().includes(q.toLowerCase()));
  return <Card title={`Decision makers (${contacts.length})`} icon={Users} action={guest ? <Button size="sm" onClick={ask}><Lock size={14} /> Sign up to view</Button> : <span className="text-xs text-muted-foreground">Last updated {buyer.updated}</span>}>
    <label className="mb-4 flex items-center gap-2 rounded-lg border border-border px-3 py-2"><Search size={15} className="text-muted-foreground" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by decision maker name or role" className="w-full bg-transparent text-sm outline-none" /></label>
    <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-sm">
      <thead><tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground"><th className="py-2.5 font-medium">Job title & contact name</th><th className="font-medium">Contact information</th><th className="font-medium">Department</th></tr></thead>
      <tbody>{rows.map(c => <tr key={c.email} className="border-b border-border/70 align-top last:border-0">
        <td className="py-3 pr-4"><p className="font-medium text-foreground">{c.role}</p><p className="mt-1 font-semibold text-primary"><Blur>{c.name}</Blur></p></td>
        <td className="py-3 pr-4"><p className="flex items-center gap-2"><Phone size={13} className="text-muted-foreground" />{guest ? <Blur>{c.phone}</Blur> : <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="text-primary hover:underline">{c.phone}</a>}</p><p className="mt-1 flex items-center gap-2"><Mail size={13} className="text-muted-foreground" />{guest ? <Blur>{c.email}</Blur> : <a href={`mailto:${c.email}`} className="text-primary hover:underline">{c.email}</a>}</p></td>
        <td className="py-3"><p className="text-foreground">{c.dept}</p><p className="mt-1 text-xs text-muted-foreground">Oversees: {c.areas}</p></td>
      </tr>)}</tbody></table>{!rows.length && <p className="py-8 text-center text-sm text-muted-foreground">No decision makers match your search.</p>}</div>
  </Card>;
}

export function BuyerProfile() {
  const [tab, setTab] = useState<Tab>('Summary');
  const [guest, setGuest] = useState(true);
  const [modal, setModal] = useState(false);
  const ask = () => setModal(true);
  const g = guest ? ask : undefined;
  return <Gate.Provider value={{ guest, ask }}><div className="bg-muted/40 pb-20">
    {guest && <div className="border-b border-border bg-accent"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-2.5 text-sm"><Eye size={15} className="text-primary" /><span className="text-foreground">You're previewing public buyer intelligence — most data is locked.</span><div className="ml-auto flex gap-2"><Button size="sm" variant="outline" onClick={ask}>Sign in</Button><Button size="sm" onClick={ask}>Get full access</Button></div></div></div>}
    <div className="border-b border-border bg-background"><div className="mx-auto max-w-7xl px-5 pt-6 pb-0">
      <nav className="mb-5 text-xs text-muted-foreground" aria-label="Breadcrumb">Home <span className="mx-1">/</span> Buyers <span className="mx-1">/</span> {buyer.region} <span className="mx-1">/</span> <span className="text-foreground">{buyer.name}</span></nav>
      <div className="flex flex-wrap items-start gap-5">
        <span className="grid size-14 place-items-center rounded-2xl bg-accent text-primary"><ShieldCheck size={26} /></span>
        <div className="min-w-0 flex-1"><h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{dual(buyer.name)}</h1>
          <p className="mt-1.5 flex flex-wrap gap-x-3 text-sm text-muted-foreground"><span>{buyer.type}</span>·<span>{buyer.county}, {buyer.region}</span>·<span className="inline-flex items-center gap-1"><CalendarClock size={13} /> Updated {buyer.updated}</span></p></div>
        <div className="flex flex-wrap items-center gap-2"><Button onClick={g}><Plus size={15} /> Follow buyer</Button><Button variant="outline" onClick={g}><Bell size={15} /> Set alert</Button><Button variant="outline" size="icon" aria-label="Share"><Share2 size={15} /></Button><Button variant="outline" size="icon" aria-label="Export report" onClick={g}><Download size={15} /></Button>
          <button type="button" onClick={() => setGuest(v => !v)} aria-pressed={!guest} className="ml-1 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground shadow-sm hover:shadow">
            <span className={`relative h-4.5 w-8 rounded-full transition-colors ${guest ? 'bg-muted' : 'bg-primary'}`}><span className={`absolute top-0.5 size-3.5 rounded-full bg-card shadow transition-all ${guest ? 'left-0.5' : 'left-[16px]'}`} /></span>
            Subscribed user view
          </button></div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">{kpis.map((k, i) => { const Icon = [FileText, ShieldCheck, TrendingUp, Users][i] ?? FileText; const c = tone[k.tone]; return <div key={k.label} className="rounded-2xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md"><div className="flex items-start justify-between gap-3"><p className="text-xs font-medium text-muted-foreground">{k.label}</p><span className="grid size-9 shrink-0 place-items-center rounded-xl" style={{ background: `color-mix(in oklab, ${c} 12%, transparent)`, color: c }}><Icon size={17} /></span></div><p className="mt-1 text-2xl font-bold tracking-tight text-foreground">{i >= 2 ? <Blur>{k.value}</Blur> : k.value}</p><span className="mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: `color-mix(in oklab, ${c} 10%, transparent)`, color: c }}>{i === 0 && <ArrowUpRight size={12} />}{k.note}</span></div>; })}</div>
      <div role="tablist" aria-label="Buyer profile sections" className="mt-6 flex gap-1 overflow-x-auto">{tabs.map(t => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${tab === t ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>{t}</button>)}</div>
    </div></div>
    <div className="mx-auto max-w-7xl px-5 pt-6" role="tabpanel">
      {tab === 'Summary' && <Summary go={setTab} />}
      {tab === 'Tenders' && <Tenders />}
      {tab === 'Suppliers' && <Suppliers />}
      {tab === 'CPV spend' && <Cpv />}
      {tab === 'Decision makers' && <Contacts />}
      <p className="mt-6 text-xs text-muted-foreground">Sample profile figures for design review — replace with verified buyer data before launch.</p>
    </div>
    {modal && <SignupModal onClose={() => setModal(false)} />}
  </div></Gate.Provider>;
}

function BuyerComparison() {
  const [sel, setSel] = useState(0);
  const b = comparedBuyers[sel] ?? comparedBuyers[0]!;
  return <Card title="Buyer comparison" icon={Users}>
    <p className="-mt-1 mb-4 text-sm text-muted-foreground">Compare with the most relevant buyers, ranked by buyer type, region and shared categories. Example figures.</p>
    <div role="tablist" aria-label="Compare with" className="mb-4 flex flex-wrap gap-2">{comparedBuyers.map((c, i) => <button key={c.name} type="button" role="tab" aria-selected={i === sel} onClick={() => setSel(i)} className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${i === sel ? 'border-primary bg-accent text-primary' : 'border-border text-foreground hover:bg-muted'}`}>{c.name}<span className="rounded-full bg-background px-1.5 py-0.5 text-[10px] font-semibold text-primary">{c.relevance}%</span></button>)}</div>
    <div className="mb-4 flex flex-wrap items-center gap-2 text-xs"><span className="font-semibold text-foreground">Why relevant:</span>{b.reasons.map(r => <span key={r} className="rounded-full bg-muted px-2.5 py-1 text-muted-foreground">{r}</span>)}</div>
    <div className="overflow-x-auto"><table className="w-full min-w-[420px] text-sm">
      <thead><tr className="border-b border-border text-left text-xs text-muted-foreground"><th className="py-2 pr-3 font-medium">Metric</th><th className="py-2 pr-3 font-medium">This buyer</th><th className="py-2 font-medium">{b.name}</th></tr></thead>
      <tbody>{comparisonMetrics.map(m => <tr key={m.key} className="border-b border-border last:border-0"><td className="py-2.5 pr-3 text-muted-foreground">{m.label}</td><td className="py-2.5 pr-3 font-semibold text-foreground">{thisBuyerComparison[m.key]}</td><td className="py-2.5 font-semibold text-foreground"><Blur>{b[m.key]}</Blur></td></tr>)}</tbody>
    </table></div>
  </Card>;
}
