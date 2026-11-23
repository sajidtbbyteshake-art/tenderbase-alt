import { useRef, useState } from 'react';
import { Zap, Search, Clock, BookOpen, LifeBuoy, Check, Lightbulb, Users, Plus, Download, FolderOpen, GitBranch, BarChart3, ListChecks, Sparkles, Target, Award, Bell, Bookmark, Building2, ArrowRight, CheckCircle2, Circle, X, Home, Star, Folder, Bookmark as BookmarkIcon, Compass, Radar, UserSearch, BellRing, LineChart, ChevronLeft, ChevronRight, Lock as LockIcon, Settings2 } from 'lucide-react';
import { tasks, setup, journey, stepOrder, profile, guideSections, type StepKey, type PanelKey } from './dashboard-data';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import laptopArt from '@/assets/dashboard3-teal-laptop.png.asset.json';
import skylineArt from '@/assets/dashboard3-teal-skyline.png.asset.json';
import guideAsset from '@/assets/tenderbase-platform-guide.pdf.asset.json';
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
  const [taskTab, setTaskTab] = useState('All');
  const [configured, setConfigured] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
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
  const tips = [
    { title: 'Find your best-fit tenders', text: 'Narrow your search by sector, location and contract value.', action: 'Advanced search', to: 'search' },
    { title: 'Stay ahead of new opportunities', text: 'Save your searches and get alerts for relevant tenders.', action: 'Set up alerts', to: 'profile' },
    { title: 'Keep your shortlist organised', text: 'Group opportunities into folders for your next bid.', action: 'Create folder', to: 'folder' },
    { title: 'Keep your bids moving', text: 'Review upcoming deadlines and clear overdue tasks.', action: 'Review tasks', to: 'tasks' },
  ] as const;
  const tip = tips[tipIndex] ?? tips[0];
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
            <div><h1>Welcome back, TF!</h1><p>Your public sector tendering workspace.</p><div className="db-state d3-profile-state" role="group" aria-label="Preview profile state"><Button className={!configured ? 'on' : ''} onClick={() => setConfigured(false)}>New user</Button><Button className={configured ? 'on' : ''} onClick={() => setConfigured(true)}>Profile set up</Button></div></div>
            <form className="db-search d3-top-search" onSubmit={(e) => { e.preventDefault(); window.location.href = '/search-tenders'; }}><Sparkles size={16} /><input ref={searchRef} placeholder="Describe the tenders you’re looking for…" aria-label="AI search" /><Button type="submit" size="sm" aria-label="AI Search"><ArrowRight size={16} /></Button></form>
            <img src={skylineArt.url} alt="" className="d3-skyline" />
          </header>
          <section className="d3-intro" aria-label="Find, manage and win">
            <div className="d3-intro-copy"><h2>Find, manage and win<br />more public sector contracts</h2><p>Discover relevant tenders, organise opportunities<br className="d3-desktop-break" /> and track your bid journey — all in one place.</p>
              <div className="d3-hero-next" aria-label="Your next step"><span className="db-eyebrow">Your next step</span><strong>{configured ? 'Review your matching tenders' : 'Set up your tender profile'}</strong><p>{configured ? '14 matched opportunities are ready to explore.' : 'Add your sectors and regions to unlock relevant matches.'}</p><div className="d3-intro-actions"><Button size="sm" onClick={() => configured ? goStep('matches') : setDrawer('profile')}>{configured ? <Target size={15} /> : <Settings2 size={15} />}{configured ? 'Review matches' : 'Set up profile'}<ArrowRight size={14} /></Button><Button variant="ghost" size="sm" onClick={() => setDrawer('guide')}><BookOpen size={15} />Take a quick tour</Button></div></div>
            </div>
            <img src={laptopArt.url} alt="Laptop checklist and target" className="d3-laptop" />
            <ul className="d3-benefits">{['Access UK & Ireland tenders', 'Get real-time alerts', 'Manage your pipeline', 'Collaborate with your team'].map(t => <li key={t}><CheckCircle2 size={16} />{t}</li>)}</ul>
          </section>

          <section className="db-journey" aria-label="Your Tenderbase journey">
            <div className="db-gh"><div><h2>Your Tenderbase <span className="tb-accent">journey</span></h2><p>Pick a step and the dashboard highlights what you need for it.</p></div>
              {step && <Button className="db-reset" onClick={() => setStep(null)}><X size={14} />Show everything</Button>}</div>
            <ol className="db-tl db-tl4">
              {stepOrder.map((k) => { const j = journey[k]; const I = stepIcons[k]; const locked = k === 'qualify' && !configured;
                return <li key={k} className={step === k ? 'on' : ''}>
                  <div className={`db-tlc s-${k}`} onClick={() => setStep(k)} aria-pressed={step === k} role="button" tabIndex={0}><span className="ic"><I size={16} /></span><strong>{j.title}</strong><p>{j.desc}</p>
                    {locked ? <Lock tip="Set up your tender profile to see matching tenders" onClick={() => setDrawer('profile')}>{j.cta}</Lock>
                      : <Button onClick={(e) => { e.stopPropagation(); setStep(k); goStep(j.to); }}>{j.cta}<ArrowRight size={12} /></Button>}</div>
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
              <Button key={l} className={`db-st t-${tone}`} onClick={() => go(to)}><span className="ic"><I size={17} /></span><span><strong>{n}</strong><small>{l}</small></span></Button>
            ))}
          </div>

          <div className="db-split">
          {panel('tasks',
            <div className="db-tabs">{['All', 'Overdue', 'Bid prep', 'Compliance', 'Buyer contact'].map((t) => <Button key={t} className={taskTab === t ? 'on' : ''} onClick={() => setTaskTab(t)}>{t}</Button>)}</div>,
            <div className="db-tasks">
              <div className="db-tsum"><span className="u"><b>{tasks.filter((t) => t.due === 'Overdue').length}</b> overdue</span><span><b>{tasks.filter((t) => t.due !== 'Overdue' && t.due !== 'Next week').length}</b> due this week</span><span><b>{tasks.length}</b> open in total</span></div>
              <ul>{shown.map(taskRow)}</ul>
              <Button className="db-viewall" onClick={() => setDrawer('tasks')}>View all tasks<ArrowRight size={13} /></Button>
              <form className="db-tadd" onSubmit={(e) => e.preventDefault()}><Plus size={15} /><input placeholder="Add a task for a tender…" aria-label="New task" /><Button type="submit">Add task</Button></form>
            </div>, 'db-tasks-card')}
          <aside className="db-card d3-tips" aria-label="Tips for success">
            <header className="db-ch"><h2><Lightbulb size={18} className="db-amb" />Tips for success</h2><div className="d3-tip-nav"><span>{tipIndex + 1}/{tips.length}</span><Button variant="ghost" size="icon" aria-label="Previous tip" onClick={() => setTipIndex(i => (i + tips.length - 1) % tips.length)}><ChevronLeft size={15} /></Button><Button variant="ghost" size="icon" aria-label="Next tip" onClick={() => setTipIndex(i => (i + 1) % tips.length)}><ChevronRight size={15} /></Button></div></header>
            <div className="d3-tip-content"><strong>{tip.title}</strong><p>{tip.text}</p><Button variant="ghost" size="sm" onClick={() => tip.to === 'search' ? go('search') : setDrawer(tip.to)}>{tip.action}<ArrowRight size={14} /></Button></div>
          </aside>
          </div>
          <section className="d3-actions" aria-label="Quick actions"><header><Zap size={24} /><div><h2>Quick actions</h2><p>Get started with the most common tasks.</p></div></header><div className="d3-action-grid">
            <Button asChild variant="ghost" className="d3-action a-search"><Link to="/search-tenders"><Search size={26} /><span>Search<br />Tenders</span></Link></Button>
            <Button variant="ghost" className="d3-action a-alerts" onClick={() => setDrawer('profile')}><Bell size={26} /><span>Set Up<br />Alerts</span></Button>
            <Button variant="ghost" className="d3-action a-folder" onClick={() => setDrawer('folder')}><FolderOpen size={26} /><span>Create<br />Folder</span></Button>
            <Button asChild variant="ghost" className="d3-action a-pipeline"><a href="/services/tender-management/track-pin-pipeline"><GitBranch size={26} /><span>Open<br />Pipeline</span></a></Button>
            <Button variant="ghost" className="d3-action a-team" onClick={() => setDrawer('team')}><Users size={26} /><span>Invite<br />Team</span></Button>
          </div></section>
        </div>
      </div>
      {drawer && <div className="db-ov" onClick={() => setDrawer(null)}>
        <div className={`db-drawer${drawer === 'guide' ? ' wide' : ''}`} role="dialog" aria-modal="true" aria-label={drawer === 'guide' ? 'Platform guide' : drawer === 'tasks' ? 'All tasks' : drawer === 'folder' ? 'Create folder' : drawer === 'team' ? 'Invite team' : 'Tender profile'} onClick={(e) => e.stopPropagation()}>
          <header><h2>{drawer === 'guide' ? <>Platform <span className="tb-accent">guide</span></> : drawer === 'tasks' ? <>All <span className="tb-accent">tasks</span></> : drawer === 'folder' ? <>Create folder</> : drawer === 'team' ? <>Invite team</> : <>Tune your <span className="tb-accent">tender profile</span></>}</h2><Button aria-label="Close" onClick={() => setDrawer(null)}><X size={16} /></Button></header>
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
          </div> : <div className="db-gd">
            <nav>{guideSections.map((g, i) => <Button key={g.title} className={guideTab === i ? 'on' : ''} onClick={() => setGuideTab(i)}><small>Section {i + 1} · pages {g.pages}</small><b>{g.title}</b></Button>)}
              <ul>{guideSections[guideTab]?.items.map((t) => <li key={t}><Check size={13} />{t}</li>)}</ul>
              <a className="db-pri" href={guideAsset.url} target="_blank" rel="noreferrer"><Download size={14} />Download PDF</a></nav>
            <iframe title="Tenderbase platform guide" src={`${guideAsset.url}#page=${[1, 8, 15][guideTab]}&view=FitH`} key={guideTab} />
          </div>}
        </div>
      </div>}
    </div>
  );
}
