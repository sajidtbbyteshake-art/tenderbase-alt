import { useMemo, useRef, useState } from 'react';
import { Search, Clock, BarChart3, ListChecks, Sparkles, Target, Award, Bell, Bookmark, BookmarkCheck, Building2, ArrowRight, CheckCircle2, Circle, X, Home, Star, Folder, CalendarDays } from 'lucide-react';
import { tenders, closing, intel, pipeline, tasks, setup, goals, matchLabel, type GoalKey, type Match, type PanelKey } from './dashboard-data';

const goalIcons: Record<GoalKey, typeof Search> = { find: Search, deadline: Clock, intel: BarChart3, bids: ListChecks, improve: Sparkles };
const panelTitles: Record<PanelKey, string> = { matches: 'Matching Tenders', closing: 'Closing Soon', intel: 'Market Intelligence', pipeline: 'Tender Pipeline', tasks: 'Team Tasks' };

export function Dashboard() {
  const [goal, setGoal] = useState<GoalKey | null>(null);
  const [filter, setFilter] = useState<'all' | Match>('all');
  const [intelTab, setIntelTab] = useState('All');
  const [saved, setSaved] = useState<number[]>([]);
  const [done, setDone] = useState<string[]>(setup.filter((s) => s.done).map((s) => s.key));
  const [hideSetup, setHideSetup] = useState(false);
  const refs = useRef<Partial<Record<PanelKey, HTMLElement | null>>>({});
  const searchRef = useRef<HTMLInputElement>(null);

  const g = goal ? goals[goal] : null;
  const focus = (p: PanelKey) => g ? (g.panels.includes(p) ? ' is-hl' : ' is-dim') : '';
  const go = (to: PanelKey | 'search') => {
    if (to === 'search') { window.scrollTo({ top: 0, behavior: 'smooth' }); searchRef.current?.focus(); return; }
    refs.current[to]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const pick = (k: GoalKey) => {
    setGoal(k);
    if (k === 'improve') setFilter('po');
    if (k === 'find') setFilter('ex');
    const first = goals[k].panels[0];
    if (first) setTimeout(() => go(first), 80);
  };
  const list = useMemo(() => tenders.filter((t) => filter === 'all' || t.m === filter), [filter]);
  const count = (m: Match) => tenders.filter((t) => t.m === m).length;
  const pct = Math.round((done.length / setup.length) * 100);
  const pipeMax = Math.max(...pipeline.map((p) => p.n));

  const panel = (k: PanelKey, extra: React.ReactNode, body: React.ReactNode, cls = '') => (
    <section ref={(el) => { refs.current[k] = el; }} className={`db-card${focus(k)} ${cls}`} aria-label={panelTitles[k]}>
      <header className="db-ch"><h2>{panelTitles[k]}</h2>{extra}<a className="db-va">View all</a></header>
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

          <section className="db-guide" aria-label="Guidance">
            <div className="db-gh">
              <div><span className="db-eyebrow">Your guide</span><h2>{g ? g.headline : 'What would you like to do today?'}</h2>
                {!g && <p>Pick a goal and the dashboard will focus on what matters for it.</p>}</div>
              {g && <button className="db-reset" onClick={() => { setGoal(null); setFilter('all'); }}><X size={14} />Show everything</button>}
            </div>
            <div className="db-goals">
              {(Object.keys(goals) as GoalKey[]).map((k) => { const I = goalIcons[k]; return (
                <button key={k} className={`db-goal${goal === k ? ' on' : ''}`} onClick={() => pick(k)} aria-pressed={goal === k}>
                  <span className="ic"><I size={16} /></span><span><b>{goals[k].label}</b><small>{goals[k].sub}</small></span>
                </button>); })}
            </div>
            {g && <ol className="db-steps">
              {g.steps.map((s, i) => <li key={s.t}><i>{i + 1}</i><div><strong>{s.t}</strong><p>{s.p}</p><button onClick={() => go(s.to)}>{s.cta}<ArrowRight size={13} /></button></div></li>)}
            </ol>}
          </section>

          <div className="db-focus">
            <div className="db-next">
              <span className="ic"><Target size={18} /></span>
              <div><span className="db-eyebrow">Next best action</span><strong>2 strong matches need a bid / no-bid decision this week</strong><p>Electrical Works Framework (14 days left) and Pool Bunker Construction (21 days left).</p></div>
              <button onClick={() => { setFilter('ex'); go('matches'); }}>Review now<ArrowRight size={14} /></button>
            </div>
            {!hideSetup && pct < 100 && <div className="db-setup">
              <div className="db-setup-h"><strong>Get more from Tenderbase</strong><span>{pct}%</span><button aria-label="Hide checklist" onClick={() => setHideSetup(true)}><X size={13} /></button></div>
              <div className="db-bar"><i style={{ width: `${pct}%` }} /></div>
              <ul>{setup.map((s) => { const d = done.includes(s.key); return (
                <li key={s.key}><button className={d ? 'done' : ''} onClick={() => setDone((x) => d ? x.filter((y) => y !== s.key) : [...x, s.key])}>
                  {d ? <CheckCircle2 size={15} /> : <Circle size={15} />}{s.label}</button></li>); })}</ul>
            </div>}
          </div>

          <div className="db-stats">
            {[
              { n: '14', l: 'New matches today', I: Target, tone: 'teal', to: 'matches' as PanelKey },
              { n: '2', l: 'Decisions due in 14–21 days', I: Clock, tone: 'red', to: 'closing' as PanelKey },
              { n: '9', l: 'In your pipeline', I: ListChecks, tone: 'amber', to: 'pipeline' as PanelKey },
              { n: '5', l: 'Competitor awards this week', I: Award, tone: 'blue', to: 'intel' as PanelKey },
            ].map(({ n, l, I, tone, to }) => (
              <button key={l} className={`db-st t-${tone}`} onClick={() => go(to)}><span className="ic"><I size={17} /></span><span><strong>{n}</strong><small>{l}</small></span></button>
            ))}
            <button className="db-st db-alert" onClick={() => setDone((x) => x.includes('alerts') ? x : [...x, 'alerts'])}>
              <span className="ic"><Bell size={17} /></span><span><strong>{done.includes('alerts') ? 'Alerts on' : 'Set up alerts'}</strong><small>Get new matches by email</small></span>
            </button>
          </div>

          <div className="db-grid">
            {panel('matches',
              <div className="db-tabs" role="tablist">
                <button className={filter === 'all' ? 'on' : ''} onClick={() => setFilter('all')}>All {tenders.length}</button>
                {(['ex', 'gd', 'po'] as Match[]).map((m) => <button key={m} className={filter === m ? 'on' : ''} onClick={() => setFilter(m)}>{matchLabel[m]} {count(m)}</button>)}
              </div>,
              <div>{list.slice(0, 4).map((t) => { const s = saved.includes(t.id); return (
                <div className="db-row" key={t.id}>
                  <span className={`db-b m-${t.m}`}>{matchLabel[t.m]}</span>
                  <div className="db-ti"><a>{t.title}</a><small>{t.buyer} · {t.value} · {t.type}</small></div>
                  <div className={`db-dl${t.urgent ? ' u' : ''}`}>{t.due}<em>{t.left} days left</em></div>
                  <button className={`db-save${s ? ' on' : ''}`} onClick={() => setSaved((x) => s ? x.filter((y) => y !== t.id) : [...x, t.id])}>
                    {s ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}{s ? 'Saved' : 'Save'}</button>
                </div>); })}<a className="db-viewall" href="/search-tenders">View all {list.length} matches<ArrowRight size={13} /></a></div>, 'db-wide')}

            {panel('closing', <CalendarDays size={15} className="db-muted" />,
              <div>{closing.map((c) => (
                <div className="db-dd" key={c.title}><div className={`db-day${c.urgent ? ' u' : ''}`}>{c.day}<b>{c.d}</b></div><div><strong>{c.title}</strong><small>{c.sub}</small></div></div>
              ))}</div>)}
          </div>

          {panel('intel',
            <div className="db-tabs">{['All', 'Buyers', 'Competitors', 'PINs', 'Awards'].map((t) => <button key={t} className={intelTab === t ? 'on' : ''} onClick={() => setIntelTab(t)}>{t}</button>)}</div>,
            <div>{intel.filter((i) => intelTab === 'All' || i.kind === intelTab).map((i) => (
              <div className="db-row top" key={i.title}><span className="db-fi">{i.kind === 'Awards' ? <Award size={15} /> : i.kind === 'Buyers' ? <Building2 size={15} /> : i.kind === 'PINs' ? <Clock size={15} /> : <BarChart3 size={15} />}</span>
                <div className="db-ti"><strong>{i.title}</strong><small>{i.sub}</small></div><span className="db-tag">{i.when}</span></div>
            ))}</div>, 'db-mb')}

          <div className="db-g2">
            {panel('pipeline', null,
              <div className="db-pipe">{pipeline.map((p, i) => (
                <div key={p.stage} className={`s${i}`}><strong>{p.n}</strong><span>{p.stage}</span><i style={{ width: `${(p.n / pipeMax) * 100}%` }} /></div>
              ))}</div>)}
            {panel('tasks', null,
              <div>{tasks.map((t) => (
                <label className="db-tk" key={t.title}><input type="checkbox" /><div className="db-ti"><strong>{t.title}</strong><small>{t.pri} priority</small></div><span className={t.due === 'Overdue' ? 'u' : ''}>{t.due}</span></label>
              ))}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
