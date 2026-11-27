import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Search, Sparkles, Lock, Check, ArrowRight, Star, AlertCircle, Radar, ListChecks, LifeBuoy, BookOpen, Lightbulb, Plus, LayoutDashboard, FileSearch, Building2, Users, Bell, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { focus, path, shortcuts, stages, stats, tasks, tips, type Stage } from './dashboard2-data';

const statIcons = [Star, Sparkles, Radar, AlertCircle];
const navItems = [[LayoutDashboard, 'Home'], [FileSearch, 'Tenders'], [Building2, 'Buyers'], [Users, 'Suppliers'], [ListChecks, 'Tasks'], [Bell, 'Alerts'], [Settings, 'Settings']] as const;
const filters = ['All', 'Overdue', 'Bid prep', 'Compliance', 'Buyer contact'];

export function Dashboard2() {
  const [stage, setStage] = useState<Stage>('new');
  const [filter, setFilter] = useState('All');
  const [doneTasks, setDoneTasks] = useState<string[]>([]);
  const f = focus[stage];
  const allSteps = path.flatMap((p) => p.steps);
  const doneCount = allSteps.filter((s) => s.done.includes(stage)).length;
  const pct = Math.round((doneCount / allSteps.length) * 100);
  const shown = stage === 'active' ? tasks.filter((t) => filter === 'All' || (filter === 'Overdue' ? t.due === 'Overdue' : t.cat === filter)) : [];

  return (
    <div className="d2 min-h-screen bg-muted/40 text-foreground">
      <div className="flex">
        <aside className="hidden md:flex w-16 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-4 sticky top-0 h-screen">
          <div className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground font-bold">T</div>
          {navItems.map(([Icon, label], i) => (
            <button key={label} title={label} aria-label={label} className={`grid h-10 w-10 place-items-center rounded-xl transition ${i === 0 ? 'bg-accent text-primary' : 'text-muted-foreground hover:bg-muted'}`}><Icon className="h-5 w-5" /></button>
          ))}
        </aside>

        <main className="flex-1 min-w-0 px-4 py-5 md:px-8 md:py-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">Dashboard preview · sample data</p>
            <div role="tablist" aria-label="Preview user stage" className="inline-flex rounded-full border border-border bg-card p-1 text-sm">
              {stages.map((s) => (
                <button key={s.key} role="tab" aria-selected={stage === s.key} onClick={() => setStage(s.key)} className={`rounded-full px-3 py-1.5 transition ${stage === s.key ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{s.label}</button>
              ))}
            </div>
          </div>

          {/* AI search */}
          <section className="mx-auto max-w-3xl text-center">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">What are you bidding for <span className="tb-accent">next?</span></h1>
            <form className="mt-4 flex items-center gap-2 rounded-2xl border border-border bg-card p-2 shadow-sm" onSubmit={(e) => e.preventDefault()}>
              <Sparkles className="ml-2 h-5 w-5 text-primary shrink-0" />
              <input aria-label="Describe the work you want" placeholder="e.g. Electrical maintenance frameworks in Scotland over £500k" className="flex-1 min-w-0 bg-transparent px-2 py-2 text-sm outline-none" />
              <Button asChild size="sm" className="rounded-xl"><Link to="/search-tenders"><Search className="h-4 w-4" /> <span className="hidden sm:inline">Search</span></Link></Button>
            </form>
            <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs">
              {['NHS facilities', 'Solar PV', 'Highways', 'IT support'].map((q) => <span key={q} className="rounded-full border border-border bg-card px-3 py-1 text-muted-foreground">{q}</span>)}
            </div>
          </section>

          {/* Focus + progress */}
          <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">{f.eyebrow}</p>
              <h2 className="mt-2 text-xl md:text-2xl font-bold">{f.title}</h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">{f.text}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button asChild className="rounded-full"><a href={f.href}>{f.cta} <ArrowRight className="h-4 w-4" /></a></Button>
                <Button variant="outline" className="rounded-full">{f.secondary}</Button>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">Your Tenderbase path</h2>
                <span className="text-sm font-semibold text-primary">{pct}%</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} /></div>
              <ul className="mt-4 space-y-3">
                {path.map((p) => (
                  <li key={p.phase}>
                    <p className={`d2-tone-${p.tone} text-xs font-semibold uppercase tracking-wide`}>{p.phase}</p>
                    <ul className="mt-1 space-y-1">
                      {p.steps.map((s) => { const d = s.done.includes(stage); return (
                        <li key={s.title} className="flex items-center gap-2 text-sm">
                          <span className={`grid h-5 w-5 place-items-center rounded-full border ${d ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}>{d && <Check className="h-3 w-3" />}</span>
                          <span className={d ? 'text-muted-foreground line-through' : ''}>{s.title}</span>
                        </li>); })}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats[stage].map((s, i) => { const Icon = statIcons[i] ?? Star; return (
              <div key={s.label} title={s.locked ? 'Set up your profile to see matches' : undefined} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <span className={`d2-badge d2-badge-${i} grid h-9 w-9 place-items-center rounded-xl`}><Icon className={`h-4 w-4 ${i === 0 ? 'd2-star' : ''}`} /></span>
                  {s.locked && <Lock className="h-4 w-4 text-muted-foreground" />}
                </div>
                <p className="mt-3 text-2xl font-bold">{s.value}</p>
                <p className="text-sm font-medium">{s.label}</p>
                <p className="text-xs text-muted-foreground">{s.note}</p>
              </div>); })}
          </section>

          {/* Tasks + rail */}
          <section className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
            <div id="tasks" className="min-w-0 rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">Tasks</h2>
                <div className="flex max-w-full min-w-0 gap-1 overflow-x-auto text-xs">
                  {filters.map((x) => <button key={x} onClick={() => setFilter(x)} className={`whitespace-nowrap rounded-full px-3 py-1 ${filter === x ? 'bg-accent text-primary font-semibold' : 'text-muted-foreground hover:bg-muted'}`}>{x}</button>)}
                </div>
              </div>
              {shown.length === 0 ? (
                <div className="mt-6 rounded-xl border border-dashed border-border p-8 text-center">
                  <ListChecks className="mx-auto h-8 w-8 text-primary" />
                  <p className="mt-2 font-medium">{stage === 'active' ? 'No tasks in this view' : 'No tasks yet'}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Shortlist a tender, then add tasks like bid decisions, pricing or compliance documents.</p>
                </div>
              ) : (
                <ul className="mt-4 divide-y divide-border">
                  {shown.map((t) => { const d = doneTasks.includes(t.title); return (
                    <li key={t.title} className="flex items-center gap-3 py-3">
                      <button aria-label={`Mark ${t.title} done`} onClick={() => setDoneTasks((v) => d ? v.filter((x) => x !== t.title) : [...v, t.title])} className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border ${d ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}>{d && <Check className="h-3 w-3" />}</button>
                      <div className="min-w-0 flex-1">
                        <p className={`truncate text-sm font-medium ${d ? 'line-through text-muted-foreground' : ''}`}>{t.title}</p>
                        <p className="truncate text-xs text-muted-foreground">{t.tender}</p>
                      </div>
                      <span className={`d2-pri-${t.pri.toLowerCase()} hidden sm:inline rounded-full px-2 py-0.5 text-xs`}>{t.pri}</span>
                      <span className={`whitespace-nowrap text-xs ${t.due === 'Overdue' ? 'd2-overdue font-semibold' : 'text-muted-foreground'}`}>{t.due}</span>
                    </li>); })}
                </ul>
              )}
              <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input aria-label="New task" placeholder="Add a task…" className="flex-1 min-w-0 rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
                <Button size="sm" variant="outline" className="rounded-xl"><Plus className="h-4 w-4" /> Add</Button>
              </form>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-border bg-card p-5">
                <h2 className="font-semibold">Quick shortcuts</h2>
                <ul className="mt-3 grid gap-1">
                  {shortcuts.map((s) => (
                    <li key={s.title}><a href={s.href} className="group flex items-center justify-between rounded-lg px-2 py-2 text-sm hover:bg-muted">
                      <span><span className="mr-2 text-xs text-muted-foreground w-20 inline-block">{s.group}</span>{s.title}</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                    </a></li>
                  ))}
                </ul>
              </div>
              <div className="d2-tip rounded-2xl border p-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide"><Lightbulb className="h-4 w-4" /> Tip for you</p>
                <p className="mt-2 text-sm">{tips[stage][0]}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a href="#guide" className="rounded-2xl border border-border bg-card p-4 text-sm hover:border-primary"><BookOpen className="h-5 w-5 text-primary" /><p className="mt-2 font-medium">Platform guide</p></a>
                <a href="#support" className="rounded-2xl border border-border bg-card p-4 text-sm hover:border-primary"><LifeBuoy className="h-5 w-5 text-primary" /><p className="mt-2 font-medium">Get support</p></a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
