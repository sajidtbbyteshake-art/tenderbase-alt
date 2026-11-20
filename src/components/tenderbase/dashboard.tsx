import { useRef, useState } from 'react';
import { Search, Clock, BookOpen, LifeBuoy, Check, Lightbulb, Users, Plus, Download, FolderOpen, GitBranch, BarChart3, ListChecks, Sparkles, Target, Award, Bell, Bookmark, Building2, ArrowRight, CheckCircle2, Circle, X, Home, Star, Folder, Bookmark as BookmarkIcon, Compass, Radar, UserSearch, BellRing, LineChart, ChevronLeft, ChevronRight } from 'lucide-react';
import { intel, pipeline, tasks, setup, journey, stepOrder, profile, tips, features, guideSections, type StepKey, type PanelKey } from './dashboard-data';
import guideAsset from '@/assets/tenderbase-platform-guide.pdf.asset.json';
import hubspot from '@/assets/int-hubspot.png.asset.json';
import salesforce from '@/assets/int-salesforce.png.asset.json';
import monday from '@/assets/int-monday.png.asset.json';
import teams from '@/assets/int-teams.png.asset.json';
import whatsapp from '@/assets/int-whatsapp.png.asset.json';

const integrations = [
  { name: 'HubSpot', use: 'Push shortlisted tenders to deals', logo: hubspot.url },
  { name: 'Salesforce', use: 'Sync opportunities and stages', logo: salesforce.url },
  { name: 'Monday.com', use: 'Turn bid tasks into board items', logo: monday.url },
  { name: 'Microsoft Teams', use: 'Share new matches with your team', logo: teams.url },
  { name: 'WhatsApp', use: 'Instant alerts on your phone', logo: whatsapp.url },
];

const stepIcons: Record<StepKey, typeof Search> = { discover: Search, qualify: Target, organise: FolderOpen, pipeline: GitBranch, alerts: Bell };
const panelTitles: Record<PanelKey, string> = { features: 'Explore key features', intel: 'Intelligence', pipeline: 'Tender Pipeline', tasks: 'Tasks' };

const featIcons: Record<string, typeof Search> = { search: Search, buyer: Building2, supplier: Radar, people: UserSearch, alerts: BellRing, pipeline: LineChart };

export function Dashboard() {
  const [step, setStep] = useState<StepKey | null>(null);
  const [drawer, setDrawer] = useState<null | 'profile' | 'guide'>(null);
  const [guideTab, setGuideTab] = useState(0);
  const [connected, setConnected] = useState<string[]>([]);
  const [tipPage, setTipPage] = useState(0);
  const [intelTab, setIntelTab] = useState('All');
  const [done, setDone] = useState<string[]>(setup.filter((s) => s.done).map((s) => s.key));
  const refs = useRef<Partial<Record<PanelKey, HTMLElement | null>>>({});
  const searchRef = useRef<HTMLInputElement>(null);

  const hl = step ? journey[step].panels : null;
  const focus = (p: PanelKey) => hl ? (hl.includes(p) ? ' is-hl' : ' is-dim') : '';
  const go = (to: PanelKey | 'search') => {
    if (to === 'search') { window.scrollTo({ top: 0, behavior: 'smooth' }); searchRef.current?.focus(); return; }
    refs.current[to]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const goStep = (to: PanelKey | 'search' | 'profile' | 'matches') => { if (to === 'profile') setDrawer('profile'); else if (to === 'matches') window.location.href = '/search-tenders'; else go(to); };
  const pct = Math.round((done.length / setup.length) * 100);
  const pipeMax = Math.max(...pipeline.map((p) => p.n));

  const panel = (k: PanelKey, extra: React.ReactNode, body: React.ReactNode, cls = '') => (
    <section ref={(el) => { refs.current[k] = el; }} className={`db-card${focus(k)} ${cls}`} aria-label={panelTitles[k]}>
      <header className="db-ch"><h2>{panelTitles[k]}</h2>{extra}{k !== 'features' && <a className="db-va">View all</a>}</header>
      {body}
    </section>
  );

  return (
    <div className="db-shell">
      <aside className="db-side" aria-label="App navigation">
        <span className="db-logo">b</span>
        {[Home, Search, Star, ListChecks, Bookmark, BarChart3, Building2, Award, Folder].map((I, i) => <button key={i} className={i === 0 ? 'on' : ''} aria-label="Navigate"><I size={17} /></button>)}
      </aside>
      <div className="db-main">
        <nav className="db-top">
          {['Dashboard', 'Manage tender', 'Pipeline', 'Buyer', 'My Competitors', 'Team', 'Integration', 'Manage bid'].map((n, i) => <a key={n} className={i === 0 ? 'on' : ''}>{n}</a>)}
          <span className="db-sp" />
          <button className="db-bell" aria-label="Notifications"><Bell size={17} /><i /></button>
          <span className="db-av">TF</span>
        </nav>

        <div className="db-wrap">
          <div className="db-hello">
            <div>
              <h1>Good afternoon, <span className="tb-accent">TF</span></h1>
              <p>Friday 20 November · <b>14 new tenders</b> match your profile today</p>
            </div>
            <form className="db-search" onSubmit={(e) => e.preventDefault()}>
              <Search size={16} />
              <input ref={searchRef} placeholder="Ask AI to search all notices in your regions…" aria-label="AI search" />
              <button type="submit"><Sparkles size={14} />AI Search</button>
            </form>
          </div>

          <section className="db-launch" aria-label="Get started">
            <div className="db-lcard db-lmain">
              <span className="ic"><Target size={18} /></span>
              <div><span className="db-eyebrow">Your next step</span><strong>2 strong matches need a bid / no-bid decision this week</strong><p>Electrical Works Framework (14 days left) and Pool Bunker Construction (21 days left).</p>
                <div className="db-lbtns"><a className="pri" href="/search-tenders">Review matches<ArrowRight size={14} /></a><button onClick={() => go('search')}><Search size={14} />Search tenders</button></div></div>
            </div>
            <button className="db-lcard db-lprof" onClick={() => setDrawer('profile')}>
              <span className="db-ring" style={{ ['--p' as string]: `${pct}%` }}><b>{pct}%</b></span>
              <span><span className="db-eyebrow">Tender profile</span><strong>Tune your profile</strong><small>{profile.cpv.length} CPV codes · {profile.keywords.length} keywords · {profile.regions.length} regions</small><em>Adjust settings<ArrowRight size={13} /></em></span>
            </button>
            <button className="db-lcard db-ltour" onClick={() => setDrawer('guide')}>
              <span className="ic"><BookOpen size={18} /></span>
              <span><span className="db-eyebrow">Platform tour</span><strong>Preview the platform guide</strong><small>19 pages · step-by-step screens</small><em>Open guide<ArrowRight size={13} /></em></span>
            </button>
          </section>

          <section className="db-journey" aria-label="Your Tenderbase journey">
            <div className="db-gh"><div><h2>Your Tenderbase <span className="tb-accent">journey</span></h2><p>Pick a step and the dashboard highlights what you need for it.</p></div>
              {step && <button className="db-reset" onClick={() => setStep(null)}><X size={14} />Show everything</button>}</div>
            <ol className="db-tl">
              <span aria-hidden className="db-tl-rail"><i style={{ width: `${(stepOrder.indexOf(step ?? 'discover') / 4) * 100}%` }} /></span>
              {stepOrder.map((k) => { const j = journey[k]; const I = stepIcons[k]; const idx = stepOrder.indexOf(step ?? 'discover'); const st = step === k ? 'on' : j.n - 1 < idx ? 'past' : '';
                return <li key={k} className={st}>
                  <button className="db-node" onClick={() => setStep(k)} aria-pressed={step === k} aria-label={j.title}>{st === 'past' ? <Check size={14} /> : j.n}</button>
                  <div className={`db-tlc s-${k}`} onClick={() => setStep(k)}><span className="ic"><I size={16} /></span><strong>{j.title}</strong><p>{j.desc}</p>
                    <button onClick={(e) => { e.stopPropagation(); setStep(k); goStep(j.to); }}>{j.cta}<ArrowRight size={12} /></button></div>
                </li>; })}
            </ol>
          </section>

          <div className="db-stats">
            {[
              { n: '12', l: 'Shortlisted tenders', I: Star, tone: 'star', to: 'tasks' as PanelKey },
              { n: '6', l: 'Buyers you follow', I: Building2, tone: 'blue', to: 'intel' as PanelKey },
              { n: '9', l: 'In your pipeline', I: ListChecks, tone: 'amber', to: 'pipeline' as PanelKey },
              { n: '5', l: 'Competitor awards this week', I: Award, tone: 'blue', to: 'intel' as PanelKey },
            ].map(({ n, l, I, tone, to }) => (
              <button key={l} className={`db-st t-${tone}`} onClick={() => go(to)}><span className="ic"><I size={17} /></span><span><strong>{n}</strong><small>{l}</small></span></button>
            ))}
          </div>

          <div className="db-g2 db-ft">
          {panel('features', null,
            <><div className="db-feat">{features.map((f) => { const I = featIcons[f.key] ?? Compass; return (
              <a key={f.key} href={f.href} className={`db-fc t-${f.tone}`}><span className="ic"><I size={16} /></span><strong>{f.title}</strong><ArrowRight size={14} className="db-fc-arrow" /></a>); })}</div>
            <div className="db-spot"><div className="db-spot-h"><span className="db-eyebrow"><Sparkles size={12} /> Spotlight opportunity</span><span className="tm-match db-spot-m" data-m="Excellent">Excellent match</span></div>
              <strong>Electrical Maintenance Framework 2027–2031</strong><small>Hampshire County Council · Example notice</small>
              <div className="db-spot-f"><span><b>£2.4m</b>Est. value</span><span><b>14 days</b>To deadline</span><span><b>Framework</b>Notice type</span></div>
              <div className="db-lbtns"><a className="pri" href="/tenders/hounslow-homecare-services">View tender<ArrowRight size={14} /></a><button><Star size={14} className="db-star" />Shortlist</button></div></div></>)}
            <aside className="db-card db-tips" aria-label="Tips for success">
              <header className="db-ch"><h2><Lightbulb size={16} className="db-amb" /> Tips for success</h2></header>
              <div className="db-tip-vp"><ul style={{ transform: `translateX(-${tipPage * 100}%)` }}>{Array.from({ length: Math.ceil(tips.length / 3) }, (_, pg) => <li key={pg} className="db-tip-slide">{tips.slice(pg * 3, pg * 3 + 3).map((t) => <div key={t.title} className="db-tip"><span className="db-tip-tag">{t.tag}</span><strong>{t.title}</strong><p>{t.text}</p></div>)}</li>)}</ul></div>
              <div className="db-tip-nav"><button aria-label="Previous tips" disabled={tipPage === 0} onClick={() => setTipPage((p) => p - 1)}><ChevronLeft size={15} /></button>
                <span>{Array.from({ length: Math.ceil(tips.length / 3) }, (_, i) => <i key={i} className={i === tipPage ? 'on' : ''} />)}</span>
                <button aria-label="Next tips" disabled={tipPage >= Math.ceil(tips.length / 3) - 1} onClick={() => setTipPage((p) => p + 1)}><ChevronRight size={15} /></button></div>
            </aside>
          </div>

          <div className="db-g2 db-it">
          {panel('intel',
            <div className="db-tabs">{['All', 'Buyers', 'Suppliers', 'Decision makers', 'PINs'].map((t) => <button key={t} className={intelTab === t ? 'on' : ''} onClick={() => setIntelTab(t)}>{t}</button>)}</div>,
            <div>{intel.filter((i) => intelTab === 'All' || i.kind === intelTab).map((i) => (
              <div className="db-row top" key={i.title}><span className="db-fi">{i.kind === 'Suppliers' ? <Award size={15} /> : i.kind === 'Buyers' ? <Building2 size={15} /> : i.kind === 'PINs' ? <Clock size={15} /> : <Users size={15} />}</span>
                <div className="db-ti"><strong>{i.title}</strong><small>{i.sub}</small></div><span className="db-tag">{i.when}</span></div>
            ))}<div className="db-intel-links">{[['Buyer tracker', '/buyer/tracker'], ['Supplier tracker', '/supplier/tracker'], ['Decision makers', '/services/market-insights/decision-makers-service']].map(([l, h]) => <a key={h} href={h}>{l}<ArrowRight size={12} /></a>)}</div></div>)}
            {panel('tasks', null,
              <div>{tasks.map((t) => (
                <label className="db-tk" key={t.title}><input type="checkbox" /><div className="db-ti"><strong>{t.title}</strong><small>{t.pri} priority</small></div><span className={t.due === 'Overdue' ? 'u' : ''}>{t.due}</span></label>
              ))}</div>)}
          </div>

          <div className="db-pipe-row">
            {panel('pipeline', null,
              <div className="db-pipe">{pipeline.map((p, i) => (
                <div key={p.stage} className={`s${i}`}><strong>{p.n}</strong><span>{p.stage}</span><i style={{ width: `${(p.n / pipeMax) * 100}%` }} /></div>
              ))}</div>)}
          </div>

          <section className="db-card db-integ" aria-label="Integrations">
            <div><span className="db-eyebrow">Integrations</span><h2>Connect Tenderbase to the <span className="tb-accent">tools you use</span></h2><p>Send shortlisted tenders to your CRM, push tasks to project boards and get alerts where your team already talks.</p><a className="db-int-api" href="/api-integration">Explore the API<ArrowRight size={13} /></a></div>
            <div className="db-int-grid">{integrations.map((x) => { const on = connected.includes(x.name); return (
              <div key={x.name} className="db-int"><img src={x.logo} alt="" width={24} height={24} loading="lazy" /><span><b>{x.name}</b></span>
                <button className={on ? 'on' : ''} onClick={() => setConnected((c) => on ? c.filter((y) => y !== x.name) : [...c, x.name])}>{on ? <><Check size={12} />Connected</> : 'Connect'}</button></div>); })}</div>
          </section>
        </div>
      </div>
      {drawer && <div className="db-ov" onClick={() => setDrawer(null)}>
        <div className={`db-drawer${drawer === 'guide' ? ' wide' : ''}`} role="dialog" aria-modal="true" aria-label={drawer === 'guide' ? 'Platform guide' : 'Tender profile'} onClick={(e) => e.stopPropagation()}>
          <header><h2>{drawer === 'guide' ? <>Platform <span className="tb-accent">guide</span></> : <>Tune your <span className="tb-accent">tender profile</span></>}</h2><button aria-label="Close" onClick={() => setDrawer(null)}><X size={16} /></button></header>
          {drawer === 'profile' ? <div className="db-prof">
            <div className="db-bar"><i style={{ width: `${pct}%` }} /></div><p className="db-muted">Profile {pct}% complete. A fuller profile brings sharper matches.</p>
            {([['CPV categories', profile.cpv], ['Keywords', profile.keywords], ['Locations', profile.regions]] as const).map(([h, list]) => <div key={h}><h3>{h}</h3><div className="db-chips">{list.map((c) => <span key={c}>{c}</span>)}<button><Plus size={12} />Add</button></div></div>)}
            <h3>Checklist</h3>
            <ul className="db-check">{setup.map((s) => { const d = done.includes(s.key); return <li key={s.key}><button className={d ? 'done' : ''} onClick={() => setDone((x) => d ? x.filter((y) => y !== s.key) : [...x, s.key])}>{d ? <CheckCircle2 size={15} /> : <Circle size={15} />}{s.label}</button></li>; })}</ul>
            <button className="db-pri" onClick={() => setDrawer(null)}>Save changes</button>
          </div> : <div className="db-gd">
            <nav>{guideSections.map((g, i) => <button key={g.title} className={guideTab === i ? 'on' : ''} onClick={() => setGuideTab(i)}><small>Section {i + 1} · pages {g.pages}</small><b>{g.title}</b></button>)}
              <ul>{guideSections[guideTab]?.items.map((t) => <li key={t}><Check size={13} />{t}</li>)}</ul>
              <a className="db-pri" href={guideAsset.url} target="_blank" rel="noreferrer"><Download size={14} />Download PDF</a></nav>
            <iframe title="Tenderbase platform guide" src={`${guideAsset.url}#page=${[1, 8, 15][guideTab]}&view=FitH`} key={guideTab} />
          </div>}
        </div>
      </div>}
      <a className="db-support" href="mailto:support@tenderbase.co.uk" aria-label="Contact Tenderbase support"><LifeBuoy size={15} />Tenderbase Support</a>
    </div>
  );
}
