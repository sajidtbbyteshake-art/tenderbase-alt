export type ResourcePost = { title: string; category: string; href: string; image: string; date: string; readTime: string };

export function filterResourcePosts(posts: ResourcePost[], search: string, category: string) {
  const query = search.trim().toLowerCase();
  return posts.filter(post => (category === 'All' || post.category === category) && `${post.title} ${post.category}`.toLowerCase().includes(query));
}