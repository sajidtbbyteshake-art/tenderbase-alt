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
  it('returns no articles for an unmatched category', () => {
    expect(filterResourcePosts(content.posts, '', 'Not a category')).toEqual([]);
  });
});