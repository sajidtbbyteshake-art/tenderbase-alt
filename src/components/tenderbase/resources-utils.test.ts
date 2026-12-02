import { describe, expect, it } from 'vitest';
import { filterResourcePosts } from './resources-utils';
import { navigationMenus } from './navigation-data';
import content from './resources-content.json';

describe('Resources', () => {
  it('keeps only the two approved learning and guide destinations', () => {
    const group = navigationMenus.find(menu => menu.label === 'Resources')?.groups.find(group => group.label === 'Learning & guides');
    expect(group?.items.map(item => item.href)).toEqual(['/resources', '/how-tenderbase-works']);
  });
  it('finds the reference article by a case-insensitive title search', () => {
    expect(filterResourcePosts(content.posts, ' UK IT ', 'All').map(post => post.href)).toEqual(['/resources/how-to-spot-uk-it-tender-opportunities']);
  });
  it('keeps one universal CTA description for every blog', () => {
    const cta = content.cta;
    expect(cta.eyebrow).toBe('Get ahead of the tender');
    expect(cta.title).toBe('Find. Track. Manage. Win.');
    expect(cta.description).toContain('Follow PINs, pipeline notices and buyer activity in one place');
    expect(cta.description).toContain('plan the bid ahead');
    expect(cta.description.length).toBeLessThan(130);
    expect(cta.primaryLabel).toBe('Start free trial');
    expect(cta.primaryHref).toBe('https://tenderbase.co.uk/signup');
    expect(cta.secondaryLabel).toBe('Search tenders');
  });
  it('returns no articles for an unmatched category', () => {
    expect(filterResourcePosts(content.posts, '', 'Not a category')).toEqual([]);
  });
});