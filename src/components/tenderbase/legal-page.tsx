import { Header } from './header';
import { SiteFooter } from './site-footer';
import './legal-page.css';

export type LegalBlock = { h?: string; p?: string[]; list?: string[] };
export type LegalSection = { title: string; blocks: LegalBlock[] };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+|[\w.]+@[\w.]+\.\w+)/g);
  return <>{parts.map((p, i) => /^https?:/.test(p) ? <a key={i} href={p} target="_blank" rel="noreferrer">{p}</a>
    : /@/.test(p) && /^[\w.]+@/.test(p) ? <a key={i} href={`mailto:${p}`}>{p}</a> : p)}</>;
}

export function LegalPage({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: LegalSection[] }) {
  return <>
    <Header />
    <main className="lg">
      <section className="lg-hero">
        <p className="lg-eyebrow">Legal</p>
        <h1>{title}</h1>
        <p>{intro}</p>
        <span className="lg-updated">Last updated: {updated}</span>
      </section>
      <div className="lg-body">
        <nav className="lg-toc" aria-label="Contents">
          <details open>
            <summary>Contents</summary>
            <ol>{sections.map(s => <li key={s.title}><a href={`#${slug(s.title)}`}>{s.title}</a></li>)}</ol>
          </details>
        </nav>
        <article className="lg-doc">
          {sections.map(s => <section key={s.title} id={slug(s.title)} className="lg-sec">
            <h2>{s.title}</h2>
            {s.blocks.map((b, i) => <div key={i} className="lg-block">
              {b.h && <h3>{b.h}</h3>}
              {b.p?.map((t, j) => <p key={j}><Linkify text={t} /></p>)}
              {b.list && <ul>{b.list.map((t, j) => <li key={j}><Linkify text={t} /></li>)}</ul>}
            </div>)}
          </section>)}
        </article>
      </div>
    </main>
    <SiteFooter />
  </>;
}
