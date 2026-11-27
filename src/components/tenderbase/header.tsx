import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/tenderbase-correct-logo.png.asset.json';
import { navigationMenus } from './navigation-data';

export function Header() {
  const [open, setOpen] = useState<number | null>(null);
  const [group, setGroup] = useState(0);
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const current = open === null ? undefined : navigationMenus[open];
  const selected = current?.groups[group];
  const single = !!current && current.groups.length === 1;
  const cancelClose = () => { if (timer.current) clearTimeout(timer.current); };
  const show = (index: number) => { cancelClose(); if (index !== open) setGroup(0); setOpen(index); };
  const close = () => { setOpen(null); setMobile(false); };
  useEffect(() => {
    const outside = (event: PointerEvent) => { if (event.target instanceof Node && !root.current?.contains(event.target)) close(); };
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('pointerdown', outside); if (timer.current) clearTimeout(timer.current); };
  }, []);
  const keyboard = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      const index = open;
      close();
      if (index !== null) root.current?.querySelector<HTMLButtonElement>(`#tb-nav-${index}`)?.focus();
    }
  };
  return <header ref={root} className="tb-header" onKeyDown={keyboard} onMouseEnter={cancelClose} onMouseLeave={() => { timer.current = setTimeout(() => setOpen(null), 220); }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}>
    <div className="tb-header-bar">
      <a href="/" aria-label="Tenderbase home" className="tb-header-brand"><img src={logo.url} alt="Tenderbase" width="175" height="48" /></a>
      <nav aria-label="Main navigation" className={`tb-header-nav${mobile ? ' is-mobile-open' : ''}`}>
        <Button variant="ghost" asChild onMouseEnter={() => setOpen(null)}><a href="/search-tenders">Search Tenders</a></Button>
        {navigationMenus.map((menu, index) => <Button key={menu.label} variant="ghost" id={`tb-nav-${index}`} className="tb-nav-trigger" aria-expanded={open === index} aria-controls="tb-mega-menu" onMouseEnter={() => { if (window.matchMedia('(min-width: 1024px)').matches) show(index); }} onClick={() => open === index ? setOpen(null) : show(index)} onKeyDown={event => { if (event.key === 'ArrowDown') { event.preventDefault(); show(index); requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>('.tb-menu-group')?.focus()); } }}>{menu.label}<ChevronDown size={14} /></Button>)}
        <Button variant="ghost" asChild onMouseEnter={() => setOpen(null)}><a href="/pricing">Pricing</a></Button>
        <Button variant="ghost" asChild className="tb-nav-login"><a href="https://tenderbase.co.uk/login">Log in</a></Button>
      </nav>
      <div className="tb-header-actions"><Button variant="outline" asChild className="tb-header-login"><a href="https://tenderbase.co.uk/login">Log in</a></Button><Button asChild className="tb-header-trial"><a href="https://tenderbase.co.uk/signup">Start free trial</a></Button><Button variant="ghost" size="icon" className="tb-header-mobile" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} onClick={() => { setMobile(!mobile); setOpen(null); }}>{mobile ? <X size={22} /> : <Menu size={22} />}</Button></div>
    </div>
    {current && selected && <div id="tb-mega-menu" className={`tb-mega-menu${single ? ' is-single' : ''}`} aria-label={`${current.label} menu`}>
      {!single && <div className="tb-menu-sidebar"><p className="tb-menu-eyebrow">Explore {current.label}</p><div role="tablist" aria-label={`${current.label} categories`} aria-orientation="vertical">{current.groups.map((category, index) => <Button key={category.label} variant="ghost" className="tb-menu-group" role="tab" id={`tb-group-${index}`} aria-selected={group === index} aria-controls="tb-menu-content" tabIndex={group === index ? 0 : -1} onClick={() => setGroup(index)} onMouseEnter={() => setGroup(index)} onFocus={() => setGroup(index)} onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + current.groups.length) % current.groups.length; setGroup(next); root.current?.querySelector<HTMLButtonElement>(`#tb-group-${next}`)?.focus(); } }}><category.icon size={19} strokeWidth={1.7} /><span>{category.label}</span><ChevronRight size={15} /></Button>)}</div></div>}
      <div className="tb-menu-main" role={single ? undefined : 'tabpanel'} id="tb-menu-content" aria-labelledby={single ? undefined : `tb-group-${group}`}><div className="tb-menu-content-heading"><p className="tb-menu-eyebrow">{single ? `Explore ${current.label}` : selected.label}</p><Button variant="ghost" size="icon" aria-label="Close dropdown" onClick={() => { const index = open; setOpen(null); root.current?.querySelector<HTMLButtonElement>(`#tb-nav-${index}`)?.focus(); }}><X size={17} /></Button></div><div className="tb-menu-items">{selected.items.map(entry => <Button key={entry.title} variant="ghost" asChild className="tb-menu-item"><a href={entry.href} onClick={close}><span className={`tb-menu-icon${entry.warm ? ' is-warm' : ''}`}><entry.icon size={23} strokeWidth={1.65} /></span><span className="tb-menu-item-copy"><strong>{entry.title}</strong><span>{entry.description}</span></span><ArrowRight size={16} className="tb-menu-item-arrow" /></a></Button>)}</div></div>
    </div>}
  </header>;
}