import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Bell, Check, ChevronRight, HardHat, Search, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

const trial = 'https://tenderbase.co.uk/signup';

/** Purpose-drawn sector artwork, keyed by sector, in the same flat teal style as the location maps. */
function ConstructionArt() {
  return (
    <svg viewBox="0 0 1024 768" role="img" aria-label="Illustration of a construction site with a tower crane and buildings under way" className="sector-art">
      <rect width="1024" height="768" fill="var(--background)" />
      <g fill="none" stroke="var(--border)" strokeWidth="2">
        <path d="M0 640h1024M0 520h1024M0 400h1024M0 280h1024M0 160h1024" opacity=".5" />
      </g>
      <circle cx="800" cy="170" r="54" fill="var(--accent)" />
      <path d="M96 300c22-30 70-30 92 0 34-8 62 12 64 40H70c0-22 12-36 26-40z" fill="var(--accent)" />
      {/* tower crane */}
      <g fill="var(--primary)">
        <rect x="246" y="150" width="30" height="490" />
        <rect x="150" y="140" width="520" height="22" />
        <path d="M261 70l-22 70h44z" />
        <rect x="138" y="162" width="88" height="46" />
        <rect x="226" y="628" width="70" height="20" />
      </g>
      <g stroke="var(--primary)" strokeWidth="6" fill="none">
        <path d="M261 78L640 140M261 78L164 140" />
        <path d="M560 162v150" />
      </g>
      <g stroke="var(--background)" strokeWidth="5" fill="none">
        <path d="M246 200l30 44-30 44 30 44-30 44 30 44-30 44 30 44-30 44 30 44" />
        <path d="M300 162l28-22 28 22 28-22 28 22 28-22 28 22 28-22 28 22 28-22 28 22 28-22 28 22" />
      </g>
      <rect x="512" y="312" width="96" height="58" fill="var(--chart-1)" />
      <path d="M548 300h24v12h-24z" fill="var(--primary)" />
      {/* finished block */}
      <g fill="var(--primary)">
        <rect x="652" y="330" width="210" height="310" />
        <rect x="862" y="440" width="96" height="200" opacity=".7" />
      </g>
      <g fill="var(--background)">
        {[0, 1, 2, 3, 4].flatMap((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}-${c}`} x={678 + c * 46} y={360 + r * 52} width="26" height="30" />))}
        {[0, 1, 2].map((r) => <rect key={r} x="884" y={466 + r * 52} width="52" height="24" opacity=".9" />)}
      </g>
      {/* frame under construction */}
      <g stroke="var(--primary)" strokeWidth="12" fill="none">
        <path d="M330 640V410h250v230M330 486h250M330 562h250M455 410v230" />
      </g>
      <g stroke="var(--primary)" strokeWidth="5" fill="none" opacity=".55">
        <path d="M330 410l125 76M455 410l125 76M330 486l125 76M455 486l125 76M330 562l125 78M455 562l125 78" />
      </g>
      <rect x="318" y="398" width="274" height="14" fill="var(--primary)" />
      {/* ground, hoarding and cones */}
      <rect x="0" y="640" width="1024" height="128" fill="var(--accent)" />
      <rect x="0" y="640" width="1024" height="8" fill="var(--primary)" />
      <g>
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={60 + i * 26} y="596" width="26" height="44" fill={i % 2 ? 'var(--background)' : 'var(--chart-1)'} stroke="var(--primary)" strokeWidth="3" />)}
      </g>
      <g fill="var(--chart-1)">
        <path d="M616 640l14-44h8l14 44z" /><path d="M930 700l16-50h8l16 50z" />
      </g>
      <path d="M120 706h240M430 720h180M700 694h150" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" opacity=".3" />
    </svg>
  );
}

export const sectorVisuals = {
  construction: { art: ConstructionArt, icon: HardHat, name: 'Construction', kind: 'Buildings & infrastructure' },
} satisfies Record<string, { art: () => ReactNode; icon: LucideIcon; name: string; kind: string }>;

export function SectorHero({ sector, label, heading, copy, ticks, crumb, listId }: { sector: keyof typeof sectorVisuals; label: string; heading: ReactNode; copy: string; ticks: string[]; crumb?: string | undefined; listId: string }) {
  const v = sectorVisuals[sector];
  const Icon = v.icon;
  return (
    <section className="sb-hero construction-hero sector-hero"><div className="tb-wrap sb-hero-grid"><div>
      <nav className="loc-crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link><ChevronRight size={14} />
        <span>Sectors</span><ChevronRight size={14} />
        {crumb ? <><Link to="/sectors/construction">{v.name}</Link><ChevronRight size={14} /><span aria-current="page">{crumb}</span></> : <span aria-current="page">{v.name}</span>}
      </nav>
      <p className="tb-eyebrow construction-eyebrow"><Icon size={14} />{label}</p>
      <h1>{heading}</h1>
      <p>{copy}</p>
      <div className="sb-ctas"><Button asChild><a href={trial}>Start a free 14-day trial<ArrowRight size={16} /></a></Button><Button variant="outline" asChild><a href={`#${listId}`}><Search size={15} />Search {v.name.toLowerCase()} tenders</a></Button></div>
      <ul className="sb-ticks">{ticks.map((x) => <li key={x}><Check size={14} />{x}</li>)}</ul>
    </div>
      <div className="sb-hero-visual loc-map-visual">
        <div className="loc-map-card"><v.art /></div>
        <span className="construction-float construction-float-top"><Icon size={16} /><span><strong>{v.name}</strong><small>{v.kind}</small></span></span>
        <span className="construction-float construction-float-bottom"><Bell size={14} />Alerts for {v.name}</span>
      </div>
    </div></section>
  );
}
