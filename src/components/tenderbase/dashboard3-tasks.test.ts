import { describe, it, expect } from 'vitest';
import { starterTasks, overdueCount } from './dashboard3-tasks';
describe('dashboard 3 starter tasks', () => {
  it('new users get profile setup and alert preferences tasks', () => {
    const t = starterTasks(false).map((x) => x.title);
    expect(t).toContain('Set up your tender profile');
    expect(t).toContain('Set your alert preferences');
  });
  it('configured users get review, shortlist and alert tasks', () => {
    const t = starterTasks(true).map((x) => x.title);
    expect(t).toEqual(expect.arrayContaining(['Review your matching tenders', 'Shortlist your first tender', 'Set your alert preferences']));
    expect(t).not.toContain('Set up your tender profile');
  });
  it('each user starts with 3 or 4 tasks and overdue count reflects them', () => {
    for (const c of [false, true]) { const l = starterTasks(c); expect(l.length).toBeGreaterThanOrEqual(3); expect(l.length).toBeLessThanOrEqual(4); expect(overdueCount(l)).toBe(1); }
  });
});
