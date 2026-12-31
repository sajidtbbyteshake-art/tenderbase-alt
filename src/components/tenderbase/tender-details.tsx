import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AlarmClock, ArrowRight, Bell, Building2, CalendarDays, CalendarPlus, ChevronDown, ChevronUp, ClipboardList, Eye, FileText, Flag, Hash, Lock, MessageSquare, Paperclip, PoundSterling, Scale, Share2, Star, Swords, Tag, UserPlus, Users, Copy, ListChecks, ArrowUpRight, Plus, Mail, Sparkles, History } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { NoticeTag } from './notice-tag';
import './tender-details.css';
import { TenderCompetitors } from './tender-competitors';
import { dual } from './dual-title';
import { awardShare, buyerAboutTemplates, buyerSample, contractHistory, fillTemplate, isAwardedStage, locationSlug, keyPointTemplates, moreBuyerTenders, relatedTerms, showTenderSection, similarTenderExamples, summaryStages, summaryTemplates, tenderAwardExamples, type SummaryStage } from './tender-story-data';

// Illustrative sample notice for design review — replace with live notice data before launch.
const t = {
  title: 'Tender for the Provision of Hounslow Homecare Services and Carers Short Breaks',
  buyer: 'London Borough of Hounslow',
  value: '£1M', published: '2nd Nov 2026', deadline: '30th Nov 2026', daysLeft: 28, procedure: 'UK4', today: '2nd Nov 2026', sector: 'Health & Social Care',
  identifier: 'DINB32156', tbId: 'G211260201', noticeType: 'UK4 Tender Notice',
  description: "The London Borough of Hounslow is a diverse and growing community in west London, with residents speaking over 138 different languages. Our population's increasing and living longer and alongside rising levels of long-term conditions and dementias, demand for adult social care is both growing and becoming more complex. This contract is for the provision of home care services and carers' short breaks.",
  more: 'The service will support residents to live independently at home, give unpaid carers regular planned breaks and work closely with health partners across the borough. Providers will be expected to deliver person-centred, outcome-focused care.',
  timeline: [['Published', '2nd Nov 2026'], ['Deadline', '30th Nov 2026'], ['Contract Start', '19th Mar 2027'], ['Contract End', '6th Oct 2027']],
  regions: ['North West', 'South West', 'North East', 'East of England', 'Yorkshire and The Humber', 'London', 'South East', 'West Midlands', 'East Midlands', 'Wales', 'Scotland', 'Northern Ireland', 'Isle of Man', 'Channel Islands'],
  // Illustrative scope split for visual review, not buyer-supplied allocations.
  cpv: [
    { code: '93000000', name: 'Other community, social and personal services', share: 60 },
    { code: '85312000', name: 'Social work services without accommodation', share: 25 },
    { code: '98513310', name: 'Home-help services', share: 15 },
  ],
  keywords: ['community support services', 'social welfare provision', 'personal care services', 'public engagement programs'],
  // Visual-reference examples only; live notices supply their own criteria and wording.
  evaluation: {
    criteria: [
      { name: 'Price', type: 'Price', weight: 40, colour: 'var(--notice-tender)' },
      { name: 'Service quality', type: 'Quality', weight: 40, colour: 'var(--primary)' },
      { name: 'Social value', type: 'Quality', weight: 20, colour: 'var(--notice-violet)' },
    ],
    heading: 'Price Per Quality Point (PPQP)',
    description: 'Tenders will be evaluated using Price Per Quality Point (PPQP) to identify the Most Advantageous Tender. Technical quality accounts for 90% and social value for 10% of the total quality score. Each tender’s total evaluated contract price is divided by its total weighted quality score. The compliant tender with the lowest PPQP ranks highest, subject to the published minimum quality thresholds and maximum price limits. Price and quality are assessed together rather than through a conventional percentage-based price/quality split.',
  },
  address: 'Hounslow House, Bath Road, Hounslow, London, TW3 3EB',
  contact: { name: 'Suzie Shardlow', phone: '0208 583 2000', email: 'suzie.shardlow@hounslow.gov.uk' },
};
const sections = [['brief', 'Tender summary'], ['scoring', 'Award/Evaluation criteria'], ['description', 'Description'], ['timeline', 'Procurement timeline'], ['classification', 'Classification & CPV'], ['documents', 'Documents'], ['buyer', 'Buyer intelligence'], ['similar', 'Similar tenders'], ['competitors', 'Possible competitors'], ['activity', 'Team activity'], ['workspace', 'Bid Tracker & Actions']] as const;
const stages = ['Market scan', 'Qualify', 'Bid / no bid', 'Writing', 'Submitted', 'Outcome'];

const Gate = createContext({ guest: true, ask: () => {} });
const useGate = () => useContext(Gate);
function Hint({ text, children }: { text: string; children: React.ReactNode }) {
  return <TooltipProvider delayDuration={200}><Tooltip><TooltipTrigger asChild>{children}</TooltipTrigger><TooltipContent className="max-w-60 border border-border bg-popover text-popover-foreground">{text}</TooltipContent></Tooltip></TooltipProvider>;
}

function Blur({ children }: { children: React.ReactNode }) {
  const { guest, ask } = useGate();
  if (!guest) return <>{children}</>;
  return <button type="button" onClick={ask} title="Sign up to unlock" className="inline-flex items-center gap-1 align-middle"><span aria-hidden className="select-none blur-[5px]">{children}</span><Lock size={11} className="text-muted-foreground" /></button>;
}
function iconTone(icon?: typeof Bell) {
  if (icon === Sparkles || icon === UserPlus || icon === ClipboardList || icon === Tag) return 'violet';
  if (icon === Scale || icon === AlarmClock || icon === ListChecks) return 'tender';
  if (icon === CalendarDays || icon === CalendarPlus || icon === Bell || icon === FileText) return 'blue';
  if (icon === Paperclip || icon === Eye || icon === Swords) return 'red';
  return 'teal';
}
function Panel({ id, title, icon: Icon, children, action, className = '' }: { id: string; title?: string; icon?: typeof Bell; children: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return <section id={id} className={`min-w-0 scroll-mt-28 rounded-xl border border-border bg-card p-3 break-words sm:p-5 ${className}`}>
    {title && <header className="mb-3 flex flex-wrap items-center gap-2"><span data-tone={iconTone(Icon)} className="td-icon-tile grid size-7 place-items-center rounded-lg">{Icon && <Icon size={15} />}</span><h2 className="text-[15px] font-semibold text-foreground">{title}</h2>{action && <div className="ml-auto">{action}</div>}</header>}
    {children}
  </section>;
}
function Pill({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-foreground">{children}</span>;
}
const pillLink = 'rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-primary underline-offset-2 hover:bg-accent hover:underline';
function Meta({ icon: Icon, label, children }: { icon: typeof Bell; label: string; children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-1.5"><Icon size={14} className="text-primary" /><span className="font-semibold text-foreground">{label}:</span><span className="text-muted-foreground">{children}</span></span>;
}
// Internal review styling: plain text is the fixed template, bold teal marks a notice variable.
function Templated({ template, vars }: { template: string; vars: Record<string, string> }) {
  return <>{fillTemplate(template, vars).map((seg, i) => seg.variable ? <strong key={i} data-variable={seg.key} className="font-semibold text-primary">{seg.key === 'value' ? <Blur>{seg.text}</Blur> : seg.text}</strong> : <span key={i}>{seg.text}</span>)}</>;
}
function TemplateKey() {
  return <p className="mt-3 text-[11px] text-muted-foreground">Internal key: plain text = fixed template · <strong className="font-semibold text-primary">bold teal</strong> = variable filled from the notice.</p>;
}
const planFeatures = [
  { i: Bell, l: 'Save to a pipeline or shortlist' }, { i: UserPlus, l: 'Assign it to a colleague' }, { i: AlarmClock, l: 'Set reminders before the deadline' },
  { i: ListChecks, l: 'Create tasks for your bid team' }, { i: ClipboardList, l: 'Track every lifecycle stage' }, { i: Eye, l: 'See values and buyer contacts' },
  { i: FileText, l: 'Document requests · paid add-on' },
];
function PlanBenefits({ modal = false }: { modal?: boolean }) {
  return <>
    <div className={modal ? 'px-6 pb-5 pt-7 sm:px-7' : ''}>
      <p className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide ${modal ? 'rounded-full bg-muted px-2.5 py-1 text-muted-foreground' : 'text-primary'}`}><Lock size={12} />Included with a plan</p>
      <h3 className={modal ? 'mt-3 max-w-96 text-2xl font-semibold leading-tight tracking-tight text-foreground' : 'mt-2 text-[15px] font-semibold leading-snug text-foreground'}>Work this tender with your team</h3>
    </div>
    <ul className={modal ? 'mx-6 mb-6 grid gap-x-5 gap-y-4 border-t border-border pt-5 text-[13px] leading-relaxed text-foreground sm:mx-7 sm:grid-cols-2' : 'mt-3 grid gap-2.5 text-sm text-foreground'}>{planFeatures.map(({ i: I, l }) => <li key={l} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2.5">{modal ? <span data-tone={iconTone(I)} className="td-icon-tile grid size-8 shrink-0 place-items-center rounded-lg"><I size={15} /></span> : <I size={15} data-tone={iconTone(I)} className="td-icon mt-0.5 text-primary" />}<span className={modal ? 'self-center' : ''}>{l}</span></li>)}</ul>
    <div className={modal ? 'flex flex-col gap-3 border-t border-border bg-muted/40 px-6 py-5 sm:flex-row sm:items-center sm:px-7' : ''}>
      <Button className={`td-orange ${modal ? 'h-11 flex-1 gap-2' : 'mt-4 w-full'}`} asChild><Link to="/pricing">Start 14-day free trial{modal && <ArrowRight size={16} />}</Link></Button>
      <Link to="/pricing" className={modal ? 'rounded-lg border border-border bg-card px-5 py-3 text-center text-xs font-semibold text-foreground transition-colors hover:bg-accent' : 'mt-2 block text-center text-xs font-medium text-primary underline underline-offset-2'}>View plans</Link>
    </div>
  </>;
}
function SignupModal({ onClose }: { onClose: () => void }) {
  return <Dialog open onOpenChange={open => { if (!open) onClose(); }}><DialogContent className="max-h-[calc(100dvh-32px)] gap-0 overflow-y-auto rounded-2xl border-border bg-card p-0 sm:max-w-[560px]">
    <DialogHeader className="sr-only"><DialogTitle>Included with a plan</DialogTitle><DialogDescription>Plan benefits for working this tender with your team.</DialogDescription></DialogHeader>
    <PlanBenefits modal />
  </DialogContent></Dialog>;
}

function Activity() {
  const { guest, ask } = useGate();
  const [tab, setTab] = useState('Comments');
  const [text, setText] = useState('');
  const [items, setItems] = useState<string[]>([]);
  return <Panel id="activity">
    <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-border">{['Comments', 'Tasks', 'Support'].map(x => <button key={x} role="tab" aria-selected={tab === x} onClick={() => setTab(x)} className={`shrink-0 border-b-2 px-3 py-2 text-sm font-medium ${tab === x ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>{x} ({x === 'Comments' ? items.length : 0})</button>)}</div>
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
  const [more, setMore] = useState(true);
  const [summaryStage, setSummaryStage] = useState<SummaryStage>('Open');
  const awarded = isAwardedStage(summaryStage);
  const [criteriaStated, setCriteriaStated] = useState(true);
  const [allRegions, setAllRegions] = useState(false);
  const [stage, setStage] = useState<number | null>(null);
  const [notPursuing, setNotPursuing] = useState(false);
  const [keyPoints, setKeyPoints] = useState(false);
  const [starred, setStarred] = useState(false);
  const [active, setActive] = useState<string>('brief');
  useEffect(() => {
    const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) setActive(e.target.id); }, { rootMargin: '-110px 0px -60% 0px' });
    for (const [id] of sections) { const el = document.getElementById(id); if (el) io.observe(el); }
    return () => io.disconnect();
  }, [guest, awarded]);
  const ask = () => setModal(true);
  const g = (fn?: () => void) => () => (guest ? ask() : fn?.());
  const regions = allRegions ? t.regions : t.regions.slice(0, 5);
  const mainCpv = t.cpv[0];
  const vars: Record<string, string> = {
    buyer: t.buyer, subject: 'home care services and carers’ short breaks', location: 'Hounslow, London', value: t.value,
    start: t.timeline[2]?.[1] ?? 'Not stated', end: t.timeline[3]?.[1] ?? 'Not stated', noticeType: t.noticeType, procedure: t.procedure, deadline: t.deadline,
    sme: 'marked suitable for SMEs', sector: t.sector, cpv: mainCpv ? `${mainCpv.code} (${mainCpv.name})` : 'Not stated',
    lots: 'not divided into lots', duration: 'about 7 months', extension: 'not stated', portal: 'the buyer’s e-tendering portal',
    published: t.published, criteria: 'quality and price', weighting: 'not stated in the notice', vcse: 'not stated', regime: 'the Procurement Act 2023',
    awardedValue: tenderAwardExamples[0]?.value ?? 'Not stated', supplierCount: String(tenderAwardExamples.length),
  };
  const buyerVars: Record<string, string> = { ...buyerSample, buyer: t.buyer, awards: String(buyerSample.awards), smeAwards: String(buyerSample.smeAwards) };
  const smeShare = awardShare(buyerSample.smeAwards, buyerSample.awards);
  const timelineSteps = [...t.timeline.slice(0, 1), ['Today', t.today], ...t.timeline.slice(1), ['Extended Date', 'Not stated']];

  return <Gate.Provider value={{ guest, ask }}><div id="top" className="td-page pb-20">

    <div className="border-b border-border bg-background"><div className="mx-auto max-w-7xl px-5 py-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2"><NoticeTag>Tender</NoticeTag><NoticeTag>Open</NoticeTag><span className="inline-flex items-center gap-1 text-xs font-semibold text-destructive"><AlarmClock size={13} /> Closing in {t.daysLeft} days</span></div>
        <button type="button" onClick={() => setGuest(v => !v)} aria-pressed={!guest} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground shadow-sm hover:shadow">
          <span className={`relative h-4.5 w-8 rounded-full transition-colors ${guest ? 'bg-muted' : 'bg-primary'}`}><span className={`absolute top-0.5 size-3.5 rounded-full bg-card shadow transition-all ${guest ? 'left-0.5' : 'left-[16px]'}`} /></span>
          Subscribed user view
        </button>
      </div>
      <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">{dual(t.title)}</h1>
      <div className="mt-2 flex items-center gap-2">
        <Building2 size={18} className="shrink-0 text-primary" aria-hidden="true" />
        <span className="font-medium text-primary underline underline-offset-2">{t.buyer}</span>
      </div>
      <div aria-label="Key tender details" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs">
        <Meta icon={PoundSterling} label="Contract value"><Blur>{t.value}</Blur></Meta>
        <Meta icon={CalendarDays} label="Published">{t.published}</Meta>
        <Meta icon={AlarmClock} label="Deadline">{t.deadline} <span className="text-destructive">in {t.daysLeft} days</span></Meta>
        <Meta icon={Scale} label="Procedure">{t.procedure}</Meta>
        <Meta icon={Hash} label="Tender identifier">{t.identifier}</Meta>
        <Meta icon={Copy} label="Tenderbase ID">{t.tbId}</Meta>
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground"><Users size={14} className="text-primary" />Suitable for SME</span>
        <Meta icon={FileText} label="Notice type">{t.noticeType}</Meta>
      </div>
    </div></div>

    <div className="mx-auto grid max-w-7xl grid-cols-[112px_minmax(0,1fr)] gap-3 px-3 pt-6 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-5 sm:px-5 lg:grid-cols-[170px_minmax(0,1fr)_280px] xl:grid-cols-[190px_minmax(0,1fr)_290px]">
      <nav aria-label="On this page" className="sticky top-[100px] max-h-[calc(100dvh-120px)] min-w-0 self-start overflow-y-auto pr-1 [scrollbar-width:thin]">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">On this page</p>
        <ul className="grid border-l border-border">{sections.filter(([id]) => showTenderSection(id, guest)).map(([id, label]) => <li key={id}>
          <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`-ml-px block border-l-2 py-2 pl-2 text-xs font-medium transition-colors sm:pl-3 sm:text-sm ${active === id ? 'td-active' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>{id === 'competitors' && awarded ? 'Award information' : label}</a>
        </li>)}</ul>
        <a href="#top" className="mt-4 inline-block text-xs font-medium text-primary">↑ Back to top</a>
      </nav>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-5">
        <Panel id="brief" title="Tender summary" icon={Sparkles}>
          <div role="group" aria-label="Summary stage templates" className="mb-3 flex flex-wrap gap-1.5">{summaryStages.map(stage => <button key={stage} type="button" aria-pressed={summaryStage === stage} onClick={() => setSummaryStage(stage)} className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${summaryStage === stage ? 'td-active border-[var(--notice-tender)]' : 'border-border bg-muted/50 text-muted-foreground hover:text-foreground'}`}>{stage}</button>)}</div>
          <p className="mb-2 text-[11px] text-muted-foreground">Template preview · actual notice stage: Open</p>
          <p className="text-sm leading-relaxed text-foreground"><Templated template={summaryTemplates[summaryStage]} vars={vars} /></p>
          <button type="button" aria-expanded={keyPoints} aria-controls="summary-key-points" onClick={() => setKeyPoints(v => !v)} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">{keyPoints ? 'Hide key points' : 'Show key points'} {keyPoints ? <ChevronUp size={14} /> : <ChevronDown size={14} />}</button>
          <div id="summary-key-points" hidden={!keyPoints} className="mt-3 border-t border-border pt-3">
            <h3 className="text-sm font-semibold text-foreground">Key points</h3>
            <ul className="mt-2 grid gap-2 text-sm leading-relaxed text-foreground">{keyPointTemplates.map(tpl => <li key={tpl} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2"><span aria-hidden="true" className="mt-2 size-1.5 rounded-full bg-primary" /><span><Templated template={tpl} vars={vars} /></span></li>)}</ul>
          </div>
          <TemplateKey />
        </Panel>

        <Panel id="scoring" title="Award/Evaluation criteria" icon={Scale} action={<Hint text="Switch between weighted criteria and descriptive evaluation text."><button type="button" aria-pressed={criteriaStated} onClick={() => setCriteriaStated(v => !v)} className="rounded-full border border-border bg-muted/50 px-2 py-1 text-[10px] font-medium text-muted-foreground">Criteria stated · {criteriaStated ? 'On' : 'Off'}</button></Hint>}>
          {criteriaStated ? <>
            <div aria-label="Evaluation weighting" className="mb-3 flex h-2 overflow-hidden rounded-full gap-px">{t.evaluation.criteria.map(criterion => <span key={criterion.name} title={`${criterion.name}: ${criterion.weight}%`} style={{ flex: criterion.weight, background: criterion.colour }} />)}</div>
            <div className="grid gap-2 sm:grid-cols-2">{[...new Set(t.evaluation.criteria.map(criterion => criterion.type))].map(type => {
              const criteria = t.evaluation.criteria.filter(criterion => criterion.type === type);
              const colour = criteria[0]?.colour ?? 'var(--primary)';
              return <div key={type} className="rounded-lg border border-border bg-[var(--td-soft)] p-3">
                <div className="mb-2 flex items-center justify-between gap-2 border-b border-border pb-2"><h3 className="flex items-center gap-1.5 text-xs font-semibold text-foreground"><span aria-hidden="true" className="h-3 w-0.5 rounded-full" style={{ background: colour }} />{type === 'Price' ? 'Price / Cost' : type}</h3><span className="text-base font-semibold tabular-nums" style={{ color: colour }}>{criteria.reduce((total, criterion) => total + criterion.weight, 0)}%</span></div>
                <dl className="grid gap-2">{criteria.map(criterion => <div key={criterion.name}>
                  <div className="flex items-center justify-between gap-2 text-xs"><dt className="text-foreground">{criterion.name}</dt><dd className="font-semibold tabular-nums text-foreground">{criterion.weight}%</dd></div>
                  <div aria-hidden="true" className="mt-1 h-1 overflow-hidden rounded-full bg-border"><div className="h-full rounded-full" style={{ width: `${criterion.weight}%`, background: criterion.colour }} /></div>
                </div>)}</dl>
              </div>;
            })}</div>
          </> : <div className="rounded-lg border border-border bg-[var(--td-soft)] p-3">
            <h3 className="flex items-center gap-2 text-xs font-semibold text-foreground"><span aria-hidden="true" className="size-2 rounded-full bg-primary" />{t.evaluation.heading}</h3>
            <p className="mt-2 text-xs leading-relaxed text-foreground">{t.evaluation.description}</p>
            <p className="mt-2 rounded-md border border-border bg-card px-2 py-1.5 text-xs font-medium text-primary">PPQP = Evaluated contract price ÷ Weighted quality score</p>
          </div>}
        </Panel>

        <Panel id="description" title="Tender description" icon={FileText}>
          <p className="text-sm leading-relaxed text-foreground">{t.description}<span id="extended-description" hidden={!more}> {t.more}</span></p>
          <button aria-expanded={more} aria-controls="extended-description" onClick={() => setMore(v => !v)} className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary">{more ? 'Show less' : 'Show more'} {more ? <ChevronUp size={14} /> : <ChevronDown size={14} />}</button>
        </Panel>

        <Panel id="timeline" title="Procurement Timeline" icon={CalendarDays}>
          <div className="overflow-x-auto pb-2 [scrollbar-width:thin]" role="region" aria-label="Procurement milestones" tabIndex={0}>
            <ol className="grid min-w-[620px] grid-cols-6 pt-3">{timelineSteps.map(([label, date], i) => <li key={label} className="relative min-w-0 px-1 text-center">
              {i < timelineSteps.length - 1 && <span aria-hidden="true" className={`absolute left-1/2 top-[11px] h-px w-full ${i === 0 ? 'bg-primary' : 'bg-border'}`} />}
              <span aria-hidden="true" className={`relative mx-auto mb-2 block size-6 rounded-full border-2 ${i === 0 ? 'border-primary bg-primary' : label === 'Today' ? 'border-card bg-primary ring-3 ring-primary/25' : label === 'Deadline' ? 'border-primary bg-card' : 'border-border bg-card'}`} />
              {label === 'Today' ? <p><span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-primary">Today</span></p> : <p className="text-xs font-semibold text-foreground">{label}</p>}
              <p className="mt-1 text-xs text-muted-foreground">{date}</p>
              {label === 'Deadline' && <p className="mt-2 text-xs text-destructive">in {t.daysLeft} days</p>}
            </li>)}</ol>
          </div>
        </Panel>

        <Panel id="classification" title="Classification & CPV" icon={Tag}>
          <dl className="grid gap-3 text-xs">
            <div><dt className="mb-1.5 font-medium text-muted-foreground">Sector</dt><dd><Link to="/search-by-service" className={pillLink}>{t.sector}</Link></dd></div>
            <div><dt className="mb-1.5 font-medium text-muted-foreground">Regions</dt><dd className="flex flex-wrap items-center gap-1.5">{regions.map(r => { const slug = locationSlug(r); return slug ? <Link key={r} to="/locations/$slug" params={{ slug }} className={pillLink}>{r}</Link> : <Pill key={r}>{r}</Pill>; })}<button type="button" onClick={() => setAllRegions(v => !v)} className="font-medium text-primary">{allRegions ? 'Show less' : `+${t.regions.length - 5} more`}</button></dd></div>
            <div><dt className="mb-1.5 font-medium text-muted-foreground">CPV codes <span className="font-normal">· share of tender scope (illustrative)</span></dt><dd className="flex flex-wrap gap-1.5">{t.cpv.map(({ code, name, share }) => <Pill key={code}>{code} - {name} <strong className="ml-1 font-semibold tabular-nums text-primary">{share}%</strong></Pill>)}</dd></div>
            <div><dt className="mb-1.5 font-medium text-muted-foreground">Keywords</dt><dd className="flex flex-wrap gap-1.5">{t.keywords.map(k => <Pill key={k}>{k}</Pill>)}</dd></div>
            <div><dt className="mb-1.5 font-medium text-muted-foreground">Related terms <span className="font-normal">· opens tender search in a new window</span></dt><dd><ul className="flex flex-wrap gap-1.5">{relatedTerms.map(term => <li key={term}><Link to="/tender-search" search={{ q: term }} target="_blank" rel="noopener" className={pillLink}>{term}</Link></li>)}</ul></dd></div>
          </dl>
        </Panel>

        <section id="documents" className="@container min-w-0 scroll-mt-28 overflow-hidden rounded-xl border border-border bg-card">
          <div className="grid @md:grid-cols-[1.1fr_1fr]">
            <div className="min-w-0 p-3 sm:p-5">
              <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2"><span data-tone="red" className="td-icon-tile grid size-7 shrink-0 place-items-center rounded-lg"><Paperclip size={15} /></span><h2 className="text-[15px] font-semibold text-foreground">Tender attachments</h2></div>
                <Button type="button" size="sm" variant="outline" onClick={ask}><Plus size={14} />Add attachment</Button>
              </header>
              <div className="flex items-start gap-3">
                <ClipboardList size={30} aria-hidden="true" className="shrink-0 text-muted-foreground" />
                <div className="min-w-0 text-sm text-foreground">
                  <p className="font-semibold">No tender documents are available yet</p>
                  <p className="mt-2">Want to add your own files to this tender?</p>
                  <button type="button" onClick={ask} className="mt-3 text-left font-medium text-primary underline underline-offset-4">Click here to add attachments</button>
                </div>
              </div>
            </div>
            <div className="min-w-0 border-t border-border bg-[var(--td-soft)] p-3 @md:border-l @md:border-t-0 sm:p-5">
              <h3 className="text-[15px] font-semibold text-foreground">Save time. We can get the documents for you.</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Request them and we will send you the additional documents for this tender, where the buyer has published them.</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{['ITT', 'RFP', 'RFQ', 'PQQ', 'SQ'].map(tag => <span key={tag} className="rounded-md border border-border bg-card px-2 py-0.5 text-[11px] text-foreground">{tag}</span>)}</div>
              <Button type="button" onClick={() => setDocumentPricing(true)} className="mt-4 h-auto whitespace-normal text-left">Request tender documents <ArrowRight size={15} /></Button>
            </div>
          </div>
        </section>

        <Panel id="buyer" title="Buyer intelligence" icon={Building2}>
          <div className="mb-5 border-b border-border pb-5">
            <h3 className="font-semibold text-foreground">About {t.buyer}</h3>
            <div className="mt-2 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
              <div className="grid min-w-0 gap-1.5 text-sm leading-relaxed text-foreground">{buyerAboutTemplates.map(tpl => <p key={tpl}><Templated template={tpl} vars={buyerVars} /></p>)}</div>
              <div className="self-start rounded-lg bg-[var(--td-soft)] px-4 py-3 sm:w-40"><p className="text-xs font-medium text-muted-foreground">SME awards</p><p className="mt-1 text-2xl font-bold tabular-nums text-primary">{smeShare === null ? 'N/A' : `${smeShare}%`}</p><p className="mt-1 text-xs text-muted-foreground">{buyerSample.smeAwards} of {buyerSample.awards} awarded contracts</p></div>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div><p className="font-semibold text-foreground">Buyer information</p><p className="mt-1 text-sm text-foreground">{t.buyer}</p><p className="text-sm text-muted-foreground">{t.address}</p></div>
            <div><p className="font-semibold text-foreground">Procurement contact</p>
              <dl className="mt-1 grid grid-cols-[64px_minmax(0,1fr)] gap-y-1 text-sm"><dt className="text-muted-foreground">Name</dt><dd className="text-foreground">{t.contact.name}<span className="block text-xs text-muted-foreground">Named notice contact</span></dd><dt className="text-muted-foreground">Phone</dt><dd className="text-foreground"><Blur>{t.contact.phone}</Blur></dd><dt className="text-muted-foreground">Email</dt><dd className="break-all text-foreground"><Blur>{t.contact.email}</Blur></dd></dl></div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 sm:grid-cols-4">{[['Previous contracts', 'Similar contracts awarded by this buyer'], ['Buyer behaviour', 'Understand their procurement patterns'], ['Upcoming pipeline', 'See future opportunities'], ['Decision makers', 'Identify key decision makers']].map(([k, v]) => <button key={k} type="button" onClick={g()} className="self-start rounded-lg p-2 text-left hover:bg-muted/60"><p className="flex items-center gap-1 text-sm font-semibold text-foreground">{k}{guest && <Lock size={11} className="text-muted-foreground" />}</p><p className="mt-0.5 text-xs text-muted-foreground">{v}</p></button>)}</div>
          <div className="mt-4 flex flex-wrap justify-end gap-2"><Button size="sm" variant="outline" className="text-primary" asChild><a href="https://tenderbase.co.uk/beta/analytics/buyers" target="_blank" rel="noreferrer">Explore buyer intelligence <ArrowUpRight size={14} /></a></Button><Button size="sm" variant="outline" className="text-primary" asChild><Link to="/buyer/tracker">Browse buyer profiles <ArrowUpRight size={14} /></Link></Button></div>
          <Link to="/services/market-insights/complete-buyer-intel" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">About Tenderbase buyer intelligence <ArrowRight size={12} /></Link>
          <div className="mt-5 border-t border-border pt-4">
            <h3 className="font-semibold text-foreground">More tenders from {t.buyer}</h3>
            <ul className="mt-2 grid gap-2">{moreBuyerTenders.map(row => <li key={row.title} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border px-3 py-2">
              <div className="min-w-0"><p className="truncate text-sm font-medium text-foreground">{row.title}</p><p className="mt-0.5 text-xs text-muted-foreground">{row.when} · {row.value}</p></div>
              <NoticeTag>{row.type}</NoticeTag>
            </li>)}</ul>
            <Link to="/buyer/tracker" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">Show all tenders from {t.buyer} <ArrowRight size={14} /></Link>
          </div>
        </Panel>

        <Panel id="similar" title="Similar tenders" icon={FileText}>
          <p className="mb-3 text-xs leading-relaxed text-muted-foreground">Illustrative examples from the directories, not live matches. Compare service scope and buyer before exploring further.</p>
          <ul aria-label="Similar tender examples" className="grid gap-2">{similarTenderExamples.map(row => <li key={row.title} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border px-3 py-2">
            <div className="min-w-0"><h3 title={row.title} className="truncate text-sm font-medium text-foreground">{row.title}</h3><p className="mt-0.5 truncate text-xs text-muted-foreground" title={`${row.buyer} · ${row.value}`}>{row.buyer} · {row.value}</p></div>
            <NoticeTag>{row.type}</NoticeTag>
          </li>)}</ul>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3"><Link to="/search-tenders" className="text-sm font-medium text-primary">Explore more tenders <ArrowRight size={14} className="inline" /></Link><a href="#competitors" className="inline-flex items-center gap-1 text-xs font-medium text-primary">{awarded ? <FileText size={14} /> : <Swords size={14} />}{awarded ? 'Award information' : 'Possible bidding competitors'}</a></div>
          <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-lg border border-border bg-[var(--td-soft)] p-3 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-card text-muted-foreground"><Mail size={15} /></span>
            <div className="min-w-0"><p className="text-sm font-semibold text-foreground">Get tenders like these by email</p><p className="mt-0.5 text-xs text-muted-foreground">Tell us what you do and where you work, and we’ll send new matching tenders to your inbox.</p></div>
            <Button size="sm" onClick={ask} className="td-orange col-span-2 sm:col-span-1">Set up email alerts <ArrowRight size={14} /></Button>
          </div>
        </Panel>

        {awarded ? <Panel id="competitors" title="Award information" icon={FileText}>
          <div className="mb-3 flex items-center justify-between gap-2"><h3 className="text-sm font-semibold text-foreground">Awarded suppliers <span className="ml-1 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{tenderAwardExamples.length}</span></h3><span className="text-[10px] text-muted-foreground">Illustrative award</span></div>
          <ul className="grid gap-2">{tenderAwardExamples.map(row => <li key={row.supplier} className="rounded-lg border border-border bg-muted/20 p-3">
            <div className="flex flex-wrap items-start justify-between gap-3"><div className="flex items-center gap-2.5"><span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-card text-primary"><Building2 size={17} /></span><div><h4 className="text-sm font-semibold text-foreground">{row.supplier}</h4><p className="mt-0.5 text-xs text-muted-foreground">Awarded date: {row.date}</p></div></div><div><p className="text-[11px] text-muted-foreground">Awarded value</p><p className="text-sm font-semibold text-primary">{row.value}</p></div></div>
            <details className="mt-3 border-t border-border pt-2"><summary className="cursor-pointer text-xs font-semibold text-primary">View details</summary><dl className="mt-2 grid gap-2 text-xs"><div><dt className="text-muted-foreground">Awarding buyer</dt><dd className="mt-0.5 text-foreground">{t.buyer}</dd></div><div><dt className="text-muted-foreground">Award scope</dt><dd className="mt-0.5 text-foreground">{row.scope}</dd></div><div><dt className="text-muted-foreground">Lot allocation</dt><dd className="mt-0.5 text-foreground">{row.lots}</dd></div></dl></details>
          </li>)}</ul>
        </Panel> : <TenderCompetitors guest={guest} onUnlock={ask} />}

        {!guest && <Activity />}

        <div id="support" className="grid gap-3 sm:grid-cols-2">
          <button ref={documentRequestRef} type="button" onClick={() => setDocumentPricing(true)} className="flex items-center gap-3 rounded-xl border border-[var(--notice-blue)]/30 bg-[color-mix(in_oklab,var(--notice-blue)_8%,var(--card))] px-4 py-3 text-left transition-shadow hover:shadow-md">
            <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-x-2 gap-y-1"><p className="flex items-center gap-2 font-semibold text-[var(--notice-blue)]"><FileText size={16} className="shrink-0" /> Request tender documents</p><span className="inline-flex shrink-0 rounded-full border border-[var(--notice-blue)]/25 bg-card px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--notice-blue)]">Add-On</span></div><p className="mt-1 text-xs text-muted-foreground">Need the supporting documents? Request help sourcing the available tender pack.</p></div>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--notice-blue)] text-primary-foreground"><ArrowRight size={15} /></span>
          </button>
          <button type="button" onClick={ask} className="flex items-center gap-3 rounded-xl border border-[var(--notice-tender)]/30 bg-[color-mix(in_oklab,var(--notice-tender)_8%,var(--card))] px-4 py-3 text-left transition-shadow hover:shadow-md">
            <div className="flex-1"><p className="flex items-center gap-2 font-semibold text-[var(--notice-tender)]"><ClipboardList size={16} /> Request for bid service</p><p className="mt-1 text-xs text-muted-foreground">Need support with your response? Request a quote for bid-writing assistance.</p></div>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--notice-tender)] text-primary-foreground"><ArrowRight size={15} /></span>
          </button>
        </div>
      </div>

      <aside id="workspace" aria-label="Bid Tracker & Actions" className="scroll-mt-28 col-span-2 grid content-start gap-5 lg:sticky lg:top-[100px] lg:col-span-1 lg:max-h-[calc(100dvh-120px)] lg:self-start lg:overflow-y-auto lg:pr-1 [scrollbar-width:thin]">
        {!guest && <h2 className="text-sm font-semibold text-foreground">Bid Tracker &amp; Actions</h2>}
        <div className="grid grid-cols-4 overflow-hidden rounded-xl border border-border bg-card">{[
          { l: 'Report', i: Flag, on: g(), hint: 'Report an issue with this notice.' },
          { l: starred ? 'Shortlisted' : 'Shortlist', i: Star, on: g(() => setStarred(v => !v)), hint: starred ? 'Remove this tender from your shortlist.' : 'Save this tender to your shortlist.' },
          { l: 'Add to calendar', i: CalendarPlus, on: g(), hint: 'Add the submission deadline to your calendar.' },
          { l: 'Share', i: Share2, on: () => navigator.clipboard?.writeText(location.href), hint: 'Copy this tender’s link to share.' },
        ].map(({ l, i: I, on, hint }) => <Hint key={l} text={hint}><button type="button" onClick={on} className="grid justify-items-center gap-1.5 border-r border-border px-1 py-3 text-center text-xs font-medium text-foreground last:border-0 hover:bg-muted/60"><I size={18} className={l === 'Shortlisted' ? 'fill-[var(--notice-tender)] text-[var(--notice-tender)]' : l.startsWith('Short') ? 'text-[var(--notice-tender)]' : 'text-primary'} />{l}</button></Hint>)}</div>

        {guest ? <section aria-label="Workspace features" className="rounded-xl border border-border bg-[var(--td-soft)] p-4">
          <PlanBenefits />
        </section> : <>
        <section className="rounded-xl border border-border bg-card">
          {[{ l: 'Save to', i: Bell, chev: true, hint: 'Choose a pipeline or shortlist.' }, { l: 'Assign to', i: UserPlus, hint: 'Assign this tender to a colleague.' }, { l: 'Set reminder', i: AlarmClock, hint: 'Set a reminder before the deadline.' }, { l: 'Create task', i: ListChecks, hint: 'Add a task for your bid team.' }].map(({ l, i: I, chev, hint }) => <Hint key={l} text={hint}><button type="button" className="flex w-full items-center gap-3 border-b border-border px-4 py-3 text-left text-sm font-medium text-foreground hover:bg-muted/60"><I size={16} className="text-primary" />{l}<span className="ml-auto text-muted-foreground">{chev ? <ChevronDown size={15} /> : null}</span></button></Hint>)}
          <div className="p-4">
            <p className="flex items-center gap-3 text-sm font-medium text-foreground"><ClipboardList size={16} className="text-primary" /> Set tender lifecycle</p>
            <div className="mt-3 flex items-center justify-between gap-2 text-xs"><span className="rounded-md bg-muted px-2 py-1 font-semibold text-foreground">{notPursuing ? 'Not pursuing' : stage === null ? 'Not started' : stages[stage]}</span><span className="text-muted-foreground">Stage <strong className="text-foreground">{stage === null ? 0 : stage + 1}</strong> of {stages.length}</span></div>
            <div aria-hidden="true" className="mt-2 grid grid-cols-6 gap-1">{stages.map((label, i) => <span key={label} className={`h-1.5 rounded-full ${!notPursuing && stage !== null && i <= stage ? 'bg-primary' : 'bg-muted'}`} />)}</div>
            <Button size="sm" className="mt-3 w-full" disabled={stage === stages.length - 1 && !notPursuing} onClick={() => { setNotPursuing(false); setStage(s => (s === null ? 0 : Math.min(s + 1, stages.length - 1))); }}>{stage === null ? 'Start at Market scan' : stage < stages.length - 1 ? 'Move to next stage' : 'Lifecycle complete'} <ArrowRight size={14} /></Button>
            <div className="mt-2 flex items-start justify-between gap-2 text-xs">
              <details className="min-w-0"><summary className="cursor-pointer font-medium text-primary">View all stages</summary><ol className="mt-2 grid gap-1 text-muted-foreground">{stages.map((s, i) => <li key={s} className={!notPursuing && stage !== null && i <= stage ? 'font-semibold text-primary' : ''}>{i + 1}. {s}</li>)}</ol></details>
              <button type="button" onClick={() => { setNotPursuing(true); setStage(null); }} className="shrink-0 font-medium text-muted-foreground underline underline-offset-2 hover:text-foreground">Not pursuing</button>
            </div>
          </div>
        </section>
        </>}
        <section aria-labelledby="contract-history" className="rounded-xl border border-border bg-card p-4">
          <h3 id="contract-history" className="flex items-center gap-2 text-sm font-semibold text-foreground"><History size={16} className="text-primary" />Incumbent & contract history</h3>
          <dl className="mt-3 grid gap-2.5 text-sm">{contractHistory.map(row => <div key={row.label} className="border-b border-border pb-2.5 last:border-0 last:pb-0"><dt className="text-xs text-muted-foreground">{row.label}</dt><dd className="mt-0.5 font-medium text-foreground">{row.value}</dd></div>)}</dl>
          <Link to="/locations/$slug" params={{ slug: 'london' }} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">Similar awarded contracts <ArrowRight size={12} /></Link>
          <Link to="/frameworks-dps" className="mt-2 block text-xs font-medium text-primary hover:underline">Explore the Frameworks &amp; DPS tracker</Link>
          <p className="mt-2 text-[11px] text-muted-foreground">Sample figures for design review.</p>
        </section>
      </aside>
    </div>
    <Dialog open={documentPricing} onOpenChange={setDocumentPricing}>
      <DialogContent onCloseAutoFocus={event => { event.preventDefault(); documentRequestRef.current?.focus(); }} className="td-document-pricing max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] overflow-y-auto rounded-2xl border-border bg-card">
        <DialogHeader>
          <span data-tone="blue" className="td-icon-tile mb-2 grid size-11 place-items-center rounded-xl"><FileText size={21} /></span>
          <DialogTitle>Document request bundle</DialogTitle>
          <DialogDescription>Extra support to source available documents for your selected tenders.</DialogDescription>
        </DialogHeader>
        <div className="rounded-xl border border-border bg-[var(--td-soft)] p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Add-On service</p>
          <p className="mt-2 text-3xl font-bold text-foreground">£10<span className="ml-1 text-sm font-normal text-muted-foreground">per bundle</span></p>
          <p className="mt-2 text-sm font-semibold text-foreground">1 bundle includes 5 document requests.</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">We source the available ITT, RFP, RFQ, PQQ and SQ documents for your selected tenders.</p>
        </div>
        <div className="rounded-lg border border-border bg-[var(--td-soft)] p-3"><p className="text-sm font-semibold text-foreground">Active paid plan required</p><p className="mt-1 text-sm text-muted-foreground">Document request bundles are not available to free accounts or during a free trial. Choose a paid plan before purchasing a bundle.</p></div>
        <p className="text-xs text-muted-foreground">Document availability depends on the notice. Bid writing is a separate service.</p>
        <Button variant="outline" asChild><Link to="/pricing">View plans and add-ons <ArrowRight size={15} /></Link></Button>
      </DialogContent>
    </Dialog>
    {modal && <SignupModal onClose={() => setModal(false)} />}
  </div></Gate.Provider>;
}
