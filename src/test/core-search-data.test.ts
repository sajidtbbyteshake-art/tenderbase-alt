import { describe, expect, it } from 'vitest';
import { SAMPLE_NOTICES, filterNotices, statusCounts, type SearchFilters } from '@/components/tenderbase/core-search-data';

const base: SearchFilters = { status: 'all', vehicles: [], location: 'all', value: 'any', query: '' };

describe('core tender search filters', () => {
  it('Early stage groups PIN, Pipeline and Pre-Tender notices', () => {
    const stages = new Set(filterNotices(SAMPLE_NOTICES, { ...base, status: 'early' }).map((n) => n.stage));
    expect([...stages].sort()).toEqual(['PIN', 'Pipeline', 'Pre-Tender']);
  });
  it('Live shows only open notices', () => {
    expect(filterNotices(SAMPLE_NOTICES, { ...base, status: 'live' }).every((n) => n.stage === 'Open')).toBe(true);
  });
  it('procurement type combines with status', () => {
    const rows = filterNotices(SAMPLE_NOTICES, { ...base, status: 'live', vehicles: ['DPS'] });
    expect(rows.map((n) => n.id)).toEqual(['48199870']);
  });
  it('tab counts follow other filters but ignore the selected tab', () => {
    const c = statusCounts(SAMPLE_NOTICES, { ...base, status: 'live', vehicles: ['Framework'] });
    expect(c).toEqual({ all: 3, live: 1, early: 1, awarded: 0, closed: 1 });
  });
});

import { filterNotices as fn2, sectionCounts, SAMPLE_NOTICES as S2 } from '@/components/tenderbase/core-search-data';
const base2 = { status: 'all' as const, vehicles: [], location: 'all', value: 'any', query: '' };
describe('side panel filters', () => {
  it('deadline preset keeps only notices due within the window', () => {
    const r = fn2(S2, { ...base2, dateField: 'deadline', datePreset: 'd7' });
    expect(r.every((n) => n.deadline && n.deadline >= '2026-12-04' && n.deadline <= '2026-12-11')).toBe(true);
  });
  it('shortlist and Tenderbase ID narrow results', () => {
    expect(fn2(S2, { ...base2, shortlist: true }).length).toBe(3);
    expect(fn2(S2, { ...base2, tbId: '48199870' }).map((n) => n.id)).toEqual(['48199870']);
  });
  it('counts active filters per section', () => {
    expect(sectionCounts({ ...base2, vehicles: ['DPS'], sme: true, cpv: ['Transport'] })).toMatchObject({ core: 1, classification: 2 });
  });
});

import { addKeyword, deadlineTone, groupLabel, matchCounts, sortNotices, statedValue, type KeywordMode } from '@/components/tenderbase/core-search-data';
describe('keyword, relevance and display rules', () => {
  const ids = (term: string, mode: KeywordMode) => fn2(S2, addKeyword(base2, term, mode)).map((n) => n.id);
  it('keywords search title, description and buyer', () => {
    expect(ids('hot meals', 'contains')).toEqual(['48213307']);
    expect(ids('drainage', 'contains')).toEqual(['48190014']);
    expect(ids('kent county', 'contains')).toEqual(['48199870']);
  });
  it('exact needs the phrase, exclude hides matches', () => {
    expect(ids('meals hot', 'contains')).toEqual(['48213307']);
    expect(ids('meals hot', 'exact')).toEqual([]);
    expect(ids('hot meals', 'exclude')).toHaveLength(S2.length - 1);
  });
  it('relevance filters rows while its counts stay available', () => {
    const f = { ...base2, relevance: ['Excellent' as const] };
    expect(fn2(S2, f)).toHaveLength(3);
    expect(matchCounts(S2, f)).toEqual({ Excellent: 3, Good: 5, Potential: 4 });
  });
  it('deadline is red up to 7 days, amber up to 30, then neutral', () => {
    expect(['2026-12-11', '2026-12-12', '2027-01-03', '2027-01-04', '2026-12-03'].map((x) => deadlineTone(x, '2026-12-04'))).toEqual(['urgent', 'soon', 'soon', 'later', 'past']);
  });
  it('token values are not stated, stay out of value bands and sort last', () => {
    expect([statedValue(1), statedValue(null), statedValue(130000)]).toEqual([null, null, 130000]);
    expect(fn2(S2, { ...base2, value: 'u250' }).map((n) => n.id)).toEqual(['48213412']);
    expect(sortNotices(S2, 'value', false).slice(-2).every((n) => statedValue(n.value) === null)).toBe(true);
  });
  it('applied filters show the first value and how many more', () => {
    expect(groupLabel('Type', ['Tender', 'Framework', 'DPS'])).toBe('Type: Tender +2');
  });
});
