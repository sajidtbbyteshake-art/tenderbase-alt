import { useEffect, useState } from 'react';
import { Building2, Compass, LayoutDashboard, ScanSearch, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const KEY = 'tb-d3-update-dismissed';
const points = [
  { c: 'var(--primary)', icon: LayoutDashboard, title: 'New Dashboard & Task Hub', text: 'Clearer navigation, effortless pipeline organisation with custom folders, and a central cockpit for all your bidding tasks.' },
  { c: 'var(--notice-tender)', icon: Compass, title: 'Integrated Navigational Guide', text: 'Step-by-step guidance built directly into your dashboard whenever you need direction or tutorial.' },
  { c: 'var(--notice-blue)', icon: Building2, title: 'Buyer Profile View', text: 'Action-oriented side panels paired with deep data views—instant commercial figures, SME award spend till date, full category breakdowns, and direct officer contact details.' },
  { c: 'var(--notice-violet)', icon: ScanSearch, title: 'Supplier Profile View', text: 'Structured information panels to track rival award histories, compare contract scales, and monitor incumbent supplier renewals.' },
];

export function UpdateModal() {
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);
  useEffect(() => { if (localStorage.getItem(KEY) !== '1') setOpen(true); }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  });
  const close = () => { if (hide) localStorage.setItem(KEY, '1'); setOpen(false); };
  if (!open) return null;
  return <div className="fixed inset-0 z-[80] grid place-items-center bg-foreground/45 p-4" onClick={close}>
    <div role="dialog" aria-modal="true" aria-labelledby="tb-upd-h" className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-7" onClick={(e) => e.stopPropagation()}>
      <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"><X size={18} /></button>
      <span className="inline-block rounded-md bg-accent px-2.5 py-1 text-[11px] font-bold tracking-wider text-primary">PLATFORM UPDATE</span>
      <h2 id="tb-upd-h" className="mt-3 pr-6 text-xl font-bold text-foreground sm:text-2xl">Your Tenderbase workspace has been updated</h2>
      <ul className="mt-5 grid gap-4">{points.map(({ c, icon: I, title, text }) => <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl text-white shadow-md" style={{ background: `linear-gradient(135deg, color-mix(in oklch, ${c} 70%, white), ${c})`, boxShadow: `0 6px 14px -6px ${c}` }}><I size={19} strokeWidth={2.2} /></span>
        <div className="min-w-0"><strong className="block text-sm text-foreground">{title}</strong><p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{text}</p></div>
      </li>)}</ul>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex items-center gap-2 text-sm text-muted-foreground"><input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} className="size-4 accent-[var(--primary)]" />Don't show this again</label>
        <Button onClick={close}>Go to Dashboard →</Button>
      </div>
    </div>
  </div>;
}
