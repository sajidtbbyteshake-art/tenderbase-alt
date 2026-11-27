import { CtaPings } from './platform-tools';
import { dual } from "./dual-title";
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Bell, Bookmark, BookmarkCheck, CalendarClock, Check, ChevronDown, ClipboardCheck, FileSearch, FolderKanban, FolderOpen, GitBranch, ListTodo, Plug, Radar, Search, Send, SlidersHorizontal, Sparkles, Target, Users, Zap, Radio, Gavel, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NoticeTag } from './notice-tag';
import { tm } from './tender-management-content';
import { ServiceLink } from './tm-feature-page';

const Html = ({ html, as: T = 'p' }: { html: string; as?: 'p' | 'span' }) => <T dangerouslySetInnerHTML={{ __html: html }} />;
const toolIcons: LucideIcon[] = [Sparkles, Target, Bell, Radar, Send, ListTodo];
const wsIcons: LucideIcon[] = [Users, Bell, FolderOpen, SlidersHorizontal, BookmarkCheck, Plug];
const flowIcons: LucideIcon[] = [Radio, Zap, Gavel, Users];
const addonIcons: LucideIcon[] = [FileSearch, ClipboardCheck];

function Head({ title, copy }: { title: string; copy?: string }) {
  return <div className="tm-head"><h2>{dual(title)}</h2>{copy && <p>{copy}</p>}</div>;
}

const Bar = ({ w }: { w: number }) => <i className="tm-bar" style={{ width: `${w}%` }} />;

function ToolViz({ i }: { i: number }) {
  if (i === 0) return <div className="tv-stack">
    <div className="tv-search"><Search size={12} /><Bar w={60} /><Sparkles size={12} /></div>
    {[['Excellent', 'Today'], ['Good', '3 days'], ['Potential', 'Month']].map(([m, d]) => <div key={m} className="tv-row"><span className="tv-dot" data-m={m} /><div><Bar w={70} /><Bar w={45} /></div><small>{d}</small></div>)}
  </div>;
  if (i === 1) return <div className="tv-stack">
    {[['Excellent', 92], ['Good', 74], ['Potential', 51]].map(([m, s]) => <div key={m} className="tv-row"><div style={{ flex: 1 }}><Bar w={60} /><div className="tv-meter"><i style={{ width: `${s}%` }} data-m={m} /></div></div><span className="tm-match" data-m={m}>{m}</span></div>)}
  </div>;
  if (i === 2) return <div className="tv-stack">
    <div className="tv-row"><Bookmark size={13} className="tv-ic" /><div><Bar w={65} /></div><small>Daily</small></div>
    <div className="tv-row"><Bookmark size={13} className="tv-ic" /><div><Bar w={50} /></div><small>Weekly</small></div>
    <div className="tv-alert"><Bell size={13} />3 new matches</div>
  </div>;
  if (i === 3) return <div className="tv-pipe">
    {(['PIN', 'Pipeline', 'Pre-Tender', 'Open'] as const).map((s, k) => <div key={s} className="tv-pstep" data-on={k < 3}><NoticeTag>{s}</NoticeTag></div>)}
  </div>;
  if (i === 4) return <div className="tv-phone">
    <span className="tv-notch" />
    {['Email', 'WhatsApp', 'CRM'].map(c => <div key={c} className="tv-note"><Bell size={11} /><div><b>{c}</b><Bar w={80} /></div></div>)}
  </div>;
  return <div className="tv-kanban">
    {['To do', 'In progress', 'Done'].map((c, k) => <div key={c} className="tv-col"><small data-k={k}>{c}</small>{Array.from({ length: 3 - k }).map((_, n) => <div key={n} className="tv-task"><Bar w={80} /><Bar w={50} /></div>)}</div>)}
  </div>;
}

function HeroBoard() {
  const rows = [
    { t: 'Highways maintenance framework', m: 'Excellent', s: 'Open' as const, d: '12 days left' },
    { t: 'Digital records platform', m: 'Good', s: 'PIN' as const, d: 'Expected Mar' },
    { t: 'School estate refurbishment', m: 'Potential', s: 'Pipeline' as const, d: 'Renewal 2027' },
  ];
  return <div className="tm-board" aria-hidden="true">
    <div className="tm-board-search"><Search size={15} /><span>Road resurfacing work in the North West</span><Sparkles size={15} /></div>
    <div className="tm-board-rows">{rows.map(r => <div key={r.t} className="tm-board-row"><div><strong>{r.t}</strong><small className="tm-board-meta"><NoticeTag>{r.s}</NoticeTag><span>{r.d}</span></small></div><span className="tm-match" data-m={r.m}>{r.m}</span></div>)}</div>
    <div className="tm-board-foot"><span><Bell size={14} />2 new alerts</span><span><FolderKanban size={14} />Shortlist · 3</span><span><ListTodo size={14} />Tasks · 5 due</span></div>
  </div>;
}

export function TenderManagement() {
  const [faq, setFaq] = useState(0);
  return <div className="tm">
    <section className="tm-hero"><div className="tb-wrap">
      <div className="tm-hero-grid">
        <div>
          <h1>{dual(tm.hero.title)}</h1>
          <p className="tm-lead">{tm.hero.copy}</p>
          <ul className="tm-ticks">{tm.hero.points.map(p => <li key={p}><Check size={15} />{p}</li>)}</ul>
          <div className="tm-ctas">{tm.hero.actions.map((a, i) => <Button key={a.text} variant={i ? 'outline' : 'default'} asChild><a href={a.href}>{a.text}{!i && <ArrowRight size={16} />}</a></Button>)}</div>
          <p className="tm-note">{tm.hero.note}</p>
        </div>
        <HeroBoard />
      </div>
    </div></section>
    <nav className="tm-jump tm-jump-sticky" aria-label="On this page">{[['Key features', '#tools'], ['Additional features', '#workspace'], ['FAQ', '#faqs']].map(([l, h]) => <Button asChild key={h} variant="ghost"><a href={h}>{l}</a></Button>)}</nav>

    <section className="tm-sec" id="tools"><div className="tb-wrap">
      <Head title={tm.tools.title} copy={tm.tools.copy} />
      <div className="tm-grid6">{tm.tools.items.map((t, i) => <article key={t.title} className="tm-tcard">
        <div className="tm-tviz" aria-hidden="true"><ToolViz i={i} /></div>
        <h3>{t.title}</h3><p>{t.copy}</p>
        <Button asChild size="sm"><ServiceLink href={t.href}>Learn more</ServiceLink></Button>
      </article>)}</div>
    </div></section>

    <section className="tm-sec tm-soft" id="workspace"><div className="tb-wrap">
      <Head title={tm.workspace.title} copy={tm.workspace.copy} />
      <div className="tm-ws">{tm.workspace.items.map((w, i) => { const I = wsIcons[i] ?? FolderKanban; return <article key={w.title} className="tm-card"><span className="tm-badge" aria-hidden="true"><I size={23} strokeWidth={1.8} /></span><h3>{w.title}</h3><Html html={w.copy} />{w.href && <Button asChild variant="link" className="h-auto whitespace-normal px-0 text-left justify-start"><ServiceLink href={w.href}>{w.link}<ArrowUpRight size={15} /></ServiceLink></Button>}</article>; })}</div>
    </div></section>

    <section className="tm-sec"><div className="tb-wrap">
      <Head title={tm.flow.title} copy={tm.flow.copy} />
      <ol className="tm-flow">{tm.flow.items.map((f, i) => { const I = flowIcons[i]!; return <li key={f.title}><span className="tm-step"><I size={18} /></span><small>Step {i + 1}</small><h3>{f.title}</h3><Html html={f.copy} /></li>; })}</ol>
    </div></section>

    <section className="tm-sec tm-soft"><div className="tb-wrap">
      <Head title={tm.addons.title} copy={tm.addons.copy} />
      <div className="tm-addons">{tm.addons.items.map((a, i) => { const I = addonIcons[i]!; return <article key={a.title} className="tm-card row"><span className="tm-badge"><I size={20} /></span><div><h3>{a.title}</h3><Html html={a.copy} /></div></article>; })}</div>
      <div className="tm-center-note"><Button asChild variant="outline" className="tm-outline-cta"><a href={tm.addons.link.href}>{tm.addons.link.text}<ArrowUpRight size={16} /></a></Button></div>
    </div></section>

    <section className="tm-sec tm-faq-section" id="faqs" aria-labelledby="tm-faq-heading"><div className="tb-wrap tm-faq-wrap">
      <aside className="tm-faq-aside">
        <h2 id="tm-faq-heading">{dual(tm.faqs.title)}</h2>
        <div className="tm-faq-demo">
          <Html html={tm.cta.note} />
          <Button asChild><a href={tm.hero.actions[1]?.href}><CalendarClock size={16} />{tm.hero.actions[1]?.text}<ArrowUpRight size={15} /></a></Button>
        </div>
      </aside>
      <div className="tm-faqs">{tm.faqs.items.map((f, i) => <div key={f.q} className="tm-faq" data-open={faq === i}>
        <h3><Button variant="ghost" className="tm-faq-trigger" id={`tm-faq-question-${i}`} aria-expanded={faq === i} aria-controls={`tm-faq-answer-${i}`} onClick={() => setFaq(faq === i ? -1 : i)}><span className="tm-faq-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><span className="tm-faq-label">{f.q}</span><span className="tm-faq-toggle" aria-hidden="true"><ChevronDown size={16} /></span></Button></h3>
        <div id={`tm-faq-answer-${i}`} role="region" aria-labelledby={`tm-faq-question-${i}`} hidden={faq !== i}><p>{f.a}</p></div>
      </div>)}</div>
    </div></section>

    <section className="tm-cta"><CtaPings /><div className="tb-wrap">
      <h2>{dual(tm.cta.title)}</h2><p>{tm.cta.copy}</p>
      <div className="tm-ctas">{tm.cta.actions.map((a, i) => <Button key={a.text} variant={i ? 'outline' : 'secondary'} asChild><a href={a.href}>{a.text}</a></Button>)}</div>
    </div></section>
  </div>;
}
