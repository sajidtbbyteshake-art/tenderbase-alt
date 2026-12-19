import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AlarmClock, ArrowRight, Bell, Building2, CalendarDays, CalendarPlus, ChevronDown, ChevronUp, ClipboardList, Eye, FileText, Flag, Hash, Lock, MessageSquare, Paperclip, PoundSterling, Scale, Share2, Star, Swords, Tag, UserPlus, Users, X, Copy, BadgeCheck, ListChecks, ArrowUpRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { NoticeTag } from './notice-tag';
import { dual } from './dual-title';

// Illustrative sample notice for design review — replace with live notice data before launch.
const t = {
  title: 'Tender for the Provision of Hounslow Homecare Services and Carers Short Breaks',
  buyer: 'London Borough of Hounslow',
  value: '£1M', published: '2nd Nov 2026', deadline: '30th Nov 2026', daysLeft: 28, procedure: 'UK4',
  identifier: 'DINB32156', tbId: 'G211260201', noticeType: 'UK4 Tender Notice',
  description: "The London Borough of Hounslow is a diverse and growing community in west London, with residents speaking over 138 different languages. Our population's increasing and living longer and alongside rising levels of long-term conditions and dementias, demand for adult social care is both growing and becoming more complex. This contract is for the provision of home care services and carers' short breaks.",
  more: 'The service will support residents to live independently at home, give unpaid carers regular planned breaks and work closely with health partners across the borough. Providers will be expected to deliver person-centred, outcome-focused care.',
  timeline: [['Published', '2nd Nov 2026'], ['Deadline', '30th Nov 2026'], ['Contract Start', '19th Mar 2027'], ['Contract End', '6th Oct 2027']],
  regions: ['North West', 'South West', 'North East', 'East of England', 'Yorkshire and The Humber', 'London', 'South East', 'West Midlands', 'East Midlands', 'Wales', 'Scotland', 'Northern Ireland', 'Isle of Man', 'Channel Islands'],
  cpv: [['93000000', 'Other community, social and personal services']],
  keywords: ['community support services', 'social welfare provision', 'personal care services', 'public engagement programs'],
  address: 'Hounslow House, Bath Road, Hounslow, London, TW3 3EB',
  contact: { name: 'Suzie Shardlow', phone: '0208 583 2000', email: 'suzie.shardlow@hounslow.gov.uk' },
};
const sections = [['brief', 'Tender brief'], ['description', 'Description'], ['timeline', 'Timeline'], ['classification', 'Classification'], ['documents', 'Documents'], ['buyer', 'Buyer intelligence'], ['market', 'Competitors & similar'], ['activity', 'Team activity']] as const;
const stages = ['Market scan', 'Qualify', 'Bid / no bid', 'Writing', 'Submitted', 'Outcome'];

const Gate = createContext({ guest: true, ask: () => {} });
const useGate = () => useContext(Gate);

function Blur({ children }: { children: React.ReactNode }) {
  const { guest, ask } = useGate();
  if (!guest) return <>{children}</>;
  return <button type="button" onClick={ask} title="Sign up to unlock" className="inline-flex items-center gap-1 align-middle"><span aria-hidden className="select-none blur-[5px]">{children}</span><Lock size={11} className="text-muted-foreground" /></button>;
}
function Panel({ id, title, icon: Icon, children, className = '' }: { id: string; title?: string; icon?: typeof Bell; children: React.ReactNode; className?: string }) {
  return <section id={id} className={`scroll-mt-28 rounded-xl border border-border bg-card p-5 ${className}`}>
    {title && <header className="mb-3 flex items-center gap-2"><span className="grid size-7 place-items-center rounded-lg bg-accent text-primary">{Icon && <Icon size={15} />}</span><h2 className="text-[15px] font-semibold text-foreground">{title}</h2></header>}
    {children}
  </section>;
}
function Pill({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-foreground">{children}</span>;
}
function Meta({ icon: Icon, label, children }: { icon: typeof Bell; label: string; children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-1.5"><Icon size={14} className="text-primary" /><span className="text-muted-foreground">{label}:</span><span className="font-medium text-foreground">{children}</span></span>;
}
function SignupModal({ onClose }: { onClose: () => void }) {
  return <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4" onClick={onClose}><div role="dialog" aria-modal="true" aria-label="Unlock full tender details" className="relative w-full max-w-md rounded-2xl bg-card p-6 shadow-xl" onClick={e => e.stopPropagation()}>
    <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"><X size={18} /></button>
    <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary"><Lock size={20} /></span>
    <h2 className="mt-4 text-xl font-bold text-foreground">{dual('Unlock the full tender details')}</h2>
    <p className="mt-2 text-sm text-muted-foreground">Get contract values, buyer contacts, documents, competitors and pipeline tools for every UK tender.</p>
    <ul className="mt-4 grid gap-2 text-sm text-foreground">{['Full values and procurement contacts', 'Tender documents on request', 'Likely competitors and similar tenders', 'Save, assign, reminders and lifecycle tracking'].map(f => <li key={f} className="flex gap-2"><BadgeCheck size={16} className="text-primary" />{f}</li>)}</ul>
    <div className="mt-6 grid gap-2"><Button>Start 14-day free trial</Button><Button variant="outline">Sign in</Button></div>
  </div></div>;
}

function Activity() {
  const { guest, ask } = useGate();
  const [tab, setTab] = useState('Comments');
  const [text, setText] = useState('');
  const [items, setItems] = useState<string[]>([]);
  return <Panel id="activity">
    <div role="tablist" className="flex gap-1 border-b border-border">{['Comments', 'Tasks', 'Support'].map(x => <button key={x} role="tab" aria-selected={tab === x} onClick={() => setTab(x)} className={`border-b-2 px-3 py-2 text-sm font-medium ${tab === x ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>{x} ({x === 'Comments' ? items.length : 0})</button>)}</div>
    {tab === 'Comments' && items.length ? <ul className="grid gap-2 py-4">{items.map((c, i) => <li key={i} className="rounded-lg bg-muted/50 px-3 py-2 text-sm text-foreground">{c}</li>)}</ul> : <p className="py-5 text-center text-sm text-muted-foreground">No {tab.toLowerCase()} yet</p>}
    <div className="relative"><textarea value={text} onChange={e => setText(e.target.value)} onFocus={guest ? ask : undefined} placeholder={guest ? 'Sign in to comment and collaborate with your team' : 'Write comments'} rows={3} className="w-full resize-none rounded-lg border border-border bg-background p-3 pr-9 text-sm outline-none focus:border-primary" /><Paperclip size={15} className="absolute right-3 top-3 text-muted-foreground" /></div>
    <div className="mt-3 flex justify-end gap-2"><Button size="sm" onClick={() => { if (guest) return ask(); if (text.trim()) { setItems([...items, text.trim()]); setText(''); } }}>Comment</Button><Button size="sm" variant="outline" onClick={() => setText('')}>Reset</Button></div>
  </Panel>;
}

export function TenderDetails() {
  const [guest, setGuest] = useState(true);
  const [modal, setModal] = useState(false);
  const [documentPricing, setDocumentPricing] = useState(false);
  const documentRequestRef = useRef<HTMLButtonElement>(null);
  const [more, setMore] = useState(false);
  const [allRegions, setAllRegions] = useState(false);
  const [stage, setStage] = useState<number | null>(null);
  const [starred, setStarred] = useState(false);
  const [active, setActive] = useState<string>('brief');
  useEffect(() => {
    const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) setActive(e.target.id); }, { rootMargin: '-110px 0px -60% 0px' });
    for (const [id] of sections) { const el = document.getElementById(id); if (el) io.observe(el); }
    return () => io.disconnect();
  }, []);
  const ask = () => setModal(true);
  const g = (fn?: () => void) => () => (guest ? ask() : fn?.());
  const regions = allRegions ? t.regions : t.regions.slice(0, 5);

  return <Gate.Provider value={{ guest, ask }}><div id="top" className="bg-muted/40 pb-20">
    {guest && <div className="border-b border-border bg-accent"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-2.5 text-sm"><Eye size={15} className="text-primary" /><span className="text-foreground">You're previewing a public tender — values, contacts and bid tools are locked.</span><div className="ml-auto flex gap-2"><Button size="sm" variant="outline" onClick={ask}>Sign in</Button><Button size="sm" onClick={ask}>Get full access</Button></div></div></div>}

    <div className="border-b border-border bg-background"><div className="mx-auto max-w-7xl px-5 py-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2"><NoticeTag>Tender</NoticeTag><NoticeTag>Open</NoticeTag><span className="inline-flex items-center gap-1 text-xs font-semibold text-destructive"><AlarmClock size={13} /> Closing in {t.daysLeft} days</span></div>
        <button type="button" onClick={() => setGuest(v => !v)} aria-pressed={!guest} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground shadow-sm hover:shadow">
          <span className={`relative h-4.5 w-8 rounded-full transition-colors ${guest ? 'bg-muted' : 'bg-primary'}`}><span className={`absolute top-0.5 size-3.5 rounded-full bg-card shadow transition-all ${guest ? 'left-0.5' : 'left-[16px]'}`} /></span>
          Subscribed user view
        </button>
      </div>
      <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">{dual(t.title)}</h1>
      <div className="mt-4 flex items-center gap-3">
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg border border-primary/15 bg-accent text-primary"><Building2 size={19} /></span>
        <div className="min-w-0">
          <Link to="/buyers/hampshire-and-isle-of-wight-constabulary" className="font-semibold text-primary underline-offset-4 hover:underline">{t.buyer}</Link>
          <p className="mt-0.5 text-xs text-muted-foreground">Contracting authority</p>
        </div>
      </div>
      <dl aria-label="Key tender details" className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <div className="min-w-0 rounded-xl border border-border bg-muted/40 p-3.5">
          <dt className="flex items-center gap-2 text-xs text-muted-foreground"><PoundSterling size={15} className="shrink-0 text-primary" />Contract value</dt>
          <dd className="mt-2 text-lg font-semibold text-foreground"><Blur>{t.value}</Blur></dd>
        </div>
        <div className="min-w-0 rounded-xl border border-border bg-muted/40 p-3.5">
          <dt className="flex items-center gap-2 text-xs text-muted-foreground"><AlarmClock size={15} className="shrink-0 text-primary" />Deadline</dt>
          <dd className="mt-2 text-sm font-semibold text-foreground">{t.deadline}<span className="mt-1 block text-xs font-medium text-destructive">{t.daysLeft} days left</span></dd>
        </div>
        <div className="min-w-0 rounded-xl border border-border bg-muted/40 p-3.5">
          <dt className="flex items-center gap-2 text-xs text-muted-foreground"><Scale size={15} className="shrink-0 text-primary" />Procedure</dt>
          <dd className="mt-2 text-lg font-semibold text-foreground">{t.procedure}</dd>
        </div>
        <div className="min-w-0 rounded-xl border border-border bg-accent/50 p-3.5">
          <dt className="flex items-center gap-2 text-xs text-muted-foreground"><Users size={15} className="shrink-0 text-primary" />SME suitability</dt>
          <dd className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-primary"><BadgeCheck size={16} className="mt-0.5 shrink-0" />Suitable for SMEs</dd>
        </div>
      </dl>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-3 text-xs">
        <Meta icon={CalendarDays} label="Published">{t.published}</Meta>
        <Meta icon={Hash} label="Tender identifier">{t.identifier}</Meta>
        <Meta icon={Copy} label="Tenderbase ID">{t.tbId}</Meta>
        <Meta icon={FileText} label="Notice type">{t.noticeType}</Meta>
      </div>
    </div></div>

    <div className="mx-auto grid max-w-7xl grid-cols-[112px_minmax(0,1fr)] gap-3 px-3 pt-6 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-5 sm:px-5 lg:grid-cols-[170px_minmax(0,1fr)_280px] xl:grid-cols-[190px_minmax(0,1fr)_290px]">
      <nav aria-label="On this page" className="sticky top-[100px] max-h-[calc(100dvh-120px)] min-w-0 self-start overflow-y-auto pr-1 [scrollbar-width:thin]">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">On this page</p>
        <ul className="grid border-l border-border">{sections.map(([id, label]) => <li key={id}>
          <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`-ml-px block border-l-2 py-2 pl-2 text-xs font-medium transition-colors sm:pl-3 sm:text-sm ${active === id ? 'border-primary bg-accent text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>{label}</a>
        </li>)}</ul>
        <a href="#top" className="mt-4 inline-block text-xs font-medium text-primary">↑ Back to top</a>
      </nav>

      <div className="grid min-w-0 content-start gap-5">
        <div id="support" className="grid gap-3 xl:grid-cols-2">
          <button ref={documentRequestRef} type="button" onClick={() => setDocumentPricing(true)} className="flex items-center gap-4 rounded-xl border border-[var(--notice-blue)]/30 bg-[color-mix(in_oklab,var(--notice-blue)_8%,var(--card))] p-4 text-left transition-shadow hover:shadow-md">
            <div className="flex-1"><p className="flex items-center gap-2 font-semibold text-[var(--notice-blue)]"><FileText size={16} className="shrink-0" /> Request tender documents</p><span className="mt-2 inline-flex rounded-full border border-[var(--notice-blue)]/25 bg-card px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--notice-blue)]">Add-On</span><p className="mt-1 text-xs text-muted-foreground">Save your time. Just request and we will send you the additional documents to third parties for the best possible quote.</p></div>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--notice-blue)] text-primary-foreground"><ArrowRight size={15} /></span>
          </button>
          <button type="button" onClick={ask} className="flex items-center gap-4 rounded-xl border border-[var(--notice-tender)]/30 bg-[color-mix(in_oklab,var(--notice-tender)_8%,var(--card))] p-4 text-left transition-shadow hover:shadow-md">
            <div className="flex-1"><p className="flex items-center gap-2 font-semibold text-[var(--notice-tender)]"><ClipboardList size={16} /> Request for bid service</p><p className="mt-1 text-xs text-muted-foreground">Save your time. Just request and we will arrange under unlimited available documents to bid writer for the best possible quote.</p></div>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--notice-tender)] text-primary-foreground"><ArrowRight size={15} /></span>
          </button>
        </div>
        <Panel id="brief" title="Tender brief" icon={BadgeCheck}>
          <p className="text-sm leading-relaxed text-foreground">{t.buyer} is inviting bids for home care services and carers' short breaks. Bids close on {t.deadline}, and the contract is due to run from {t.timeline[2]?.[1]} to {t.timeline[3]?.[1]}.</p>
          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg bg-muted/50 p-3"><dt className="text-xs text-muted-foreground">Contract value</dt><dd className="mt-1 text-sm font-semibold text-foreground"><Blur>{t.value}</Blur></dd></div>
            <div className="rounded-lg bg-muted/50 p-3"><dt className="text-xs text-muted-foreground">Deadline</dt><dd className="mt-1 text-sm font-semibold text-destructive">in {t.daysLeft} days</dd></div>
            <div className="rounded-lg bg-muted/50 p-3"><dt className="text-xs text-muted-foreground">Procedure</dt><dd className="mt-1 text-sm font-semibold text-foreground">{t.procedure}</dd></div>
            <div className="rounded-lg bg-muted/50 p-3"><dt className="text-xs text-muted-foreground">Suitable for</dt><dd className="mt-1 text-sm font-semibold text-foreground">SMEs</dd></div>
          </dl>
        </Panel>

        <Panel id="description" title="Description" icon={FileText}>
          <p className="text-sm leading-relaxed text-foreground">{t.description}{more && <> {t.more}</>}</p>
          <button onClick={() => setMore(v => !v)} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary">{more ? 'Show less' : 'Show more'} {more ? <ChevronUp size={14} /> : <ChevronDown size={14} />}</button>
        </Panel>

        <Panel id="timeline" title="Procurement timeline" icon={CalendarDays}>
          <ol className="relative grid grid-cols-4 pt-2 text-center">
            <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[15px] h-0.5 bg-border" />
            <span aria-hidden className="absolute left-[12.5%] top-[15px] h-0.5 w-[25%] bg-primary" />
            {t.timeline.map(([k, v], i) => <li key={k} className="relative grid justify-items-center gap-1">
              <span className={`relative size-3.5 rounded-full border-2 ${i === 0 ? 'border-primary bg-primary ring-4 ring-primary/20' : i === 1 ? 'border-primary bg-card' : 'border-border bg-card'}`} />
              <span className="mt-1 text-xs font-semibold text-foreground sm:text-sm">{k}</span>
              <span className="text-xs text-muted-foreground">{v}</span>
              {i === 1 && <span className="text-xs font-medium text-destructive">in {t.daysLeft} days</span>}
            </li>)}
          </ol>
        </Panel>

        <Panel id="classification" title="Classification" icon={Tag}>
          <p className="mb-2 text-xs font-medium text-muted-foreground">Regions</p>
          <div className="flex flex-wrap gap-2">{regions.map(r => <Pill key={r}>{r}</Pill>)}<button onClick={() => setAllRegions(v => !v)} className="text-xs font-medium text-primary">{allRegions ? 'Show less' : `+${t.regions.length - 5} more`}</button></div>
          <p className="mb-2 mt-4 text-xs font-medium text-muted-foreground">CPV codes</p>
          {t.cpv.map(([c, n]) => <div key={c} className="flex flex-wrap items-center gap-3 text-sm"><span className="rounded-md bg-accent px-2 py-0.5 font-mono text-xs font-semibold text-primary">{c}</span><span className="text-foreground">{n}</span></div>)}
          <p className="mb-2 mt-4 text-xs font-medium text-muted-foreground">Keywords</p>
          <div className="flex flex-wrap gap-2">{t.keywords.map(k => <Pill key={k}>{k}</Pill>)}</div>
        </Panel>

        <Panel id="documents" title="Tender documents" icon={Paperclip}>
          <p className="text-sm text-foreground">No tender documents are available yet.</p>
          <p className="text-sm text-muted-foreground">Want to add your own files to this tender?</p>
          <button onClick={g()} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary underline underline-offset-2">{guest && <Lock size={12} />}Click here to add attachments</button>
        </Panel>

        <Panel id="buyer" title="Buyer intelligence" icon={Building2}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><p className="font-semibold text-foreground">Buyer information</p><p className="mt-1 text-sm text-foreground">{t.buyer}</p><p className="text-sm text-muted-foreground">{t.address}</p></div>
            <div><p className="font-semibold text-foreground">Procurement contact</p>
              <dl className="mt-1 grid grid-cols-[64px_1fr] gap-y-1 text-sm"><dt className="text-muted-foreground">Name</dt><dd className="text-foreground">{t.contact.name}</dd><dt className="text-muted-foreground">Phone</dt><dd className="text-foreground"><Blur>{t.contact.phone}</Blur></dd><dt className="text-muted-foreground">Email</dt><dd className="break-all text-foreground"><Blur>{t.contact.email}</Blur></dd></dl></div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 sm:grid-cols-4">{[['Previous contracts', 'Similar contracts awarded by this buyer'], ['Buyer behaviour', 'Understand their procurement patterns'], ['Upcoming pipeline', 'See future opportunities'], ['Decision makers', 'Identify key decision makers']].map(([k, v]) => <button key={k} type="button" onClick={g()} className="self-start rounded-lg p-2 text-left hover:bg-muted/60"><p className="flex items-center gap-1 text-sm font-semibold text-foreground">{k}{guest && <Lock size={11} className="text-muted-foreground" />}</p><p className="mt-0.5 text-xs text-muted-foreground">{v}</p></button>)}</div>
          <div className="mt-4 flex flex-wrap justify-end gap-2"><Button size="sm" variant="outline" className="text-primary" asChild><a href="https://tenderbase.co.uk/beta/analytics/buyers" target="_blank" rel="noreferrer">Explore buyer intelligence <ArrowUpRight size={14} /></a></Button><Button size="sm" variant="outline" className="text-primary" asChild><Link to="/buyers/hampshire-and-isle-of-wight-constabulary">View buyer profile <ArrowUpRight size={14} /></Link></Button></div>
        </Panel>

        <Panel id="market" title="Competitors & similar tenders" icon={Swords}>
          <div className="grid gap-3 sm:grid-cols-2">{[{ k: 'Possible bidding competitors', d: 'Explore potential competitors who may bid on this tender.', l: 'View competitors', i: Swords }, { k: 'Similar tenders', d: 'Explore similar tenders that match your business profile.', l: 'View similar tenders', i: MessageSquare }].map(({ k, d, l, i: I }) => <div key={k} className="rounded-lg bg-muted/50 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground"><I size={15} className="text-primary" />{k}</p>
            <p className="mt-2 text-xs text-muted-foreground">{d}</p>
            <button type="button" onClick={g()} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary underline underline-offset-2">{guest && <Lock size={12} />}{l} <ArrowRight size={14} /></button>
          </div>)}</div>
        </Panel>

        <Activity />
      </div>

      <aside className="col-span-2 grid content-start gap-5 lg:sticky lg:top-[100px] lg:col-span-1 lg:max-h-[calc(100dvh-120px)] lg:self-start lg:overflow-y-auto lg:pr-1 [scrollbar-width:thin]">
        <div className="grid grid-cols-4 overflow-hidden rounded-xl border border-border bg-card">{[
          { l: 'Report', i: Flag, on: g() },
          { l: starred ? 'Shortlisted' : 'Shortlist', i: Star, on: g(() => setStarred(v => !v)) },
          { l: 'Add to calendar', i: CalendarPlus, on: g() },
          { l: 'Share', i: Share2, on: () => navigator.clipboard?.writeText(location.href) },
        ].map(({ l, i: I, on }) => <button key={l} type="button" onClick={on} className="grid justify-items-center gap-1.5 border-r border-border px-1 py-3 text-center text-xs font-medium text-foreground last:border-0 hover:bg-muted/60"><I size={18} className={l === 'Shortlisted' ? 'fill-[var(--notice-tender)] text-[var(--notice-tender)]' : l.startsWith('Short') ? 'text-[var(--notice-tender)]' : 'text-primary'} />{l}</button>)}</div>

        <section className="rounded-xl border border-border bg-card">
          {[{ l: 'Save to', i: Bell, chev: true }, { l: 'Assign to', i: UserPlus }, { l: 'Set reminder', i: AlarmClock }, { l: 'Create task', i: ListChecks }].map(({ l, i: I, chev }) => <button key={l} type="button" onClick={g()} className="flex w-full items-center gap-3 border-b border-border px-4 py-3 text-left text-sm font-medium text-foreground hover:bg-muted/60"><I size={16} className="text-primary" />{l}<span className="ml-auto text-muted-foreground">{guest ? <Lock size={13} /> : chev ? <ChevronDown size={15} /> : null}</span></button>)}
          <div className="p-4">
            <p className="flex items-center gap-3 text-sm font-medium text-foreground"><ClipboardList size={16} className="text-primary" /> Set tender lifecycle</p>
            <div className="mt-3 flex justify-between text-xs"><span className="text-muted-foreground">{stage === null ? 'No stage set' : stages[stage]}</span><span className="font-medium text-foreground">{stage === null ? 'Not started' : `Step ${stage + 1} of ${stages.length}`}</span></div>
            <div className="mt-2 h-1.5 rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${stage === null ? 0 : ((stage + 1) / stages.length) * 100}%` }} /></div>
            <Button className="mt-3 w-full rounded-full" onClick={g(() => setStage(s => (s === null ? 0 : Math.min(s + 1, stages.length - 1))))}>{guest && <Lock size={14} />}{stage === null ? 'Start at Market scan' : stage < stages.length - 1 ? `Move to ${stages[stage + 1]}` : 'Lifecycle complete'} <ArrowRight size={14} /></Button>
            <details className="mt-3 text-sm"><summary className="cursor-pointer font-medium text-primary">View all stages</summary><ol className="mt-2 grid gap-1 text-xs text-muted-foreground">{stages.map((s, i) => <li key={s} className={stage !== null && i <= stage ? 'font-semibold text-primary' : ''}>{i + 1}. {s}</li>)}</ol></details>
          </div>
        </section>


      </aside>
    </div>
    <Dialog open={documentPricing} onOpenChange={setDocumentPricing}>
      <DialogContent onCloseAutoFocus={event => { event.preventDefault(); documentRequestRef.current?.focus(); }} className="max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] overflow-y-auto rounded-2xl border-border bg-card">
        <DialogHeader>
          <span className="mb-2 grid size-11 place-items-center rounded-xl bg-accent text-primary"><FileText size={21} /></span>
          <DialogTitle>Document request bundle</DialogTitle>
          <DialogDescription>Extra support to source available documents for your selected tenders.</DialogDescription>
        </DialogHeader>
        <div className="rounded-xl border border-primary/20 bg-accent/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Add-On service</p>
          <p className="mt-2 text-3xl font-bold text-foreground">£10<span className="ml-1 text-sm font-normal text-muted-foreground">per bundle</span></p>
          <p className="mt-2 text-sm font-semibold text-foreground">1 bundle includes 5 document requests.</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">We source the available ITT, RFP, RFQ, PQQ and SQ documents for your selected tenders.</p>
        </div>
        <p className="text-xs text-muted-foreground">Document availability depends on the notice. Bid writing is a separate service.</p>
        <Button variant="outline" asChild><Link to="/pricing">View plans and add-ons <ArrowRight size={15} /></Link></Button>
      </DialogContent>
    </Dialog>
    {modal && <SignupModal onClose={() => setModal(false)} />}
  </div></Gate.Provider>;
}
