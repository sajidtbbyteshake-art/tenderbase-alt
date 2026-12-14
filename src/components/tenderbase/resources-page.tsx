import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, BookOpen, Check, ChevronRight, Clock3, Copy, Linkedin, Search, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from './header';
import { SiteFooter } from './site-footer';
import content from './resources-content.json';
import teamsThumbnail from '@/assets/featured-teams.jpg.asset.json';
import { filterResourcePosts, type ResourcePost } from './resources-utils';
import './resources-page.css';

const articleUrl = 'https://tenderbase-alt.lovable.app/resources/how-to-spot-uk-it-tender-opportunities';

function PostCard({ post }: { post: ResourcePost }) {
  return <a href={post.href} className="rs-post">
    <div className="rs-post-image"><img src={post.image} alt="" loading="lazy" /></div>
    <div className="rs-post-copy"><span className="rs-category">{post.category}</span><h2>{post.title}</h2><div className="rs-meta"><span>{post.date}</span>{post.readTime && <><span aria-hidden="true">·</span><span>{post.readTime}</span></>}</div><span className="rs-read">Read article {post.href.startsWith('https:') ? <ArrowUpRight size={16} /> : <ArrowRight size={16} />}</span></div>
  </a>;
}

export function ResourcesHub() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(content.posts.map(post => post.category))];
  const posts = filterResourcePosts(content.posts, search, category);
  return <><Header /><main className="rs-page">
    <section className="rs-hub-top"><div className="rs-wrap"><nav className="rs-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><span>Resources</span></nav><span className="rs-eyebrow"><BookOpen size={16} />Learning & guides</span><h1>Blogs & Resources</h1><p>Procurement guides, industry news and practical advice for public sector tendering.</p></div></section>
    <section className="rs-wrap rs-library"><div className="rs-library-toolbar"><div className="rs-tabs" role="group" aria-label="Article categories">{categories.map(c => <Button key={c} variant="ghost" aria-pressed={category === c} onClick={() => setCategory(c)}>{c === 'All' ? 'All articles' : c}</Button>)}</div><label className="rs-search"><Search size={18} /><input aria-label="Search articles" type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search articles" /></label></div>
      {posts.length > 0 ? <div className="rs-post-grid">{posts.map(post => <PostCard key={post.href} post={post} />)}</div> : <div className="rs-empty"><Search size={26} /><h2>No articles found</h2><p>Try another search or select all articles.</p><Button variant="outline" onClick={() => { setSearch(''); setCategory('All'); }}>Clear filters</Button></div>}
      <div className="rs-library-bottom"><p>More guides from the Tenderbase library</p><Button asChild variant="outline"><a href="https://tenderbase.co.uk/resources/">Browse the full archive<ArrowUpRight size={16} /></a></Button></div>
    </section><section className="rs-guide-band"><div className="rs-wrap"><div><span className="rs-eyebrow">Your tender workflow</span><h2>How Tenderbase Works</h2><p>From finding opportunities to organising tenders and preparing your bid.</p></div><Button asChild><Link to="/how-tenderbase-works">Explore the workflow<ArrowRight size={16} /></Link></Button></div></section>
  </main><SiteFooter /></>;
}

function Contents({ active }: { active: string }) {
  return <nav className="rs-toc" aria-label="Article contents"><p>On this page</p><ol>{content.sections.map((section, i) => <li key={section.id}><a href={`#${section.id}`} aria-current={active === section.id ? 'location' : undefined}><span>{String(i + 1).padStart(2, '0')}</span>{section.title}</a></li>)}</ol></nav>;
}

function ShareArticle() {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => { if (!copied) return; const timer = setTimeout(() => setCopied(false), 2500); return () => clearTimeout(timer); }, [copied]);
  async function copy() {
    try { await navigator.clipboard.writeText(articleUrl); setCopied(true); setFailed(false); }
    catch { setFailed(true); }
  }
  return <div className="rs-share"><p>Share this article</p><div><Button asChild variant="outline" size="icon" aria-label="Share on LinkedIn" title="Share on LinkedIn"><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`} target="_blank" rel="noopener noreferrer"><Linkedin size={17} /></a></Button><Button asChild variant="outline" size="icon" aria-label="Share on X" title="Share on X"><a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(content.title)}`} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">𝕏</span></a></Button><Button variant="outline" size="icon" aria-label="Copy article link" title="Copy article link" onClick={copy}>{copied ? <Check size={17} /> : <Copy size={17} />}</Button></div><span role="status">{copied ? 'Link copied' : failed ? 'Copy the address from your browser.' : ''}</span></div>;
}

function CtaCard() {
  const cta = content.cta;
  return <div className="rs-trial"><span className="rs-eyebrow">{cta.eyebrow}</span><h2>{cta.title}</h2><p>{cta.description}</p><Button asChild><a href={cta.primaryHref}>{cta.primaryLabel}<ArrowRight size={16} /></a></Button><Link className="rs-text-link" to="/search-tenders">{cta.secondaryLabel}<ArrowRight size={14} /></Link></div>;
}

function FeaturedPosts() {
  const posts = [...content.posts.filter(post => post.href !== `/resources/${content.slug}`), {
    title: 'Tenderbase now integrates with Microsoft Teams!',
    href: 'https://tenderbase.co.uk/resources/tenderbase-now-integrates-with-microsoft-teams/',
    image: teamsThumbnail.url,
    category: 'Technical',
  }];
  return <section className="rs-featured" aria-label="Featured Posts"><h2>Featured Posts</h2><div className="rs-featured-list">{posts.map(post => <a className="rs-featured-post" href={post.href} key={post.href} title={post.title}><img src={post.image} alt="" width={78} height={58} loading="lazy" /><div><span>{post.category}</span><h3>{post.title}</h3></div></a>)}</div></section>;
}

export function ResourceArticle() {
  const [active, setActive] = useState(content.sections[0]?.id ?? '');
  useEffect(() => {
    const headings = Array.from(document.querySelectorAll<HTMLElement>('.rs-article-section'));
    const update = () => {
      let next = headings[0]?.id ?? '';
      for (const heading of headings) { if (heading.getBoundingClientRect().top <= 240) next = heading.id; }
      setActive(next);
    };
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <><Header /><main className="rs-page">
    <div className="rs-wrap"><nav className="rs-crumb rs-article-crumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><Link to="/resources">Resources</Link><ChevronRight size={14} /><span>UK IT tender opportunities</span></nav></div>
    <header className="rs-article-header"><span className="rs-category">{content.category}</span><h1>{content.title}</h1><div className="rs-byline"><span className="rs-author-icon"><UserRound size={19} /></span><div><strong>{content.author}</strong><div className="rs-meta"><time dateTime={content.published}>{content.date}</time><span aria-hidden="true">·</span><Clock3 size={13} /><span>{content.readTime}</span></div></div></div></header>
    <div className="rs-wrap rs-reading-grid"><aside className="rs-left-rail"><Contents active={active} /></aside>
      <article className="rs-article-body"><img className="rs-cover" src={content.image} alt={content.imageAlt} fetchPriority="high" /><details className="rs-mobile-toc"><summary>On this page</summary><Contents active={active} /></details>
        <div className="rs-prose rs-intro" dangerouslySetInnerHTML={{ __html: content.intro }} />
        <section className="rs-takeaways"><h2><BookOpen size={20} />Key takeaways</h2><ul>{content.takeaways.map(point => <li key={point}><Check size={16} /><span>{point}</span></li>)}</ul></section>
        {content.sections.map(section => <section key={section.id} id={section.id} className="rs-article-section rs-prose"><h2>{section.title}</h2><div dangerouslySetInnerHTML={{ __html: section.html }} /></section>)}
        <div className="rs-author-footer"><span className="rs-author-icon"><UserRound size={23} /></span><div><strong>{content.author}</strong><p>Procurement guides and industry news.</p></div></div><div className="rs-mobile-cta"><CtaCard /></div><div className="rs-mobile-share"><ShareArticle /><FeaturedPosts /></div>
      </article><aside className="rs-right-rail"><div className="rs-aside-sticky"><CtaCard /><ShareArticle /><FeaturedPosts /></div></aside></div>
    <section className="rs-related"><div className="rs-wrap"><div className="rs-section-heading"><div><span className="rs-eyebrow">Keep reading</span><h2>Related articles</h2></div><Button asChild variant="ghost"><Link to="/resources">All resources<ArrowRight size={16} /></Link></Button></div><div className="rs-post-grid">{content.posts.filter(post => post.href !== `/resources/${content.slug}`).slice(0, 3).map(post => <PostCard key={post.href} post={post} />)}</div></div></section>
  </main><SiteFooter /></>;
}