import { useEffect, useRef } from 'react';
import original from './original-sections.json';
import { SiteFooter } from './site-footer';

export function Preserved({ section, part }: { section: keyof typeof original; part?: 'content' | 'footer' }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const click = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('button') : null;
      if (!target) return;
      if (target.matches('.bid-toggle')) {
        const open = target.getAttribute('aria-expanded') !== 'true';
        target.setAttribute('aria-expanded', String(open));
        root.querySelector('#bid-flow')?.setAttribute('data-open', String(open));
      }
      if (target.closest('.search-tags')) {
        const input = root.querySelector<HTMLInputElement>('.hero-search input');
        if (input) { input.value = target.textContent?.trim() ?? ''; input.focus(); }
      }
      if (target.matches('[aria-label="Next review"], [aria-label="Previous review"]')) {
        const viewport = root.querySelector<HTMLElement>('.review-viewport');
        viewport?.scrollBy({ left: target.getAttribute('aria-label') === 'Next review' ? 360 : -360, behavior: 'smooth' });
      }
      if (target.matches('.nav-trigger')) {
        const names: Record<string, string> = { Platform: '#platform', Solutions: '#teams', Sectors: 'https://tenderbase.co.uk/search-by-service/', Resources: 'https://tenderbase.co.uk/resources/' };
        const link = names[target.textContent?.trim() ?? ''];
        if (link?.startsWith('#')) document.querySelector(link)?.scrollIntoView({ behavior: 'smooth' });
        else if (link) window.location.href = link;
      }
      if (target.matches('.mobile-menu-button')) {
        const open = target.getAttribute('aria-expanded') !== 'true';
        target.setAttribute('aria-expanded', String(open));
        root.querySelector('.main-nav')?.classList.toggle('tb-mobile-open', open);
      }
    };
    root.addEventListener('click', click);
    return () => root.removeEventListener('click', click);
  }, [section]);
  const html = original[section];
  const footerStart = html.indexOf('<footer');
  const content = footerStart >= 0 && part ? (part === 'footer' ? html.slice(footerStart) : html.slice(0, footerStart)) : html;
  if (part === 'footer') return <SiteFooter />;
  return <div ref={ref} className="preserved" dangerouslySetInnerHTML={{ __html: content }} />;
}