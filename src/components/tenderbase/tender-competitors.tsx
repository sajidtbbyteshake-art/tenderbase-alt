import { useState } from 'react';
import { Building2, ChevronDown, Lock, Swords } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

// Fictional design-review records. Never treat these as actual bidders or award history.
export const competitorExamples = [
  { name: 'Westbrook Care Services', region: 'West London', contracts: 18, value: '£24.6m', latest: 'Community homecare services', buyers: [{ name: 'Example West London Council', contracts: 6, value: '£8.2m' }, { name: 'Example Community Health Trust', contracts: 3, value: '£4.1m' }] },
  { name: 'Oakfield Home Support', region: 'Greater London', contracts: 12, value: '£16.8m', latest: 'Carers’ short breaks and respite support', buyers: [{ name: 'Example London Borough', contracts: 4, value: '£5.6m' }, { name: 'Example Care Partnership', contracts: 2, value: '£2.8m' }] },
  { name: 'Meadowbridge Care Group', region: 'London & South East', contracts: 26, value: '£38.4m', latest: 'Adult social care framework', buyers: [{ name: 'Example County Council', contracts: 8, value: '£11.2m' }] },
  { name: 'Rivergate Community Care', region: 'West London', contracts: 9, value: '£9.7m', latest: 'Home-based support services', buyers: [{ name: 'Example Local Authority', contracts: 3, value: '£3.2m' }] },
] as const;

export function competitorAccess(guest: boolean, index: number) {
  return { overview: !guest || index < 2, buyers: !guest };
}

export function TenderCompetitors({ guest, onUnlock }: { guest: boolean; onUnlock: () => void }) {
  const [expanded, setExpanded] = useState<string[]>([]);
  return <section id="competitors" aria-labelledby="competitors-heading" className="min-w-0 scroll-mt-28 rounded-xl border border-border bg-card p-3 sm:p-5">
    <header className="flex items-center gap-2"><span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[var(--td-soft)] text-muted-foreground"><Swords size={15} /></span><h2 id="competitors-heading" className="text-[15px] font-semibold text-foreground">Possible bidding competitors</h2><span className="ml-auto rounded-md bg-[var(--td-soft)] px-2 py-1 text-[10px] font-semibold text-primary">Pro</span></header>
    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Compare suppliers with relevant award history—not confirmed bidders. Fictional examples below illustrate the layout.</p>
    <ul className="mt-3 divide-y divide-border" aria-label="Possible competitor examples">{competitorExamples.map((row, index) => {
      const access = competitorAccess(guest, index);
      const open = expanded.includes(row.name);
      const id = `competitor-buyers-${index}`;
      return <li key={row.name} className="py-3 first:pt-0">
        {access.overview ? <>
          <div className="flex items-start gap-2"><Building2 size={15} className="mt-0.5 shrink-0 text-primary" /><div className="min-w-0"><h3 className="text-sm font-semibold text-foreground">{row.name}</h3><p className="mt-0.5 text-[11px] text-muted-foreground">{row.region}</p></div></div>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground"><span><strong className="font-semibold text-foreground">{row.contracts}</strong> awards</span><span><strong className="font-semibold text-primary">{row.value}</strong> awarded value</span></p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">Latest award: <span className="text-foreground">{row.latest}</span></p>
        </> : <div aria-label="Locked competitor overview" className="relative rounded-lg bg-muted/40 p-3"><div aria-hidden="true" className="select-none blur-[4px]"><p className="text-sm font-semibold">Supplier name locked</p><p className="mt-2 text-xs">Relevant awards · Awarded value</p></div><span className="absolute inset-0 flex items-center justify-center gap-1.5 text-xs font-medium text-muted-foreground"><Lock size={12} />Competitor overview locked</span></div>}
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setExpanded(current => open ? current.filter(name => name !== row.name) : [...current, row.name])} className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary">{open ? 'Less details' : 'More details'}<ChevronDown size={13} className={open ? 'rotate-180' : ''} />{guest && <Lock size={11} />}</button>
        {open && <div id={id} className="mt-3 rounded-lg border border-border bg-muted/30 p-3">
          <h4 className="text-xs font-semibold text-foreground">Awarding buyers</h4>
          {access.buyers ? <ul className="mt-2 divide-y divide-border">{row.buyers.map(buyer => <li key={buyer.name} className="grid gap-1 py-2 text-xs sm:grid-cols-[minmax(0,1fr)_auto]"><span className="font-medium text-foreground">{buyer.name}</span><span className="text-muted-foreground">{buyer.contracts} awards · <strong className="font-semibold text-primary">{buyer.value}</strong></span></li>)}</ul> : <><div aria-hidden="true" className="mt-2 select-none space-y-2 blur-[4px] text-xs text-muted-foreground"><p>Awarding authority · contract count · total value</p><p>Buyer award history and relevant contracts</p></div><button type="button" onClick={onUnlock} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary"><Lock size={12} />Unlock awarding buyers</button></>}
        </div>}
      </li>;
    })}</ul>
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-3 text-xs font-medium text-primary"><Link to="/supplier/tracker">Browse suppliers</Link><Link to="/services/market-insights/complete-supplier-intel">Explore supplier intelligence</Link></div>
    {guest && <div className="mt-2 rounded-lg border border-border bg-[var(--td-soft)] p-3"><p className="text-xs font-semibold text-foreground">See the full competitor picture</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">Unlock supplier overviews and the buyers behind their awards.</p><Button size="sm" className="td-orange mt-3" onClick={onUnlock}>Unlock competitor intelligence</Button></div>}
  </section>;
}
