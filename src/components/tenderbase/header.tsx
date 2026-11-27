import { Fragment, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/tenderbase-correct-logo.png.asset.json';
import { navigationMenus } from './navigation-data';

export function Header() {
  const [open, setOpen] = useState<number | null>(null);
  const [group, setGroup] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [compact, setCompact] = useState(false);
  const [section, setSection] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const current = open === null ? undefined : navigationMenus[open];
  const selected = current?.groups[group];
  const single = !!current && current.groups.length === 1;
  const cancelClose = () => { if (timer.current) clearTimeout(timer.current); };
  const show = (index: number) => { cancelClose(); if (index !== open) setGroup(0); setOpen(index); };
  const close = () => { setOpen(null); setMobile(false); setSection(null); };
  const backToToggle = () => root.current?.querySelector<HTMLButtonElement>('.tb-header-mobile')?.focus();
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => {
      setCompact(mq.matches);
      if (!mq.matches) { setMobile(false); setSection(null); }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    const outside = (event: PointerEvent) => { if (event.target instanceof Node && !root.current?.contains(event.target)) close(); };
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('pointerdown', outside); if (timer.current) clearTimeout(timer.current); };
  }, []);
  useEffect(() => {
    if (!mobile) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [mobile]);
  const keyboard = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      const index = open;
      const wasDrawer = mobile;
      close();
      if (wasDrawer) backToToggle();
      else if (index !== null) root.current?.querySelector<HTMLButtonElement>(`#tb-nav-${index}`)?.focus();
    }
  };
  return <header ref={root} className={`tb-header${mobile ? ' is-drawer-open' : ''}`} onKeyDown={keyboard} onMouseEnter={cancelClose} onMouseLeave={() => { timer.current = setTimeout(() => setOpen(null), 220); }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}>
    <div className="tb-header-bar">
      <a href="/" aria-label="Tenderbase home" className="tb-header-brand"><img src={logo.url} alt="Tenderbase" width="175" height="48" /></a>
      <nav id="tb-mobile-nav" aria-label="Main navigation" className={`tb-header-nav${mobile ? ' is-mobile-open' : ''}`}>
        <div className="tb-drawer-head">
          <a href="/" aria-label="Tenderbase home" className="tb-drawer-brand"><img src={logo.url} alt="Tenderbase" width="132" height="38" /></a>
          <Button variant="ghost" size="icon" aria-label="Close menu" onClick={() => { close(); backToToggle(); }}><X size={20} /></Button>
        </div>
        <Button variant="ghost" asChild onMouseEnter={() => setOpen(null)}><a href="/search-tenders" onClick={close}>Search Tenders</a></Button>
        {navigationMenus.map((menu, index) => <Fragment key={menu.label}>
          <Button variant="ghost" id={`tb-nav-${index}`} className="tb-nav-trigger" aria-expanded={compact ? section === index : open === index} aria-controls={`tb-menu-${index}`} onMouseEnter={() => { if (!compact && window.matchMedia('(min-width: 1024px)').matches) show(index); }} onClick={() => { if (compact) { setOpen(null); setSection(section === index ? null : index); return; } if (open === index) setOpen(null); else show(index); }} onKeyDown={event => { if (event.key === 'ArrowDown' && !compact) { event.preventDefault(); show(index); requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>('.tb-menu-group')?.focus()); } }}>{menu.label}<ChevronDown size={14} /></Button>
          {section === index && <div id={`tb-menu-${index}`} className="tb-drawer-panel">
            {menu.groups.map(category => <div className="tb-drawer-group" key={category.label}>
              <p className="tb-drawer-group-label">{category.label}</p>
              {category.items.map(entry => <a key={entry.title} className="tb-drawer-link" href={entry.href} onClick={close}>{entry.title}</a>)}
            </div>)}
          </div>}
        </Fragment>)}
        <Button variant="ghost" asChild onMouseEnter={() => setOpen(null)}><a href="/pricing" onClick={close}>Pricing</a></Button>
        <Button variant="ghost" asChild className="tb-nav-login"><a href="https://tenderbase.co.uk/login" onClick={close}>Log in</a></Button>
        <div className="tb-drawer-foot"><Button asChild className="tb-drawer-trial"><a href="https://tenderbase.co.uk/signup" onClick={close}>Start free trial</a></Button></div>
      </nav>
      <div className="tb-header-actions"><Button variant="outline" asChild className="tb-header-login"><a href="https://tenderbase.co.uk/login">Log in</a></Button><Button asChild className="tb-header-trial"><a href="https://tenderbase.co.uk/signup">Start free trial</a></Button><Button variant="ghost" size="icon" className="tb-header-mobile" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} aria-controls="tb-mobile-nav" onClick={() => { setMobile(!mobile); setOpen(null); setSection(null); }}>{mobile ? <X size={22} /> : <Menu size={22} />}</Button></div>
    </div>
    {mobile && <button type="button" className="tb-nav-scrim" aria-label="Close menu" onClick={() => { close(); backToToggle(); }} />}
    {current && selected && <div id="tb-mega-menu" className={`tb-mega-menu${single ? ' is-single' : ''}`} aria-label={`${current.label} menu`}>
      {!single && <div className="tb-menu-sidebar"><p className="tb-menu-eyebrow">Explore {current.label}</p><div role="tablist" aria-label={`${current.label} categories`} aria-orientation="vertical">{current.groups.map((category, index) => <Button key={category.label} variant="ghost" className="tb-menu-group" role="tab" id={`tb-group-${index}`} aria-selected={group === index} aria-controls="tb-menu-content" tabIndex={group === index ? 0 : -1} onClick={() => setGroup(index)} onMouseEnter={() => setGroup(index)} onFocus={() => setGroup(index)} onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + current.groups.length) % current.groups.length; setGroup(next); root.current?.querySelector<HTMLButtonElement>(`#tb-group-${next}`)?.focus(); } }}><category.icon size={19} strokeWidth={1.7} /><span>{category.label}</span><ChevronRight size={15} /></Button>)}</div></div>}
      <div className="tb-menu-main" role={single ? undefined : 'tabpanel'} id="tb-menu-content" aria-labelledby={single ? undefined : `tb-group-${group}`}><div className="tb-menu-content-heading"><p className="tb-menu-eyebrow">{single ? `Explore ${current.label}` : selected.label}</p><Button variant="ghost" size="icon" aria-label="Close dropdown" onClick={() => { const index = open; setOpen(null); root.current?.querySelector<HTMLButtonElement>(`#tb-nav-${index}`)?.focus(); }}><X size={17} /></Button></div><div className="tb-menu-items">{selected.items.map(entry => <Button key={entry.title} variant="ghost" asChild className="tb-menu-item"><a href={entry.href} onClick={close}><span className={`tb-menu-icon${entry.warm ? ' is-warm' : ''}`}><entry.icon size={23} strokeWidth={1.65} /></span><span className="tb-menu-item-copy"><strong>{entry.title}</strong><span>{entry.description}</span></span><ArrowRight size={16} className="tb-menu-item-arrow" /></a></Button>)}</div></div>
    </div>}
  </header>;
}
