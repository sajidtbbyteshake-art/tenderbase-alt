import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Archive, Bell, Bookmark, Check, ChevronDown, ClipboardCheck, FileSearch, FolderKanban, LayoutDashboard, ListTodo, Plug, Radar, Search, Send, Sparkles, Target, Users, Zap, Radio, Gavel, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NoticeTag } from './notice-tag';
import { tm } from './tender-management-content';

const Html = ({ html, as: T = 'p' }: { html: string; as?: 'p' | 'span' }) => <T dangerouslySetInnerHTML={{ __html: html }} />;
const toolIcons: LucideIcon[] = [Sparkles, Target, Bell, Radar, Send, ListTodo];
const wsIcons: LucideIcon[] = [Bookmark, Archive, ListTodo, LayoutDashboard, Plug];
const flowIcons: LucideIcon[] = [Radio, Zap, Gavel, Users];
const addonIcons: LucideIcon[] = [FileSearch, ClipboardCheck];

function Head({ title, copy }: { title: string; copy?: string }) {
  return <div className="tm-head"><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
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

export function TenderManagement() {
  const [faq, setFaq] = useState(0);
  return <div className="tm">
    <section className="tm-hero tm-hero-c"><div className="tb-wrap">
      <span className="tm-pill">Tender management</span>
      <h1>{tm.hero.title}</h1>
      <p className="tm-lead">{tm.hero.copy}</p>
      <ul className="tm-ticks">{tm.hero.points.map(p => <li key={p}><Check size={15} />{p}</li>)}</ul>
      <div className="tm-ctas">{tm.hero.actions.map((a, i) => <Button key={a.text} variant={i ? 'outline' : 'default'} asChild><a href={a.href}>{a.text}{!i && <ArrowRight size={16} />}</a></Button>)}</div>
      <p className="tm-note">{tm.hero.note}</p>
      <nav className="tm-jump" aria-label="On this page">{[['Key features', '#tools'], ['Additional features', '#workspace'], ['Why us', '#why-tenderbase'], ['FAQ', '#faqs']].map(([l, h]) => <a key={h} href={h}>{l}</a>)}</nav>
    </div></section>

    <section className="tm-sec" id="tools"><div className="tb-wrap">
      <Head title={tm.tools.title} copy={tm.tools.copy} />
      <div className="tm-grid6">{tm.tools.items.map((t, i) => <article key={t.title} className="tm-tcard">
        <div className="tm-tviz" aria-hidden="true"><ToolViz i={i} /></div>
        <h3>{t.title}</h3><p>{t.copy}</p>
        <Button asChild size="sm"><a href={t.href}>Learn more</a></Button>
      </article>)}</div>
    </div></section>

    <section className="tm-sec tm-soft" id="workspace"><div className="tb-wrap">
      <Head title={tm.workspace.title} copy={tm.workspace.copy} />
      <div className="tm-ws">{tm.workspace.items.map((w, i) => { const I = wsIcons[i]!; return <article key={w.title} className="tm-card"><span className="tm-badge sm"><I size={17} /></span><h3>{w.title}</h3><Html html={w.copy} /></article>; })}</div>
      <div className="tm-center-note"><Html html={tm.workspace.note} /></div>
    </div></section>

    <section className="tm-why tm-sec" id="why-tenderbase" aria-labelledby="tm-why-title"><div className="tb-wrap"><div className="tm-why-box">
      <div className="tm-why-copy"><span className="tm-pill">Why Tenderbase</span><h2 id="tm-why-title">One feed. Six tools. <span>Every stage.</span></h2></div>
      <dl className="tm-why-stats">
        <div><dt>Thousands</dt><dd>of official portals in one feed</dd></div>
        <div><dt>6</dt><dd>tools from search to submission</dd></div>
        <div><dt>UK & Ireland</dt><dd>tenders, scored and tracked</dd></div>
        <div><dt>14 days</dt><dd>free trial, no payment today</dd></div>
      </dl>
    </div></div></section>

    <section className="tm-sec"><div className="tb-wrap">
      <Head title={tm.flow.title} copy={tm.flow.copy} />
      <ol className="tm-flow">{tm.flow.items.map((f, i) => { const I = flowIcons[i]!; return <li key={f.title}><span className="tm-step"><I size={18} /></span><small>Step {i + 1}</small><h3>{f.title}</h3><Html html={f.copy} /></li>; })}</ol>
    </div></section>

    <section className="tm-sec tm-soft"><div className="tb-wrap">
      <Head title={tm.addons.title} copy={tm.addons.copy} />
      <div className="tm-addons">{tm.addons.items.map((a, i) => { const I = addonIcons[i]!; return <article key={a.title} className="tm-card row"><span className="tm-badge"><I size={20} /></span><div><h3>{a.title}</h3><Html html={a.copy} /></div></article>; })}</div>
      <div className="tm-center-note"><a className="tm-link" href={tm.addons.link.href}>{tm.addons.link.text}<ArrowUpRight size={15} /></a></div>
    </div></section>

    <section className="tm-sec" id="faqs"><div className="tb-wrap tm-faq-wrap">
      <Head title={tm.faqs.title} />
      <div className="tm-faqs">{tm.faqs.items.map((f, i) => <div key={f.q} className="tm-faq" data-open={faq === i}>
        <button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}><span>{f.q}</span><ChevronDown size={18} /></button>
        {faq === i && <p>{f.a}</p>}
      </div>)}</div>
    </div></section>

    <section className="tm-cta"><div className="tb-wrap">
      <h2>{tm.cta.title}</h2><p>{tm.cta.copy}</p>
      <div className="tm-ctas">{tm.cta.actions.map((a, i) => <Button key={a.text} variant={i ? 'outline' : 'secondary'} asChild><a href={a.href}>{a.text}</a></Button>)}</div>
      <Html html={tm.cta.note} />
    </div></section>
  </div>;
}
