import { useRef, useState } from 'react';
import { Flag } from 'lucide-react';
import { Zap, Search, Clock, BookOpen, LifeBuoy, Check, Lightbulb, Users, Plus, Download, FolderOpen, GitBranch, BarChart3, ListChecks, Sparkles, Target, Award, Bell, Bookmark, Building2, ArrowRight, CheckCircle2, Circle, X, Home, Star, Folder, Bookmark as BookmarkIcon, Compass, Radar, UserSearch, BellRing, LineChart, ChevronLeft, ChevronRight, Lock as LockIcon, Settings2 } from 'lucide-react';
import { shortcuts } from './dashboard2-data';
import { setup, journey, stepOrder, profile, type StepKey, type PanelKey } from './dashboard-data';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import { UpdateModal } from './dashboard3-update-modal';
import laptopArt from '@/assets/dashboard3-color-laptop.png.asset.json';
import skylineArt from '@/assets/dashboard3-teal-skyline.png.asset.json';
import guideAsset from '@/assets/tenderbase-platform-guide-v3.pdf.asset.json';
import profileGuide from '@/assets/tenderbase-guide-profile-setup.pdf.asset.json';
import matchingGuide from '@/assets/tenderbase-guide-matching-tenders.pdf.asset.json';
import { starterTasks, overdueCount } from './dashboard3-tasks';
const guideSections = [
  { title: 'Getting started', pages: '2–8', start: 2, items: ['Find your Tender Profile Settings', 'Choose CPV categories, keywords and locations', 'Add buyers, alerts and save your profile', 'See your matching tenders'] },
  { title: 'Review a tender', pages: '9–10', start: 9, items: ['Open a tender from your list', 'Read the facts, description and timeline'] },
  { title: 'Search tenders', pages: '11–14', start: 11, items: ['AI Search in plain words', 'Five filter groups', 'Save searches and manage alerts'] },
  { title: 'Act on a tender', pages: '15–19', start: 15, items: ['Act from the details panel', 'Get the tender documents', 'Know the buyer and collaborate'] },
  { title: 'Manage your tenders', pages: '20–24', start: 20, items: ['Save to folders and assign', 'Create tasks and set reminders', 'Follow everything in My Tasks'] },
  { title: 'Research buyers', pages: '25–30', start: 25, items: ['Buyer profiles', 'Decision makers', 'Side-by-side comparisons'] },
];
const stepIcons: Record<StepKey, typeof Search> = { discover: Search, qualify: Target, organise: FolderOpen, pipeline: GitBranch, alerts: Bell };
const panelTitles: Record<PanelKey, string> = { features: 'Quick shortcuts', intel: 'Intelligence', pipeline: 'Tender Pipeline', tasks: 'Tasks' };

const featIcons: Record<string, typeof Search> = { search: Search, buyer: Building2, supplier: Radar, people: UserSearch, alerts: BellRing, pipeline: LineChart };

function Lock({ tip, onClick, children }: { tip: string; onClick: () => void; children: React.ReactNode }) {
  return <Button type="button" className="db-lock" data-tip={tip} aria-label={`${children} — ${tip}`} onClick={(e) => { e.stopPropagation(); onClick(); }}><LockIcon size={12} />{children}</Button>;
}

export function Dashboard3() {
  const [step, setStep] = useState<StepKey | null>(null);
  const [drawer, setDrawer] = useState<null | 'profile' | 'guide' | 'tasks' | 'folder' | 'team'>(null);
  const [guideTab, setGuideTab] = useState(0);
  const [guideMode, setGuideMode] = useState<'full' | 'howto'>('full');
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
  const tasks = starterTasks(configured);
  const openHowTo = () => { setGuideMode('howto'); setDrawer('guide'); };
  const openGuide = () => { setGuideMode('full'); setDrawer('guide'); };
  const pct = Math.round((done.length / setup.length) * 100);
  const shown = tasks.filter((t) => taskTab === 'All' || (taskTab === 'Overdue' ? t.due === 'Overdue' : t.cat === taskTab));
  const tips = [
    { title: 'Find your best-fit tenders', text: 'Use Advanced Search to find best-fit tenders.', action: 'Advanced search', to: 'search' },
    { title: 'Stay ahead of new opportunities', text: 'Save searches to get real-time alerts.', action: 'Set up alerts', to: 'profile' },
    { title: 'Keep your shortlist organised', text: 'Organise opportunities with folders and teams.', action: 'Create folder', to: 'folder' },
    { title: 'Keep your bids moving', text: 'Keep your pipeline and tasks up to date.', action: 'Review tasks', to: 'tasks' },
  ] as const;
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
    <div className="db-shell d3-shell">
      <UpdateModal />
      <aside className="db-side" aria-label="App navigation">
        <span className="db-logo">b</span>
        {[Home, Search, Star, ListChecks, Bookmark, BarChart3, Building2, Award, Folder].map((I, i) => <Button key={i} className={i === 0 ? 'on' : ''} aria-label="Navigate"><I size={17} /></Button>)}
      </aside>
      <div className="db-main">
        <nav className="db-top">
          {['Dashboard', 'Manage tender', 'Pipeline', 'Buyer', 'My Competitors', 'Team', 'Manage bid'].map((n, i) => <a key={n} className={i === 0 ? 'on' : ''}>{n}</a>)}
          <span className="db-sp" />
          <div className="db-state" role="group" aria-label="Preview profile state"><Button className={!configured ? 'on' : ''} onClick={() => setConfigured(false)}>New user</Button><Button className={configured ? 'on' : ''} onClick={() => setConfigured(true)}>Profile set up</Button></div>
          <Button className="db-bell" aria-label="Notifications"><Bell size={17} /><i /></Button>
          <span className="db-av">TF</span>
        </nav>

        <div className="db-wrap">
          <header className="d3-welcome">
            <div><h1>Welcome back, TF!</h1><p>Your public sector tendering workspace.</p></div>
            <form className="db-search d3-top-search" onSubmit={(e) => { e.preventDefault(); window.location.href = '/search-tenders'; }}><Sparkles size={16} /><input ref={searchRef} placeholder="Describe the tenders you’re looking for…" aria-label="AI search" /><Button type="submit" size="sm" aria-label="AI Search"><ArrowRight size={16} /></Button></form>
            <img src={skylineArt.url} alt="" className="d3-skyline" />
          </header>
          <section className="d3-intro" aria-label="Your next step">
            <div className="d3-intro-copy">
              <div className="d3-hero-next"><span className="d3-next-badge"><Compass size={14} />Your next step</span><strong>{configured ? 'Review your matching tenders' : 'Set up your tender profile'}</strong><p>{configured ? '14 matched opportunities are ready to explore.' : 'Add your sectors and regions to unlock relevant matches.'}</p><div className="d3-intro-actions"><Button onClick={() => configured ? goStep('matches') : setDrawer('profile')}>{configured ? <Target size={16} /> : <Settings2 size={16} />}{configured ? 'Review matches' : 'Set up profile'}<ArrowRight size={14} /></Button><Button variant="ghost" size="sm" onClick={openHowTo}><BookOpen size={15} />{configured ? 'How to review matches' : 'How to set up'}</Button></div></div>
            </div>
            <img src={laptopArt.url} alt="Laptop checklist and target" className="d3-laptop" />
            <ul className="d3-benefits">{['Access UK & Ireland tenders', 'Get real-time alerts', 'Manage your pipeline', 'Collaborate with your team'].map(t => <li key={t}><CheckCircle2 size={16} />{t}</li>)}</ul>
          </section>

          <section className="db-journey" aria-label="Your Tenderbase journey">
            <div className="db-gh"><div><h2>Your Tenderbase <span className="tb-accent">journey</span></h2><p>Pick a step and the dashboard highlights what you need for it.</p></div>
              {step && <Button className="db-reset" onClick={() => setStep(null)}><X size={14} />Show everything</Button>}</div>
            <ol className="db-tl db-tl4">
              {stepOrder.map((k) => { const j = k === 'organise' ? { ...journey[k], title: 'Organise', desc: 'File tenders into custom folders to keep your pipeline structured and easy to navigate.', cta: 'Go to folder management' } : journey[k]; const I = stepIcons[k]; const locked = k === 'qualify' && !configured;
                return <li key={k} className={step === k ? 'on' : ''}>
                  <div className={`db-tlc s-${k}`} onClick={() => setStep(k)} aria-pressed={step === k} role="button" tabIndex={0}><span className="ic"><I size={16} /></span><strong>{j.title}</strong><p>{j.desc}</p>
                    {locked ? <Lock tip="Set up your tender profile to see matching tenders" onClick={() => setDrawer('profile')}>{j.cta}</Lock>
                      : <Button onClick={(e) => { e.stopPropagation(); setStep(k); k === 'organise' ? setDrawer('folder') : goStep(j.to); }}>{j.cta}<ArrowRight size={12} /></Button>}</div>
                </li>; })}
            </ol>
          </section>

          <div className="db-stats">
            {[
              { n: configured ? '12' : '—', l: 'Shortlisted tenders', I: Star, tone: 'star', to: 'tasks' as PanelKey },
              { n: configured ? '34' : '—', l: 'New matches this week', I: Target, tone: 'blue', to: 'tasks' as PanelKey },
              { n: '4', l: 'Early pipeline (PINs)', I: GitBranch, tone: 'amber', to: 'tasks' as PanelKey },
              { n: String(overdueCount(tasks)), l: 'Overdue tasks', I: Clock, tone: 'red', to: 'tasks' as PanelKey },
            ].map(({ n, l, I, tone, to }) => (
              <Button key={l} className={`db-st t-${tone}`} onClick={() => go(to)}><span className="ic"><I size={17} /></span><span><strong>{n}</strong><small>{l}</small></span></Button>
            ))}
          </div>

          <div className="db-split">
          {panel('tasks',
            <><div className="db-tabs">{['All', 'Overdue', 'Setup', 'Tenders', 'Alerts'].map((t) => <Button key={t} className={taskTab === t ? 'on' : ''} onClick={() => setTaskTab(t)}>{t}</Button>)}</div><Button variant="ghost" size="sm" className="db-tmgmt" onClick={() => setDrawer('tasks')}>Go to task management<ArrowRight size={13} /></Button></>,
            <div className="db-tasks">
              <div className="db-tsum"><span className="u"><b>{tasks.filter((t) => t.due === 'Overdue').length}</b> overdue</span><span><b>{tasks.filter((t) => t.due !== 'Overdue' && t.due !== 'Next week').length}</b> due this week</span><span><b>{tasks.length}</b> open in total</span></div>
              <ul>{shown.map(taskRow)}</ul>
            </div>, 'db-tasks-card')}
          <div className="d3-tipcol"><aside className="db-card d3-tips" aria-label="Tips for success">
            <header className="db-ch"><h2><Lightbulb size={18} className="db-amb" />Tips for success</h2></header>
            <ul className="d3-tip-list">{tips.map((t) => <li key={t.title}><CheckCircle2 size={15} /><span>{t.text}</span><Button variant="ghost" size="sm" onClick={() => t.to === 'search' ? go('search') : setDrawer(t.to)}>{t.action}<ArrowRight size={12} /></Button></li>)}</ul>
          </aside>
          <Button variant="ghost" className="db-card d3-guide-tile" onClick={openGuide}><span className="ic"><BookOpen size={20} /></span><span><strong>Full platform guide</strong><small>Step-by-step navigation for every feature · 30 pages</small></span><ArrowRight size={16} /></Button>
          <div className="d3-help-row" aria-label="Help">
            <a className="db-card d3-help" href="mailto:support@tenderbase.co.uk?subject=Tenderbase%20support%20request"><span className="ic"><LifeBuoy size={18} /></span><span><strong>Support</strong><small>Talk to our team</small></span></a>
            <a className="db-card d3-help d3-help-issue" href="mailto:support@tenderbase.co.uk?subject=Report%20an%20issue%20-%20Dashboard&body=What%20happened%3A%0A%0AWhere%20on%20the%20page%3A%0A%0AWhat%20you%20expected%3A%0A"><span className="ic"><Flag size={18} /></span><span><strong>Report an issue</strong><small>Something not working?</small></span></a>
          </div></div>
          </div>
          <section className="d3-actions" aria-label="Quick actions"><header><Zap size={24} /><div><h2>Quick actions</h2><p>Get started with the most common tasks.</p></div></header><div className="d3-action-grid">
            {shortcuts.map((sc) => { const I = ({ 'Advanced search': Search, 'Saved searches & alerts': Bell, 'Buyer intelligence': Building2, 'Competitor tracker': Radar, 'PIN & pipeline tracking': GitBranch, 'Bid writing support': Award } as Record<string, typeof Search>)[sc.title] ?? Search;
              return <Button key={sc.title} asChild variant="ghost" className={`d3-action${sc.group === 'Manage' ? ' a-pipeline' : ''}`}><a href={sc.href}><I size={24} /><span>{sc.title}</span></a></Button>; })}
            <Button variant="ghost" className="d3-action" onClick={() => setDrawer('folder')}><FolderOpen size={24} /><span>Create folder</span></Button>
            <Button variant="ghost" className="d3-action" onClick={() => setDrawer('team')}><Users size={24} /><span>Invite team</span></Button>
          </div></section>
        </div>
      </div>
      {drawer && <div className={`db-ov${drawer === 'guide' ? ' d3-ov-guide' : ''}`} onClick={() => setDrawer(null)}>
        <div className={`db-drawer${drawer === 'guide' ? ' wide d3-guide-drawer' : ''}`} role="dialog" aria-modal="true" aria-label={drawer === 'guide' ? 'Platform guide' : drawer === 'tasks' ? 'Task management' : drawer === 'folder' ? 'Create folder' : drawer === 'team' ? 'Invite team' : 'Tender profile'} onClick={(e) => e.stopPropagation()}>
          <header><h2>{drawer === 'guide' ? (guideMode === 'howto' ? <>How to {configured ? 'review ' : 'set up your '}<span className="tb-accent">{configured ? 'matching tenders' : 'tender profile'}</span></> : <>Platform <span className="tb-accent">guide</span></>) : drawer === 'tasks' ? <>Task <span className="tb-accent">management</span></> : drawer === 'folder' ? <>Create folder</> : drawer === 'team' ? <>Invite team</> : <>Tune your <span className="tb-accent">tender profile</span></>}</h2><Button aria-label="Close" onClick={() => setDrawer(null)}><X size={16} /></Button></header>
          {drawer === 'folder' || drawer === 'team' ? <form className="d3-mini-form" onSubmit={(e) => { e.preventDefault(); setDrawer(null); }}><label>{drawer === 'folder' ? 'Folder name' : 'Email address'}<input required type={drawer === 'team' ? 'email' : 'text'} placeholder={drawer === 'folder' ? 'e.g. Electrical frameworks' : 'colleague@company.com'} /></label><p className="db-muted">{drawer === 'folder' ? 'Preview a folder for organising your shortlisted tenders.' : 'Preview a team invitation for collaborating on your bids.'}</p><Button type="submit">{drawer === 'folder' ? 'Preview folder' : 'Preview invitation'}<ArrowRight size={14} /></Button></form> : drawer === 'tasks' ? <div className="db-tasks db-tasks-all">
            <div className="db-tsum"><span className="u"><b>{tasks.filter((t) => t.due === 'Overdue').length}</b> overdue</span><span><b>{tasks.filter((t) => t.due !== 'Overdue' && t.due !== 'Next week').length}</b> due this week</span><span><b>{tasks.length}</b> open in total</span></div>
            <ul>{tasks.map(taskRow)}</ul>
            <form className="db-tadd" onSubmit={(e) => e.preventDefault()}><Plus size={15} /><input placeholder="Add a task for a tender…" aria-label="New task" /><Button type="submit">Add task</Button></form>
          </div> : drawer === 'profile' ? <div className="db-prof">
            <div className="db-bar"><i style={{ width: `${pct}%` }} /></div><p className="db-muted">Profile {pct}% complete. A fuller profile brings sharper matches.</p>
            {([['CPV categories', profile.cpv], ['Keywords', profile.keywords], ['Locations', profile.regions]] as const).map(([h, list]) => <div key={h}><h3>{h}</h3><div className="db-chips">{list.map((c) => <span key={c}>{c}</span>)}<Button><Plus size={12} />Add</Button></div></div>)}
            <h3>Checklist</h3>
            <ul className="db-check">{setup.map((s) => { const d = done.includes(s.key); return <li key={s.key}><Button className={d ? 'done' : ''} onClick={() => setDone((x) => d ? x.filter((y) => y !== s.key) : [...x, s.key])}>{d ? <CheckCircle2 size={15} /> : <Circle size={15} />}{s.label}</Button></li>; })}</ul>
            <Button className="db-pri" onClick={() => setDrawer(null)}>Save changes</Button>
          </div> : guideMode === 'howto' ? <div className="db-gd d3-howto">
            <nav><small className="db-muted">{configured ? 'Platform guide · page 8' : 'Platform guide · pages 2–7'}</small><b>{configured ? 'Your matching tenders' : 'Set up your tender profile'}</b>
              <ul>{(configured ? ['Where your matches are listed', 'How the match quality is shown', 'Open a tender to review it'] : ['Find your Tender Profile Settings', 'Choose CPV categories', 'Add keywords, locations and buyers', 'Set alerts and save your profile']).map((t) => <li key={t}><Check size={13} />{t}</li>)}</ul>
              {!configured && <Button className="db-pri" onClick={() => setDrawer('profile')}><Settings2 size={14} />Set up profile now</Button>}
              <Button variant="ghost" size="sm" onClick={() => setGuideMode('full')}><BookOpen size={14} />Open full guide</Button></nav>
            <iframe title={configured ? 'How to review matching tenders' : 'How to set up your tender profile'} src={`${(configured ? matchingGuide : profileGuide).url}#view=FitH`} key={String(configured)} />
          </div> : <div className="db-gd">
            <nav>{guideSections.map((g, i) => <Button key={g.title} className={guideTab === i ? 'on' : ''} onClick={() => setGuideTab(i)}><small>Section {i + 1} · pages {g.pages}</small><b>{g.title}</b></Button>)}
              <ul>{guideSections[guideTab]?.items.map((t) => <li key={t}><Check size={13} />{t}</li>)}</ul>
              <a className="db-pri" href={guideAsset.url} target="_blank" rel="noreferrer"><Download size={14} />Download PDF</a></nav>
            <iframe title="Tenderbase platform guide" src={`${guideAsset.url}#page=${guideSections[guideTab]?.start ?? 1}&view=FitH`} key={guideTab} />
          </div>}
        </div>
      </div>}
    </div>
  );
}
