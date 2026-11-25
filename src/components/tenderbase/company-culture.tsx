import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Handshake, ShieldCheck, Heart, Lightbulb, LockKeyhole, Target, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import content from './company-content.json';

const icons = [Award, Handshake, ShieldCheck, Heart, Lightbulb, LockKeyhole, Target];

export function CompanyCulture() {
  const rail = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const d = content.about.culture;

  function advance(direction: number) {
    const element = rail.current;
    const card = element?.firstElementChild;
    if (!element || !(card instanceof HTMLElement)) return;
    const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0;
    const distance = card.offsetWidth + gap;
    const end = element.scrollWidth - element.clientWidth;
    const next = direction > 0 && element.scrollLeft >= end - 2 ? 0 : direction < 0 && element.scrollLeft <= 2 ? end : element.scrollLeft + direction * distance;
    element.scrollTo({ left: next, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  useEffect(() => {
    if (paused || interacting || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => { if (!document.hidden) advance(1); }, 5500);
    return () => window.clearInterval(timer);
  }, [paused, interacting]);

  return <section className="co-section co-culture" aria-labelledby="culture-title" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
    <div className="co-wrap">
      <div className="co-culture-heading"><div><span className="co-eyebrow">{d.label}</span><h2 id="culture-title">{d.title}</h2></div><div className="co-culture-controls">
        <Button variant="outline" size="icon" aria-label={paused ? 'Play culture cards' : 'Pause culture cards'} title={paused ? 'Play' : 'Pause'} onClick={() => setPaused(value => !value)}>{paused ? <Play size={16} /> : <Pause size={16} />}</Button>
        <Button variant="outline" size="icon" aria-label="Previous culture cards" title="Previous" onClick={() => advance(-1)}><ArrowLeft size={18} /></Button>
        <Button variant="outline" size="icon" aria-label="Next culture cards" title="Next" onClick={() => advance(1)}><ArrowRight size={18} /></Button>
      </div></div>
      <div className="co-culture-rail" ref={rail} role="region" aria-label="Tenderbase corporate values" tabIndex={0}>
        {d.values.map((value, index) => {
          const Icon = icons[index] ?? Award;
          return <article className="co-culture-card" key={value.label}><div className="co-culture-card-top"><Icon size={24} /><span>{value.label}</span></div><h3>{value.title}</h3><p>{value.copy}</p></article>;
        })}
      </div>
    </div>
  </section>;
}