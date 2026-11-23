import { useRef, useState } from 'react';
import { Search, Clock, BookOpen, LifeBuoy, Check, Lightbulb, Users, Plus, Download, FolderOpen, GitBranch, BarChart3, ListChecks, Sparkles, Target, Award, Bell, Bookmark, Building2, ArrowRight, CheckCircle2, Circle, X, Home, Star, Folder, Bookmark as BookmarkIcon, Compass, Radar, UserSearch, BellRing, LineChart, ChevronLeft, ChevronRight, Lock as LockIcon, Settings2 } from 'lucide-react';
import { tasks, setup, journey, stepOrder, profile, tips, features, guideSections, type StepKey, type PanelKey } from './dashboard-data';
import { shortcuts } from './dashboard2-data';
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
const panelTitles: Record<PanelKey, string> = { features: 'Quick shortcuts', intel: 'Intelligence', pipeline: 'Tender Pipeline', tasks: 'Tasks' };

const featIcons: Record<string, typeof Search> = { search: Search, buyer: Building2, supplier: Radar, people: UserSearch, alerts: BellRing, pipeline: LineChart };

function Lock({ tip, onClick, children }: { tip: string; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" className="db-lock" data-tip={tip} aria-label={`${children} — ${tip}`} onClick={(e) => { e.stopPropagation(); onClick(); }}><LockIcon size={12} />{children}</button>;
}

export function Dashboard() {
  const [step, setStep] = useState<StepKey | null>(null);
  const [drawer, setDrawer] = useState<null | 'profile' | 'guide' | 'tasks'>(null);
  const [guideTab, setGuideTab] = useState(0);
  const [connected, setConnected] = useState<string[]>([]);
  const [tipPage, setTipPage] = useState(0);
  const [taskTab, setTaskTab] = useState('All');
  const [configured, setConfigured] = useState(false);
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
  const shown = tasks.filter((t) => taskTab === 'All' || (taskTab === 'Overdue' ? t.due === 'Overdue' : t.cat === taskTab));
  const taskRow = (t: (typeof tasks)[number]) => (
    <li key={t.title}><label className="db-tk"><input type="checkbox" /><div className="db-ti"><strong>{t.title}</strong><small>{t.tender}</small></div>
      <span className={`db-pri-tag p-${t.pri.toLowerCase()}`}>{t.pri}</span><span className={`db-due${t.due === 'Overdue' ? ' u' : ''}`}>{t.due}</span></label></li>
  );

  const panel = (k: PanelKey, extra: React.ReactNode, body: React.ReactNode, cls = '') => (
    <section ref={(el) => { refs.current[k] = el; }} className={`db-card${focus(k)} ${cls}`} aria-label={panelTitles[k]}>
      <header className="db-ch"><h2>{panelTitles[k]}</h2>{extra}{k !== 'features' && k !== 'tasks' && <a className="db-va">View all</a>}</header>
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
          <div className="db-state" role="group" aria-label="Preview profile state"><button className={!configured ? 'on' : ''} onClick={() => setConfigured(false)}>New user</button><button className={configured ? 'on' : ''} onClick={() => setConfigured(true)}>Profile set up</button></div>
          <button className="db-bell" aria-label="Notifications"><Bell size={17} /><i /></button>
          <span className="db-av">TF</span>
        </nav>

        <div className="db-wrap">
          <div className="db-hello">
            <form className="db-search" onSubmit={(e) => e.preventDefault()}>
              <Search size={16} />
              <input ref={searchRef} placeholder="Ask AI to search all notices in your regions…" aria-label="AI search" />
              <button type="submit"><Sparkles size={14} />AI Search</button>
            </form>
          </div>

          <section className={`db-launch${configured ? '' : ' is-new'}`} aria-label="Get started">
            <div className="db-lcard db-lmain">
              <span className="ic">{configured ? <Target size={18} /> : <Settings2 size={18} />}</span>
              {configured
                ? <div><span className="db-eyebrow">Your next step</span><strong>Review 14 tenders matched to your profile</strong><p>New notices match your CPV codes, keywords and regions. Shortlist the right ones to start your bid / no-bid review.</p>
                  <div className="db-lbtns"><a className="pri" href="/search-tenders">Review matches<ArrowRight size={14} /></a><button onClick={() => setDrawer('profile')}><BellRing size={14} />Set up alerts</button></div></div>
                : <div><span className="db-eyebrow">Your next step</span><strong>Set up your tender profile</strong><p>Add your CPV codes, keywords and regions so Tenderbase can find and score the tenders that fit your business.</p>
                  <div className="db-lbtns"><button className="pri" onClick={() => setDrawer('profile')}>Set up profile<ArrowRight size={14} /></button><button onClick={() => go('search')}><Search size={14} />Search tenders</button></div></div>}
              {!configured && <button className="db-lmerge" onClick={() => setDrawer('profile')}><span className="db-ring" style={{ ['--p' as string]: '25%' }}><b>25%</b></span><span><span className="db-eyebrow">Tender profile</span><strong>Finish your profile</strong><small>No CPV codes, keywords or regions yet</small><em>Adjust settings<ArrowRight size={13} /></em></span></button>}
            </div>
            {configured && <button className="db-lcard db-lprof" onClick={() => setDrawer('profile')}>
              <span className="db-ring" style={{ ['--p' as string]: `${configured ? 100 : 25}%` }}><b>{configured ? 100 : 25}%</b></span>
              <span><span className="db-eyebrow">Tender profile</span><strong>{configured ? 'Tune your profile' : 'Finish your profile'}</strong><small>{configured ? `${profile.cpv.length} CPV codes · ${profile.keywords.length} keywords · ${profile.regions.length} regions` : 'No CPV codes, keywords or regions yet'}</small><em>Adjust settings<ArrowRight size={13} /></em></span>
            </button>}
            <button className="db-lcard db-ltour" onClick={() => setDrawer('guide')}>
              <span className="ic"><BookOpen size={18} /></span>
              <span><span className="db-eyebrow">Platform tour</span><strong>Preview the platform guide</strong><small>19 pages · step-by-step screens</small><em>Open guide<ArrowRight size={13} /></em></span>
            </button>
          </section>

          <section className="db-journey" aria-label="Your Tenderbase journey">
            <div className="db-gh"><div><h2>Your Tenderbase <span className="tb-accent">journey</span></h2><p>Pick a step and the dashboard highlights what you need for it.</p></div>
              {step && <button className="db-reset" onClick={() => setStep(null)}><X size={14} />Show everything</button>}</div>
            <ol className="db-tl db-tl4">
              {stepOrder.map((k) => { const j = journey[k]; const I = stepIcons[k]; const locked = k === 'qualify' && !configured;
                return <li key={k} className={step === k ? 'on' : ''}>
                  <div className={`db-tlc s-${k}`} onClick={() => setStep(k)} aria-pressed={step === k} role="button" tabIndex={0}><span className="ic"><I size={16} /></span><strong>{j.title}</strong><p>{j.desc}</p>
                    {locked ? <Lock tip="Set up your tender profile to see matching tenders" onClick={() => setDrawer('profile')}>{j.cta}</Lock>
                      : <button onClick={(e) => { e.stopPropagation(); setStep(k); goStep(j.to); }}>{j.cta}<ArrowRight size={12} /></button>}</div>
                </li>; })}
            </ol>
          </section>

          <div className="db-stats">
            {[
              { n: '12', l: 'Shortlisted tenders', I: Star, tone: 'star', to: 'tasks' as PanelKey },
              { n: configured ? '34' : '—', l: 'New matches this week', I: Target, tone: 'blue', to: 'tasks' as PanelKey },
              { n: '4', l: 'Early pipeline (PINs)', I: GitBranch, tone: 'amber', to: 'tasks' as PanelKey },
              { n: '2', l: 'Overdue tasks', I: Clock, tone: 'red', to: 'tasks' as PanelKey },
            ].map(({ n, l, I, tone, to }) => (
              <button key={l} className={`db-st t-${tone}`} onClick={() => go(to)}><span className="ic"><I size={17} /></span><span><strong>{n}</strong><small>{l}</small></span></button>
            ))}
          </div>

          <div className="db-split">
          {panel('tasks',
            <div className="db-tabs">{['All', 'Overdue', 'Bid prep', 'Compliance', 'Buyer contact'].map((t) => <button key={t} className={taskTab === t ? 'on' : ''} onClick={() => setTaskTab(t)}>{t}</button>)}</div>,
            <div className="db-tasks">
              <div className="db-tsum"><span className="u"><b>{tasks.filter((t) => t.due === 'Overdue').length}</b> overdue</span><span><b>{tasks.filter((t) => t.due !== 'Overdue' && t.due !== 'Next week').length}</b> due this week</span><span><b>{tasks.length}</b> open in total</span></div>
              <ul>{shown.map(taskRow)}</ul>
              <button className="db-viewall" onClick={() => setDrawer('tasks')}>View all tasks<ArrowRight size={13} /></button>
              <form className="db-tadd" onSubmit={(e) => e.preventDefault()}><Plus size={15} /><input placeholder="Add a task for a tender…" aria-label="New task" /><button type="submit">Add task</button></form>
            </div>, 'db-tasks-card')}
          {panel('features', null,
            <ul className="mt-1 grid gap-1">{shortcuts.map((s) => (
              <li key={s.title}><a href={s.href} className="group flex items-center justify-between rounded-lg px-2 py-2 text-sm hover:bg-muted">
                <span><span className="mr-2 inline-block w-20 text-xs text-muted-foreground">{s.group}</span>{s.title}</span>
                <ArrowRight size={16} className="text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
              </a></li>))}</ul>)}
          </div>
            <aside className="db-card db-tips" aria-label="Tips for success">
              <header className="db-ch"><h2><Lightbulb size={16} className="db-amb" /> Tips for success</h2></header>
              {(() => { const t = tips[tipPage % tips.length]!; return <div className="db-tip1"><span className="db-tip-tag">{t.tag}</span><strong>{t.title}</strong><p>{t.text}</p></div>; })()}
              <div className="db-tip-nav"><button aria-label="Previous tip" onClick={() => setTipPage((p) => (p - 1 + tips.length) % tips.length)}><ChevronLeft size={14} /></button>
                <span>{tips.map((_, i) => <i key={i} className={i === tipPage ? 'on' : ''} />)}</span>
                <button aria-label="Next tip" onClick={() => setTipPage((p) => (p + 1) % tips.length)}><ChevronRight size={14} /></button></div>
            </aside>


          <section className="db-card db-integ" aria-label="Integrations">
            <div><span className="db-eyebrow">Integrations</span><h2>Connect Tenderbase to the <span className="tb-accent">tools you use</span></h2><p>Send shortlisted tenders to your CRM, push tasks to project boards and get alerts where your team already talks.</p><a className="db-int-api" href="/api-integration">Explore the API<ArrowRight size={13} /></a></div>
            <div className="db-int-grid">{integrations.map((x) => { const on = connected.includes(x.name); return (
              <div key={x.name} className="db-int"><img src={x.logo} alt="" width={24} height={24} loading="lazy" /><b className="db-int-n">{x.name}</b>
                <button className={on ? 'on' : ''} onClick={() => setConnected((c) => on ? c.filter((y) => y !== x.name) : [...c, x.name])}>{on ? <><Check size={12} />Connected</> : 'Connect'}</button></div>); })}</div>
            <a className="db-support-tile" href="mailto:support@tenderbase.co.uk" aria-label="Contact Tenderbase support"><span className="ic"><LifeBuoy size={18} /></span><b>Support</b><small>We reply fast</small></a>
          </section>
        </div>
      </div>
      {drawer && <div className="db-ov" onClick={() => setDrawer(null)}>
        <div className={`db-drawer${drawer === 'guide' ? ' wide' : ''}`} role="dialog" aria-modal="true" aria-label={drawer === 'guide' ? 'Platform guide' : drawer === 'tasks' ? 'All tasks' : 'Tender profile'} onClick={(e) => e.stopPropagation()}>
          <header><h2>{drawer === 'guide' ? <>Platform <span className="tb-accent">guide</span></> : drawer === 'tasks' ? <>All <span className="tb-accent">tasks</span></> : <>Tune your <span className="tb-accent">tender profile</span></>}</h2><button aria-label="Close" onClick={() => setDrawer(null)}><X size={16} /></button></header>
          {drawer === 'tasks' ? <div className="db-tasks db-tasks-all">
            <div className="db-tsum"><span className="u"><b>{tasks.filter((t) => t.due === 'Overdue').length}</b> overdue</span><span><b>{tasks.filter((t) => t.due !== 'Overdue' && t.due !== 'Next week').length}</b> due this week</span><span><b>{tasks.length}</b> open in total</span></div>
            <ul>{tasks.map(taskRow)}</ul>
            <form className="db-tadd" onSubmit={(e) => e.preventDefault()}><Plus size={15} /><input placeholder="Add a task for a tender…" aria-label="New task" /><button type="submit">Add task</button></form>
          </div> : drawer === 'profile' ? <div className="db-prof">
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
    </div>
  );
}
