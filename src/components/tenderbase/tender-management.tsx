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

function HeroBoard() {
  const rows = [
    { t: 'Highways maintenance framework', m: 'Excellent', s: 'Open' as const },
    { t: 'Digital records platform', m: 'Good', s: 'PIN' as const },
    { t: 'School estate refurbishment', m: 'Potential', s: 'Pipeline' as const },
  ];
  return <div className="tm-board" aria-hidden="true">
    <div className="tm-board-search"><Search size={15} /><span>Road resurfacing work in the North West</span><Sparkles size={15} /></div>
    <div className="tm-board-rows">{rows.map(r => <div key={r.t} className="tm-board-row"><div><strong>{r.t}</strong><small><NoticeTag>{r.s}</NoticeTag></small></div><span className="tm-match" data-m={r.m}>{r.m}</span></div>)}</div>
    <div className="tm-board-foot"><span><FolderKanban size={14} />Shortlist · 3</span><span><ListTodo size={14} />Tasks · 5 due</span></div>
  </div>;
}

export function TenderManagement() {
  const [tool, setTool] = useState(0);
  const [faq, setFaq] = useState(0);
  const T = tm.tools.items[tool]!;
  const ActiveIcon = toolIcons[tool]!;
  return <div className="tm">
    <section className="tm-hero"><div className="tb-wrap tm-hero-grid">
      <div>
        <span className="tm-pill">Tender management</span>
        <h1>{tm.hero.title}</h1>
        <p className="tm-lead">{tm.hero.copy}</p>
        <ul className="tm-ticks">{tm.hero.points.map(p => <li key={p}><Check size={15} />{p}</li>)}</ul>
        <div className="tm-ctas">{tm.hero.actions.map((a, i) => <Button key={a.text} variant={i ? 'outline' : 'default'} asChild><a href={a.href}>{a.text}{!i && <ArrowRight size={16} />}</a></Button>)}</div>
        <p className="tm-note">{tm.hero.note}</p>
      </div>
      <HeroBoard />
    </div></section>

    <section className="tm-sec"><div className="tb-wrap">
      <Head title={tm.tools.title} copy={tm.tools.copy} />
      <div className="tm-tools">
        <div className="tm-tool-list" role="tablist" aria-label="Tender management tools">{tm.tools.items.map((t, i) => { const I = toolIcons[i]!; return <button key={t.title} role="tab" aria-selected={tool === i} onClick={() => setTool(i)} className="tm-tool-tab"><I size={17} /><span>{t.title}</span></button>; })}</div>
        <div className="tm-tool-panel" role="tabpanel" key={tool}>
          <span className="tm-badge"><ActiveIcon size={20} /></span>
          <h3>{T.title}</h3><p>{T.copy}</p>
          <a className="tm-link" href={T.href}>{T.link}<ArrowUpRight size={15} /></a>
        </div>
      </div>
    </div></section>

    <section className="tm-sec tm-soft" id="workspace"><div className="tb-wrap">
      <Head title={tm.workspace.title} copy={tm.workspace.copy} />
      <div className="tm-ws">{tm.workspace.items.map((w, i) => { const I = wsIcons[i]!; return <article key={w.title} className="tm-card"><span className="tm-badge sm"><I size={17} /></span><h3>{w.title}</h3><Html html={w.copy} /></article>; })}</div>
      <div className="tm-center-note"><Html html={tm.workspace.note} /></div>
    </div></section>

    <section className="tm-why" aria-labelledby="tm-why-title"><div className="tb-wrap"><div className="tm-why-box">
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

    <section className="tm-sec"><div className="tb-wrap tm-faq-wrap">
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
