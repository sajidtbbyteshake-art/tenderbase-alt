// Supplemental design-review content. Never infer missing procurement requirements.
export const qualificationChecks = [
  { title: 'Minimum turnover', value: 'Not stated', note: 'Check the selection questionnaire for financial thresholds.' },
  { title: 'Accreditation', value: 'Not stated', note: 'Confirm required registrations and certifications in the tender documents.' },
  { title: 'Staffing / TUPE', value: 'Not stated', note: 'Check whether staff transfer applies and review any workforce information.' },
  { title: 'Insurance', value: 'Not stated', note: 'Check required cover and limits before deciding to bid.' },
] as const;

// These rows reuse illustrative examples already present in the search and location directories.
export const similarTenderExamples = [
  { title: 'London domiciliary care services', buyer: 'London Borough of Camden', value: '£6m', type: 'DPS', note: 'Home-based care · London' },
  { title: 'Social care placements DPS', buyer: 'Birmingham City Council', value: '£15m', type: 'DPS', note: 'Social care · West Midlands' },
  { title: 'London diagnostic imaging equipment and maintenance', buyer: 'Guy’s and St Thomas’ NHS Foundation Trust', value: '£2.4m', type: 'Tender', note: 'Wider healthcare · London' },
] as const;

export function annualisedValue(total: number | null, months: number | null): number | null {
  if (total === null || months === null || !Number.isFinite(total) || !Number.isFinite(months) || total <= 0 || months <= 0) return null;
  return Math.round(total * 12 / months);
}

export function deadlinePosition(published: string, deadline: string, asOf: string) {
  const start = Date.parse(published), end = Date.parse(deadline), today = Date.parse(asOf);
  if (![start, end, today].every(Number.isFinite) || end <= start) return null;
  return {
    progress: Math.max(0, Math.min(100, (today - start) / (end - start) * 100)),
    daysRemaining: Math.ceil((end - today) / 86400000),
  };
}
