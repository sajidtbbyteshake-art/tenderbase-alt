import { cn } from '@/lib/utils';

const tones: Record<string, string> = {
  Tender: 'tender', Framework: 'blue', DPS: 'green', PIN: 'neutral', Pipeline: 'blue',
  'Pre-Tender': 'violet', Open: 'green', Closed: 'red', Awarded: 'blue', Others: 'neutral',
};

export function NoticeTag({ children, className, tone }: { children: string; className?: string; tone?: 'tender' | 'blue' | 'green' | 'violet' | 'red' | 'neutral' }) {
  return <span className={cn('tb-notice-tag', className)} data-tone={tone ?? tones[children] ?? 'neutral'}>{children}</span>;
}