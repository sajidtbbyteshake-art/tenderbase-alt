import { useMemo, useState } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowRight, ArrowUpRight, Bell, Building2, CalendarClock, Download, FileText, Globe, Layers, MapPin, Plus, Search, Share2, ShieldCheck, Timer, TrendingUp, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dual } from './dual-title';
import { NoticeTag } from './notice-tag';
import { buyer, categories, contacts, kpis, monthly, similarBuyers, spend, suppliers, tenders, type Stage } from './buyer-profile-data';

const tabs = ['Summary', 'Tenders', 'Suppliers', 'CPV spend', 'Decision makers'] as const;
type Tab = (typeof tabs)[number];
const tone: Record<string, string> = { teal: 'var(--primary)', blue: 'var(--notice-blue)', green: 'var(--notice-green)', orange: 'var(--notice-tender)' };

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
      <td className="py-3 pr-3"><p className="font-medium text-foreground">{t.title}</p><p className="text-xs text-muted-foreground">{t.id} · {t.cpv}</p></td>
      <td className="px-3"><NoticeTag>{t.stage}</NoticeTag></td>
      <td className="px-3 whitespace-nowrap text-muted-foreground">{t.published}</td>
      <td className="px-3 whitespace-nowrap text-muted-foreground">{t.deadline}</td>
      <td className="px-3 text-right font-semibold text-foreground">{t.value}</td>
      <td className="pl-3 text-right"><Button size="sm" variant="ghost" className="text-primary">View <ArrowUpRight size={14} /></Button></td>
    </tr>)}</tbody></table></div>;
}

function Summary({ go }: { go: (t: Tab) => void }) {
  const latest = tenders[0]!;
  return <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
    <div className="grid gap-5">
      <Card title="Latest opportunity" icon={FileText} action={<NoticeTag>Open</NoticeTag>}>
        <h4 className="text-lg font-semibold leading-snug text-foreground">{latest.title}</h4>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground"><span>Ref {latest.id}</span><span>Published {latest.published}</span><span>Deadline <b className="text-foreground">{latest.deadline}</b></span><span>Est. <b className="text-foreground">{latest.value}</b></span></div>
        <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-full bg-[var(--notice-tender-bg)] px-3 py-1 text-xs font-semibold text-[var(--notice-tender)]"><Timer size={12} className="mr-1 inline" />11 days left</span><Button size="sm">View notice <ArrowRight size={14} /></Button><Button size="sm" variant="outline"><Plus size={14} /> Add to pipeline</Button></div>
      </Card>
      <Card title="Notices published · last 12 months" icon={TrendingUp}>
        <div className="h-60"><ResponsiveContainer width="100%" height="100%"><BarChart data={monthly} margin={{ left: -20, right: 4 }}><CartesianGrid vertical={false} stroke="var(--border)" /><XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} /><YAxis tickLine={false} axisLine={false} fontSize={12} /><Tooltip cursor={{ fill: 'var(--muted)' }} /><Bar dataKey="notices" radius={[6, 6, 0, 0]} fill="var(--primary)" /></BarChart></ResponsiveContainer></div>
        <p className="mt-2 text-sm text-muted-foreground">Peak in <b className="text-foreground">July</b> — plan capacity ahead of summer publishing.</p>
      </Card>
      <Card title="Awarded spend by quarter (£m)" icon={Layers}>
        <div className="h-56"><ResponsiveContainer width="100%" height="100%"><AreaChart data={spend} margin={{ left: -20, right: 4 }}><defs><linearGradient id="bp-spend" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="var(--primary)" stopOpacity={0.3} /><stop offset="100%" stopColor="var(--primary)" stopOpacity={0} /></linearGradient></defs><CartesianGrid vertical={false} stroke="var(--border)" /><XAxis dataKey="q" tickLine={false} axisLine={false} fontSize={12} /><YAxis tickLine={false} axisLine={false} fontSize={12} /><Tooltip /><Area dataKey="value" stroke="var(--primary)" strokeWidth={2} fill="url(#bp-spend)" /></AreaChart></ResponsiveContainer></div>
        <p className="mt-2 text-sm text-muted-foreground">Spending rises every <b className="text-foreground">Q4</b> as the financial year closes.</p>
      </Card>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div><p className="font-semibold text-foreground">Compare this buyer with the wider market</p><p className="text-sm text-muted-foreground">See industry-wide buyer spend, trends and rankings.</p></div>
        <Button asChild><a href="https://tenderbase.co.uk/beta/analytics/buyers" target="_blank" rel="noreferrer">Visit advanced buyer analytics <ArrowUpRight size={14} /></a></Button>
      </div>
    </div>
    <aside className="grid content-start gap-5">
      <Card title="Commercial profile" icon={ShieldCheck}>
        <dl className="grid gap-3 text-sm">{[['Publishing frequency', buyer.frequency], ['Typical contract', '£250k – £1.2m'], ['SME award share', '42%'], ['Via frameworks', '61%']].map(([k, v]) => <div key={k} className="flex justify-between gap-3"><dt className="text-muted-foreground">{k}</dt><dd className="font-semibold text-foreground">{v}</dd></div>)}</dl>
        <div className="mt-4"><p className="mb-1.5 text-xs text-muted-foreground">Budget range</p><div className="relative h-2 rounded-full bg-muted"><div className="absolute inset-y-0 left-[8%] right-[30%] rounded-full bg-primary/70" /></div><div className="mt-1.5 flex justify-between text-xs text-muted-foreground"><span>£12k</span><span>Avg £720k</span><span>£3.1m</span></div></div>
      </Card>
      <Card title="Top categories" icon={Layers} action={<Button size="sm" variant="ghost" className="text-primary" onClick={() => go('CPV spend')}>All</Button>}>
        <div className="flex items-center gap-4"><div className="size-28 shrink-0"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categories} dataKey="share" innerRadius={34} outerRadius={54} paddingAngle={2} stroke="none">{categories.map(c => <Cell key={c.name} fill={c.color} />)}</Pie></PieChart></ResponsiveContainer></div>
          <ul className="grid gap-1.5 text-xs">{categories.slice(0, 4).map(c => <li key={c.name} className="flex items-center gap-2"><i className="size-2 rounded-full" style={{ background: c.color }} /><span className="text-muted-foreground">{c.name}</span><b className="ml-auto text-foreground">{c.share}%</b></li>)}</ul></div>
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
  const rows = useMemo(() => tenders.filter(t => (stage === 'All' || t.stage === stage) && t.title.toLowerCase().includes(q.toLowerCase())), [stage, q]);
  return <Card title={`Procurement notices (${rows.length})`} icon={FileText} action={<Button size="sm" variant="outline"><Download size={14} /> Export CSV</Button>}>
    <div className="mb-4 flex flex-wrap items-center gap-2"><label className="flex min-w-60 flex-1 items-center gap-2 rounded-lg border border-border px-3 py-2"><Search size={15} className="text-muted-foreground" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search this buyer's notices" className="w-full bg-transparent text-sm outline-none" /></label>
      {(['All', 'Open', 'PIN', 'Framework', 'Awarded', 'Closed'] as const).map(s => <Button key={s} size="sm" variant={stage === s ? 'default' : 'outline'} onClick={() => setStage(s)}>{s}</Button>)}</div>
    {rows.length ? <TenderTable rows={rows} /> : <p className="py-10 text-center text-sm text-muted-foreground">No notices match these filters.</p>}
  </Card>;
}

function Suppliers() {
  return <Card title="Incumbent suppliers" icon={Users} action={<span className="text-xs text-muted-foreground">42 suppliers identified</span>}>
    <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-sm"><thead><tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground"><th className="py-2.5 font-medium">Supplier</th><th className="font-medium">Category</th><th className="font-medium">Awards</th><th className="font-medium">Value</th><th className="font-medium">Last award</th><th className="font-medium">Renewal due</th></tr></thead>
      <tbody>{suppliers.map(s => <tr key={s.name} className="border-b border-border/70 last:border-0"><td className="py-3 font-medium text-foreground">{s.name}</td><td className="text-muted-foreground">{s.trade}</td><td>{s.awards}</td><td className="font-semibold">{s.value}</td><td className="text-muted-foreground">{s.last}</td><td><span className="rounded-full bg-[var(--notice-tender-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--notice-tender)]">{s.renewal}</span></td></tr>)}</tbody></table></div>
  </Card>;
}

function Cpv() {
  return <Card title="Spend by CPV category" icon={Layers}><ul className="grid gap-4">{categories.map(c => <li key={c.name}><div className="mb-1.5 flex items-center gap-3 text-sm"><b className="text-foreground">{c.name}</b><span className="text-xs text-muted-foreground">CPV {c.cpv}</span><span className="ml-auto font-semibold">{c.share}%</span>{c.cpv !== '—' && <Button size="sm" variant="ghost" className="h-7 text-primary"><Bell size={13} /> Alert</Button>}</div><div className="h-2 rounded-full bg-muted"><div className="h-full rounded-full" style={{ width: `${c.share * 3}%`, background: c.color }} /></div></li>)}</ul></Card>;
}

function Contacts() {
  return <div className="grid gap-4 sm:grid-cols-2">{contacts.map(c => <Card key={c.role} title={c.role} icon={Users}><p className="text-sm text-muted-foreground">{c.dept}</p><p className="mt-1 text-sm">Oversees: <b>{c.areas}</b></p><Button size="sm" variant="outline" className="mt-4">Contact via portal <ArrowUpRight size={14} /></Button></Card>)}</div>;
}

export function BuyerProfile() {
  const [tab, setTab] = useState<Tab>('Summary');
  return <div className="bg-muted/40 pb-20">
    <div className="border-b border-border bg-background"><div className="mx-auto max-w-7xl px-5 pt-6 pb-0">
      <nav className="mb-5 text-xs text-muted-foreground" aria-label="Breadcrumb">Home <span className="mx-1">/</span> Buyers <span className="mx-1">/</span> {buyer.region} <span className="mx-1">/</span> <span className="text-foreground">{buyer.name}</span></nav>
      <div className="flex flex-wrap items-start gap-5">
        <span className="grid size-14 place-items-center rounded-2xl bg-accent text-primary"><ShieldCheck size={26} /></span>
        <div className="min-w-0 flex-1"><h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{dual(buyer.name)}</h1>
          <p className="mt-1.5 flex flex-wrap gap-x-3 text-sm text-muted-foreground"><span>{buyer.type}</span>·<span>{buyer.county}, {buyer.region}</span>·<span className="inline-flex items-center gap-1"><CalendarClock size={13} /> Updated {buyer.updated}</span></p></div>
        <div className="flex flex-wrap gap-2"><Button><Plus size={15} /> Follow buyer</Button><Button variant="outline"><Bell size={15} /> Set alert</Button><Button variant="outline" size="icon" aria-label="Share"><Share2 size={15} /></Button><Button variant="outline" size="icon" aria-label="Export report"><Download size={15} /></Button></div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">{kpis.map((k, i) => { const Icon = [FileText, Layers, ShieldCheck, TrendingUp][i] ?? FileText; const c = tone[k.tone]; return <div key={k.label} className="rounded-2xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md"><div className="flex items-start justify-between gap-3"><p className="text-xs font-medium text-muted-foreground">{k.label}</p><span className="grid size-9 shrink-0 place-items-center rounded-xl" style={{ background: `color-mix(in oklab, ${c} 12%, transparent)`, color: c }}><Icon size={17} /></span></div><p className="mt-1 text-2xl font-bold tracking-tight text-foreground">{k.value}</p><span className="mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: `color-mix(in oklab, ${c} 10%, transparent)`, color: c }}>{i === 0 && <ArrowUpRight size={12} />}{k.note}</span></div>; })}</div>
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
  </div>;
}
