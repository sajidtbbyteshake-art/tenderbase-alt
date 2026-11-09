import { Fragment } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Check, ChevronRight, CalendarClock, Search, SlidersHorizontal, Bell, Target, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from './header';
import { Preserved } from './preserved';
import content from './tm-feature-content.json';
import { FeatureVisual, featureIcons, type FeatureKind } from './tm-feature-visuals';

const demo = 'https://calendly.com/d/cvrs-3g7-trn/tenderbase-presentation';
const basePath = '/services/tender-management';
const paths = ['/services/tender-management', '/services/tender-management/advanced-tender-search', '/services/tender-management/tender-scoring-system', '/services/tender-management/saved-search-tenders-alert', '/services/tender-management/track-pin-pipeline', '/services/tender-management/tender-alerts-service'] as const;
type Item = { title: string; copy: string; link?: { text: string; href: string } };
type Section = { label: string; title: string; copy: string; items: Item[]; buttons?: string[]; note?: string };
const sectionId = (s: Section) => ({ 'What It Fixes': 'benefits', 'How It Works': 'how-it-works', 'Related Features': 'related-features', 'Match Score vs Buyer Score': 'match-vs-buyer' })[s.label] ?? 'key-features';

export function ServiceLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string | undefined }) {
  const [url, hash] = href.split('#');
  const path = paths.find(p => p === url);
  return path ? <Link to={path} {...(hash ? { hash } : {})} className={className}>{children}</Link> : <a href={href} className={className}>{children}</a>;
}

function Copy({ text, links }: { text: string; links: Record<string, string> }) {
  const anchors = Object.keys(links).filter(a => text.includes(a)).sort((a,b) => b.length-a.length);
  if (!anchors.length) return <>{text}</>;
  const escaped = anchors.map(a => a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return <>{text.split(new RegExp(`(${escaped.join('|')})`, 'g')).map((part,i) => <Fragment key={i}>{links[part] ? <ServiceLink href={links[part]}>{part}</ServiceLink> : part}</Fragment>)}</>;
}

function Actions({ labels }: { labels: string[] }) {
  return <div className="tm-ctas">{labels.map((label,i) => <Button key={label} variant={i ? 'outline' : 'default'} asChild><a href={i ? demo : 'https://tenderbase.co.uk/signup'}>{i ? <CalendarClock size={16} /> : null}{label}{!i && <ArrowRight size={16} />}</a></Button>)}</div>;
}

export function featureHead(kind: FeatureKind) {
  const p = content[kind];
  const url = `https://tenderbase-alt.lovable.app${basePath}/${p.slug}`;
  return { meta: [{ title: p.metaTitle }, { name: 'description', content: p.metaDescription }, { property: 'og:title', content: p.metaTitle }, { property: 'og:description', content: p.metaDescription }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: url }, { name: 'twitter:card', content: 'summary_large_image' }], links: [{ rel: 'canonical', href: url }] };
}

const stepIcons: LucideIcon[] = [Search, SlidersHorizontal, Bell, Target];

function relatedFeatureIcon(item: Item): LucideIcon {
  const feature = Object.values(content).find(p => item.link?.href === `${basePath}/${p.slug}`);
  return feature ? featureIcons[feature.kind as FeatureKind] : ArrowUpRight;
}

export function TmFeaturePage({ kind }: { kind: FeatureKind }) {
  const p = content[kind];
  const sections: Section[] = p.sections;
  const Icon = featureIcons[kind];
  const cta = sections.find(s => s.label === 'Final CTA');
  return <><Header /><main className="tm tf">
    <section className="tm-hero"><div className="tb-wrap">
      <nav className="tf-breadcrumb" aria-label="Breadcrumb"><ServiceLink href={basePath}>Tender management</ServiceLink><ChevronRight size={13} /><span>{p.label}</span></nav>
      <div className="tm-hero-grid"><div><span className="tm-pill">{p.label}</span><h1>{p.hero.title}</h1><p className="tm-lead">{p.hero.copy}</p><ul className="tm-ticks">{p.hero.points.map(point => <li key={point}><Check size={16} />{point}</li>)}</ul><Actions labels={p.hero.buttons} /><p className="tm-note">{p.hero.note}</p></div><FeatureVisual kind={kind} /></div>
      <nav className="tm-jump" aria-label="On this page">{sections.filter(s => s.label !== 'Final CTA').map(s => <Button asChild key={s.label} variant="ghost"><a href={`#${sectionId(s)}`}>{s.label}</a></Button>)}</nav>
    </div></section>
    {sections.filter(s => s.label !== 'Final CTA').map((s, si) => {
      const how = s.label === 'How It Works';
      const related = s.label === 'Related Features';
      const details = sectionId(s) === 'key-features';
      return <section key={s.title} id={sectionId(s)} className={`tm-sec${si % 2 === 1 ? ' tm-soft' : ''}`}><div className="tb-wrap">
        <div className="tm-head"><h2>{s.title}</h2><p>{s.copy}</p></div>
        {how ? <ol className="tm-flow tf-flow">{s.items.map((item,i) => { const StepIcon = stepIcons[i] ?? Icon; return <li key={item.title}><span className="tm-step"><StepIcon size={18} /></span><h3>{item.title}</h3><p><Copy text={item.copy} links={p.inlineLinks} /></p></li>; })}</ol> :
        <div className={`tf-grid${details && s.items.length === 6 ? ' tf-grid-three' : ''}${related ? ' tf-related' : ''}`}>{s.items.map((item,i) => { const CardIcon = related ? relatedFeatureIcon(item) : Check; return <article key={item.title} className={`tm-card tf-card${details ? ' tf-detail' : ''}`}>
          {details ? <FeatureVisual kind={kind} compact index={i} /> : <span className="tm-badge sm"><CardIcon size={17} aria-hidden="true" /></span>}
          <h3>{item.title}</h3><p><Copy text={item.copy} links={p.inlineLinks} /></p>
          {item.link && <Button asChild variant="link" className="tf-card-link"><ServiceLink href={item.link.href}>{item.link.text}<ArrowUpRight size={15} /></ServiceLink></Button>}
        </article>; })}</div>}
        {s.note && <div className="tm-center-note"><ServiceLink href={basePath}>{s.note}</ServiceLink></div>}
      </div></section>;
    })}
    {cta && <section className="tm-cta"><div className="tb-wrap"><h2>{cta.title}</h2><p>{cta.copy}</p><Actions labels={cta.buttons ?? []} /><p><Copy text={cta.note ?? ''} links={{ ...p.inlineLinks, 'Book a demo': demo }} /></p></div></section>}
    <nav className="tf-suite tb-wrap" aria-label="Tender management tools"><ServiceLink href={basePath}>Tender management overview</ServiceLink>{Object.values(content).map(feature => <ServiceLink key={feature.slug} href={`${basePath}/${feature.slug}`} className={feature.kind === kind ? 'is-current' : undefined}>{feature.label}</ServiceLink>)}</nav>
  </main><Preserved section="bottom" part="footer" /></>;
}