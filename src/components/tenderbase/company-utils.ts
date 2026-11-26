import content from './company-content.json';
import aboutPhoto from '@/assets/about-public-contracts.jpg.asset.json';

export type CompanyKind = keyof typeof content;
export function companyHead(kind: CompanyKind) {
  const d = content[kind];
  const url = `https://tenderbase-alt.lovable.app/${kind}`;
  return {
    meta: [
      { title: d.title },
      { name: 'description', content: d.description },
      { property: 'og:title', content: d.title },
      { property: 'og:description', content: d.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { name: 'twitter:card', content: 'summary_large_image' },
      ...(kind === 'about' ? [
        { property: 'og:image', content: aboutPhoto.url },
        { name: 'twitter:image', content: aboutPhoto.url },
      ] : []),
    ],
    links: [{ rel: 'canonical', href: url }],
  };
}
export function searchFaq(query: string, category: number) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return content.faq.groups.map((group, index) => ({
    ...group,
    items: category !== -1 && category !== index ? [] : group.items.filter(item => words.every(word => `${item.question} ${item.answer}`.toLowerCase().includes(word))),
  })).filter(group => group.items.length > 0);
}
export function enquiryEmail(data: { name: string; email: string; company: string; reason: string; message: string }) {
  const body = `${data.message}\n\nName: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company}`;
  return `mailto:contact@tenderbase.co.uk?subject=${encodeURIComponent(`Tenderbase enquiry: ${data.reason}`)}&body=${encodeURIComponent(body)}`;
}