import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowRight, ArrowUpRight, Bell, Building2, CalendarClock, Download, Eye, FileText, Hammer, Landmark, Layers, Lock, MapPin, Plus, Search, Share2, ShieldAlert, ShieldCheck, Timer, TrendingUp, Trophy, Users, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dual } from './dual-title';
import { Blur, Card, Gate, Locked, useGate } from './buyer-profile';
import { AS_OF, buyerConcentration, byYear, contracts, cpvCodes, endingSoon, fmtDate, fmtValue, groupBy, isActive, monthsUntil, sectorOf, similarSuppliers, stats, supplier, type Contract, type Group } from './supplier-profile-data';

const tabs = ['Summary', 'Awarded contracts', 'Buyers', 'Categories & regions'] as const;
type Tab = (typeof tabs)[number];
const th = 'border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground';

function StatusPill({ active }: { active: boolean }) {
  return active
    ? <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{ background: 'color-mix(in oklab, var(--notice-green) 12%, transparent)', color: 'var(--notice-green)' }}>Active</span>
    : <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">Completed</span>;
}
function MonthsLeft({ end }: { end: string }) {
  const m = monthsUntil(end);
  return <span className="whitespace-nowrap rounded-full bg-[var(--notice-tender-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--notice-tender)]"><Timer size={12} className="mr-1 inline" />{m < 1 ? 'Under a month left' : `${m} month${m === 1 ? '' : 's'} left`}</span>;
}

function SignupModal({ onClose }: { onClose: () => void }) {
  return <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4" onClick={onClose}><div role="dialog" aria-modal="true" aria-label="Unlock full supplier profile" className="relative w-full max-w-md rounded-2xl bg-card p-6 shadow-xl" onClick={e => e.stopPropagation()}>
    <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"><X size={18} /></button>
    <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary"><Lock size={20} /></span>
    <h2 className="mt-4 text-xl font-bold text-foreground">{dual('Unlock the full supplier profile')}</h2>
    <p className="mt-2 text-sm text-muted-foreground">See what this supplier has won, who buys from them and which of their contracts are coming up for renewal.</p>
    <ul className="mt-4 grid gap-2 text-sm text-foreground">{['Every awarded contract and value', 'Buyers and share of spend', 'Contracts ending in the next 12 months', 'Alerts, exports and comparison tools'].map(f => <li key={f} className="flex gap-2"><ShieldCheck size={16} className="text-primary" />{f}</li>)}</ul>
    <div className="mt-6 grid gap-2"><Button>Start 14-day free trial</Button><Button variant="outline">Sign in</Button></div>
  </div></div>;
}

function ContractTable({ rows }: { rows: Contract[] }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm">
    <thead><tr className={th}><th className="py-2.5 pr-3 font-medium">Contract</th><th className="px-3 font-medium">Buyer</th><th className="px-3 font-medium">Awarded</th><th className="px-3 font-medium">Contract period</th><th className="px-3 font-medium">Status</th><th className="px-3 text-right font-medium">Value</th></tr></thead>
    <tbody>{rows.map(c => <tr key={c.id} className="border-b border-border/70 last:border-0 hover:bg-muted/50">
      <td className="py-3 pr-3"><p className="font-medium text-foreground">{c.title}</p><p className="text-xs text-muted-foreground">Tenderbase ID {c.id} · {c.route}</p></td>
      <td className="px-3 text-foreground">{c.buyer}</td>
      <td className="whitespace-nowrap px-3 text-muted-foreground">{fmtDate(c.awarded)}</td>
      <td className="whitespace-nowrap px-3 text-muted-foreground">{fmtDate(c.start)} – {fmtDate(c.end)}</td>
      <td className="px-3"><StatusPill active={isActive(c)} /></td>
      <td className="px-3 text-right font-semibold text-foreground">{fmtValue(c.valueK)}</td>
    </tr>)}</tbody></table></div>;
}

function ShareList({ groups, sub }: { groups: Group[]; sub?: (g: Group) => string }) {
  return <ul className="grid gap-4">{groups.map(g => <li key={g.name}>
    <div className="flex items-baseline justify-between gap-3 text-sm"><span className="min-w-0 font-medium text-foreground">{g.name}{sub && <span className="ml-2 text-xs font-normal text-muted-foreground">{sub(g)}</span>}</span><span className="shrink-0 text-muted-foreground">{fmtValue(g.value)} · <b className="text-foreground">{g.share}%</b></span></div>
    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${g.share}%` }} /></div>
  </li>)}</ul>;
}

function Summary({ go }: { go: (t: Tab) => void }) {
  const { guest, ask } = useGate();
  const latest = [...contracts].sort((a, b) => b.awarded.localeCompare(a.awarded))[0];
  const s = stats();
  const soon = endingSoon();
  const years = byYear();
  const best = [...years].sort((a, b) => b.value - a.value)[0];
  if (!latest) return null;
  return <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
    <div className="grid content-start gap-5">
      <Card title="Latest contract award" icon={Trophy} action={<StatusPill active={isActive(latest)} />}>
        <h4 className="text-lg font-semibold leading-snug text-foreground">{latest.title}</h4>
        <p className="mt-1 text-sm text-muted-foreground">Awarded by <b className="text-foreground">{latest.buyer}</b></p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground"><span>Tenderbase ID {latest.id}</span><span>Awarded {fmtDate(latest.awarded)}</span><span>Runs <b className="text-foreground">{fmtDate(latest.start)} – {fmtDate(latest.end)}</b></span><span>Value <b className="text-foreground"><Blur>{fmtValue(latest.valueK)}</Blur></b></span></div>
        <div className="mt-4 flex flex-wrap gap-2"><Button size="sm">View award notice <ArrowRight size={14} /></Button><Button size="sm" variant="outline" onClick={() => go('Awarded contracts')}>All awarded contracts</Button></div>
      </Card>
      <Card title="Contracts ending in the next 12 months" icon={CalendarClock} action={<span className="text-xs text-muted-foreground">{soon.length} possible re-tenders</span>}>
        <Locked title={`${soon.length} contracts ending soon`} text="See which of this supplier's contracts are due to end, so you can prepare before the buyer re-tenders." cta="Unlock renewals">
          <ul className="divide-y divide-border">{soon.map(c => <li key={c.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 first:pt-0 last:pb-0">
            <div className="min-w-0"><p className="font-medium text-foreground">{c.title}</p><p className="mt-0.5 text-xs text-muted-foreground">{c.buyer} · ends {fmtDate(c.end)} · {fmtValue(c.valueK)}</p></div>
            <div className="flex items-center gap-2"><MonthsLeft end={c.end} /><Button size="icon" variant="ghost" className="size-8 text-primary" aria-label={`Set renewal alert for ${c.title}`} title="Set renewal alert"><Bell size={14} /></Button></div>
          </li>)}</ul>
          <p className="mt-3 text-xs text-muted-foreground">An end date does not guarantee a new tender — the buyer may extend, bring work in-house or use a framework.</p>
        </Locked>
      </Card>
      <Card title="Awarded value by year" icon={TrendingUp}>
        <Locked title="Unlock award history" text="See how much this supplier wins each year and whether they are growing.">
          <div className="h-56"><ResponsiveContainer width="100%" height="100%"><BarChart data={years} margin={{ left: 4, right: 4 }}><CartesianGrid vertical={false} stroke="var(--border)" /><XAxis dataKey="year" tickLine={false} axisLine={false} fontSize={12} /><YAxis tickLine={false} axisLine={false} fontSize={12} width={48} tickFormatter={(v: number) => fmtValue(v)} /><Tooltip cursor={{ fill: 'var(--muted)' }} formatter={(v: number) => [fmtValue(v), 'Awarded']} /><Bar dataKey="value" radius={[6, 6, 0, 0]} fill="var(--primary)" isAnimationActive={false} /></BarChart></ResponsiveContainer></div>
          {best && <p className="mt-2 text-sm text-muted-foreground">Strongest year so far is <b className="text-foreground">{best.year}</b> with <b className="text-foreground">{fmtValue(best.value)}</b> awarded.</p>}
        </Locked>
      </Card>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <div><p className="font-semibold text-foreground">Supplier comparison</p><p className="text-sm text-muted-foreground">Compare this supplier with others working in the same trades and regions.</p></div>
        <Button onClick={guest ? ask : undefined}>Compare suppliers <ArrowUpRight size={14} /></Button>
      </div>
    </div>
    <aside className="grid content-start gap-5">
      <Card title="Award profile" icon={ShieldCheck}>
        <dl className="grid gap-3 text-sm">{[['Typical award value', fmtValue(s.median)], ['Award value range', `${fmtValue(s.min)} – ${fmtValue(s.max)}`], ['Won via frameworks', `${s.frameworkShare}%`], ['Buyers worked with', String(s.buyers)]].map(([k, v]) => <div key={k} className="flex justify-between gap-3"><dt className="text-muted-foreground">{k}</dt><dd className="font-semibold text-foreground"><Blur>{v}</Blur></dd></div>)}</dl>
        <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">Typical value is the median of all awards. Figures as of {fmtDate(AS_OF)}.</p>
      </Card>
      <Card title="Top buyers" icon={Landmark} action={<Button size="sm" variant="ghost" className="text-primary" onClick={() => go('Buyers')}>All</Button>}>
        <ol className="divide-y divide-border">{groupBy('buyer').slice(0, 5).map((b, i) => <li key={b.name} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"><span className="w-4 shrink-0 text-xs text-muted-foreground">{i + 1}</span><span className="min-w-0 flex-1 text-sm text-foreground">{b.name}</span><b className="shrink-0 text-sm text-foreground"><Blur>{b.share}%</Blur></b></li>)}</ol>
      </Card>
      <Card title="Top categories" icon={Layers} action={<Button size="sm" variant="ghost" className="text-primary" onClick={() => go('Categories & regions')}>All</Button>}>
        <ol className="divide-y divide-border">{groupBy('category').map((c, i) => <li key={c.name} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"><span className="w-4 shrink-0 text-xs text-muted-foreground">{i + 1}</span><span className="min-w-0 flex-1 text-sm text-foreground">{c.name}</span><b className="shrink-0 text-sm text-foreground">{c.share}%</b></li>)}</ol>
      </Card>
      <Card title="Supplier information" icon={Building2}>
        <ul className="grid gap-3 text-sm"><li className="flex gap-2"><MapPin size={15} className="mt-0.5 shrink-0 text-primary" /><span className="text-muted-foreground">Head office in {supplier.town}, {supplier.region}</span></li><li className="flex gap-2"><Users size={15} className="mt-0.5 shrink-0 text-primary" /><span className="text-muted-foreground">{supplier.size}</span></li><li className="flex gap-2"><Hammer size={15} className="mt-0.5 shrink-0 text-primary" /><span className="text-muted-foreground">{supplier.trades}</span></li></ul>
      </Card>
      <Card title="Similar suppliers" icon={Users}><div className="flex flex-wrap gap-2">{similarSuppliers.map(n => <span key={n} className="rounded-full border border-border px-3 py-1 text-xs text-foreground">{n}</span>)}</div></Card>
    </aside>
  </div>;
}

function Contracts() {
  const { guest, ask } = useGate();
  const [status, setStatus] = useState<'All' | 'Active' | 'Completed'>('All');
  const [q, setQ] = useState('');
  const rows = useMemo(() => contracts.filter(c => (status === 'All' || isActive(c) === (status === 'Active')) && `${c.title} ${c.buyer}`.toLowerCase().includes(q.toLowerCase())), [status, q]);
  return <Card title={`Awarded contracts (${rows.length})`} icon={FileText} action={<Button size="sm" variant="outline" onClick={guest ? ask : undefined}>{guest ? <Lock size={14} /> : <Download size={14} />} Export CSV</Button>}>
    <div className="mb-4 flex flex-wrap items-center gap-2"><label className="flex min-w-60 flex-1 items-center gap-2 rounded-lg border border-border px-3 py-2"><Search size={15} className="text-muted-foreground" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by contract or buyer" className="w-full bg-transparent text-sm outline-none" /></label>
      {(['All', 'Active', 'Completed'] as const).map(s => <Button key={s} size="sm" variant={status === s ? 'default' : 'outline'} onClick={() => setStatus(s)}>{s}</Button>)}</div>
    {rows.length ? guest ? <><ContractTable rows={rows.slice(0, 3)} />{rows.length > 3 && <div className="mt-3"><Locked title={`Viewing 3 of ${rows.length} contracts`} text="Register free to browse every contract this supplier has won, with values and end dates." cta="Register free"><ContractTable rows={rows.slice(3)} /></Locked></div>}</> : <ContractTable rows={rows} /> : <p className="py-10 text-center text-sm text-muted-foreground">No contracts match these filters.</p>}
  </Card>;
}

function BuyerTable({ rows, head = true }: { rows: Group[]; head?: boolean }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[640px] table-fixed text-sm">
    {head && <thead><tr className={th}><th className="w-[34%] py-2.5 font-medium">Buyer</th><th className="font-medium">Contracts</th><th className="font-medium">Total value</th><th className="font-medium">Share</th><th className="font-medium">Last award</th><th className="font-medium">Next contract end</th></tr></thead>}
    <tbody>{rows.map(b => <tr key={b.name} className="border-b border-border/70 last:border-0"><td className="w-[34%] py-3 pr-3"><p className="font-medium text-foreground">{b.name}</p><p className="text-xs text-muted-foreground">{sectorOf(b.name)}</p></td><td>{b.count}</td><td className="font-semibold">{fmtValue(b.value)}</td><td>{b.share}%</td><td className="text-muted-foreground">{fmtDate(b.lastAward)}</td><td>{b.nextEnd ? <span className="text-foreground">{fmtDate(b.nextEnd)}</span> : <span className="text-muted-foreground">No active contract</span>}</td></tr>)}</tbody></table></div>;
}
function BuyerConcentration() {
  const c = buyerConcentration();
  const top = c.topBuyer;
  const badgeColor = c.risk === 'Low' ? 'var(--notice-green)' : 'var(--notice-tender)';
  const metrics = [
    { label: 'Top buyer dependency', value: `${top?.share ?? 0}%`, sub: top ? `${top.name} · ${fmtValue(top.value)}` : 'No awards' },
    { label: `Top ${c.top3Count} concentration`, value: `${c.top3Share}%`, sub: `${fmtValue(c.top3Value)} tied to top ${c.top3Count} accounts` },
    { label: 'Repeat buyer rate', value: `${c.repeatRate}%`, sub: `${c.repeatBuyers} of ${c.buyerCount} buyers awarded repeat work` },
  ];
  const segments = [
    { label: 'Top buyer', share: top?.share ?? 0, value: top?.value ?? 0, cls: 'bg-primary' },
    { label: `Next ${c.next2Count} buyers`, share: c.next2Share, value: c.next2Value, cls: 'bg-primary/45' },
    { label: `Remaining ${c.restCount} buyers`, share: c.restShare, value: c.restValue, cls: 'bg-muted-foreground/25' },
  ].filter(s => s.share > 0);
  return <Card title="Buyer concentration & account risk" icon={ShieldAlert} action={<span className="rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{ background: `color-mix(in oklab, ${badgeColor} 12%, transparent)`, color: badgeColor }}>{c.risk} dependency</span>}>
    {top && <p className="mb-4 text-sm text-muted-foreground"><b className="text-foreground">{top.name}</b> accounts for <b className="text-foreground">{top.share}%</b> of awarded value, with <b className="text-foreground">{c.top3Share}%</b> held by the top {c.top3Count} accounts.</p>}
    <Locked title="Unlock buyer concentration & risk" text="See how dependent this supplier is on its top clients and how often buyers award repeat contracts." cta="Unlock analysis">
      <div className="grid gap-3 sm:grid-cols-3">{metrics.map(m => <div key={m.label} className="rounded-xl border border-border bg-muted/40 p-3.5">
        <p className="text-xs font-medium text-muted-foreground">{m.label}</p>
        <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">{m.value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{m.sub}</p>
      </div>)}</div>
      <div className="mt-4">
        <div className="flex h-2.5 overflow-hidden rounded-full bg-muted gap-0.5">{segments.map(s => <div key={s.label} className={`h-full first:rounded-l-full last:rounded-r-full ${s.cls}`} style={{ width: `${s.share}%` }} title={`${s.label}: ${s.share}% (${fmtValue(s.value)})`} />)}</div>
        <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground">{segments.map(s => <li key={s.label} className="flex items-center gap-1.5"><span className={`size-2.5 rounded-full ${s.cls}`} /><span>{s.label}: <b className="text-foreground">{s.share}%</b> ({fmtValue(s.value)})</span></li>)}</ul>
      </div>
      <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground"><b className="text-foreground">{c.risk} revenue dependency</b> — {c.top2Share}% of awarded value sits with just two buyers ({c.top2Names.join(' & ')}), while {c.singleBuyers} of {c.buyerCount} buyers have awarded a single contract.</p>
    </Locked>
  </Card>;
}
function Buyers() {
  const { guest } = useGate();
  const rows = groupBy('buyer');
  return <div className="grid grid-cols-1 gap-5"><BuyerConcentration /><Card title={`Buyers (${rows.length})`} icon={Landmark} action={<span className="text-xs text-muted-foreground">Ranked by awarded value</span>}>
    {guest ? <><BuyerTable rows={rows.slice(0, 1)} /><div className="mt-2"><Locked title={`${rows.length} buyers identified`} text="See every public body that buys from this supplier, how much they spend and when contracts end." cta="Unlock buyers"><BuyerTable rows={rows.slice(1)} head={false} /></Locked></div></> : <BuyerTable rows={rows} />}
  </Card></div>;
}

function Breakdown() {
  const cats = groupBy('category');
  const body = <div className="grid gap-5 lg:grid-cols-2">
    <Card title="Awarded value by category" icon={Layers}><ShareList groups={cats} sub={g => `CPV ${cpvCodes[g.name] ?? '—'}`} /></Card>
    <Card title="Awarded value by region" icon={MapPin}><ShareList groups={groupBy('region')} sub={g => `${g.count} contract${g.count === 1 ? '' : 's'}`} /></Card>
  </div>;
  return <><p className="mb-4 text-sm"><b className="text-foreground">{cats[0]?.name}</b> <span className="text-muted-foreground">is this supplier's largest category.</span></p>
    <Locked title="Unlock category and region mix" text="See where this supplier wins work, by CPV category and UK region." cta="Unlock breakdown">{body}</Locked></>;
}

export function SupplierProfile() {
  const [tab, setTab] = useState<Tab>('Summary');
  const [guest, setGuest] = useState(true);
  const [modal, setModal] = useState(false);
  const ask = () => setModal(true);
  const g = guest ? ask : undefined;
  const s = stats();
  const kpis = [
    { label: 'Total awarded value', value: fmtValue(s.total), note: 'Till date', icon: TrendingUp, c: 'var(--primary)', blur: true },
    { label: 'Contracts won', value: String(s.count), note: 'Till date', icon: Trophy, c: 'var(--notice-green)', blur: false },
    { label: 'Active contracts', value: String(s.active), note: `${endingSoon().length} ending within 12 months`, icon: FileText, c: 'var(--notice-tender)', blur: false },
    { label: 'Public sector buyers', value: String(s.buyers), note: 'Awarded at least once', icon: Landmark, c: 'var(--primary)', blur: false },
  ];
  return <Gate.Provider value={{ guest, ask }}><div className="bg-muted/40 pb-20">
    {guest && <div className="border-b border-border bg-accent"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-2.5 text-sm"><Eye size={15} className="text-primary" /><span className="text-foreground">You're previewing a public supplier profile — most data is locked.</span><div className="ml-auto flex gap-2"><Button size="sm" variant="outline" onClick={ask}>Sign in</Button><Button size="sm" onClick={ask}>Get full access</Button></div></div></div>}
    <div className="border-b border-border bg-background"><div className="mx-auto max-w-7xl px-5 pt-6 pb-0">
      <nav className="mb-5 text-xs text-muted-foreground" aria-label="Breadcrumb">Home <span className="mx-1">/</span> Suppliers <span className="mx-1">/</span> {supplier.region} <span className="mx-1">/</span> <span className="text-foreground">{supplier.name}</span></nav>
      <div className="flex flex-wrap items-start gap-5">
        <span className="grid size-14 place-items-center rounded-2xl bg-accent text-primary"><Building2 size={26} /></span>
        <div className="min-w-0 flex-1"><h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{dual(supplier.name)}</h1>
          <p className="mt-1.5 flex flex-wrap gap-x-3 text-sm text-muted-foreground"><span>{supplier.trade}</span>·<span>{supplier.town}, {supplier.region}</span>·<span className="inline-flex items-center gap-1"><CalendarClock size={13} /> Updated {fmtDate(AS_OF)}</span></p></div>
        <div className="flex flex-wrap items-center gap-2"><Button onClick={g}><Plus size={15} /> Follow supplier</Button><Button variant="outline" onClick={g}><Bell size={15} /> Set alert</Button><Button variant="outline" size="icon" aria-label="Share"><Share2 size={15} /></Button><Button variant="outline" size="icon" aria-label="Export report" onClick={g}><Download size={15} /></Button>
          <button type="button" onClick={() => setGuest(v => !v)} aria-pressed={!guest} className="ml-1 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground shadow-sm hover:shadow">
            <span className={`relative h-4.5 w-8 rounded-full transition-colors ${guest ? 'bg-muted' : 'bg-primary'}`}><span className={`absolute top-0.5 size-3.5 rounded-full bg-card shadow transition-all ${guest ? 'left-0.5' : 'left-[16px]'}`} /></span>
            Subscribed user view
          </button></div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">{kpis.map(k => <div key={k.label} className="rounded-2xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md"><div className="flex items-start justify-between gap-3"><p className="text-xs font-medium text-muted-foreground">{k.label}</p><span className="grid size-9 shrink-0 place-items-center rounded-xl" style={{ background: `color-mix(in oklab, ${k.c} 12%, transparent)`, color: k.c }}><k.icon size={17} /></span></div><p className="mt-1 text-2xl font-bold tracking-tight text-foreground">{k.blur ? <Blur>{k.value}</Blur> : k.value}</p><span className="mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium" style={{ background: `color-mix(in oklab, ${k.c} 10%, transparent)`, color: k.c }}>{k.note}</span></div>)}</div>
      <div role="tablist" aria-label="Supplier profile sections" className="mt-6 flex gap-1 overflow-x-auto">{tabs.map(t => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${tab === t ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>{t}</button>)}</div>
    </div></div>
    <div className="mx-auto max-w-7xl px-5 pt-6" role="tabpanel">
      {tab === 'Summary' && <Summary go={setTab} />}
      {tab === 'Awarded contracts' && <Contracts />}
      {tab === 'Buyers' && <Buyers />}
      {tab === 'Categories & regions' && <Breakdown />}
      <p className="mt-6 text-xs text-muted-foreground">Sample supplier and figures for design review — replace with verified award data before launch.</p>
    </div>
    {modal && <SignupModal onClose={() => setModal(false)} />}
  </div></Gate.Provider>;
}
