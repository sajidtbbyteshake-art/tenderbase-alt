import { describe, expect, it } from 'vitest';
import { competitorAccess } from './tender-competitors';
describe('competitor preview access', () => {
  it('shows only the first two guest overviews', () => {
    expect(competitorAccess(true, 0).overview).toBe(true);
    expect(competitorAccess(true, 1).overview).toBe(true);
    expect(competitorAccess(true, 2).overview).toBe(false);
  });
  it('keeps awarding buyers locked in guest view', () => {
    expect(competitorAccess(true, 0).buyers).toBe(false);
  });
  it('opens every overview and awarding buyer in subscribed preview', () => {
    expect(competitorAccess(false, 3)).toEqual({ overview: true, buyers: true });
  });
});
