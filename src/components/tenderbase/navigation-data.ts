import { CircleHelp, Cloud, Contact, FilePen, Globe, PenLine, Phone, Scale, Bell, BookOpen, BriefcaseBusiness, Building2, ChartNoAxesCombined, ClipboardCheck, FileCheck2, FileSearch, FolderKanban, GraduationCap, HardHat, HeartPulse, Headphones, MapPin, Monitor, Network, Search, Settings2, ShieldCheck, Target, Users, Workflow, type LucideIcon } from 'lucide-react';

export type MenuItem = { title: string; description: string; icon: LucideIcon; href: string; warm?: boolean };
type MenuGroup = { label: string; icon: LucideIcon; items: MenuItem[] };
type Menu = { label: string; groups: MenuGroup[]; overview: string; href: string };
const base = 'https://tenderbase.co.uk';
const management = `${base}/services/tender-management`;
const intelligence = `${base}/services/market-insights`;
const bids = `${base}/services/bid-services`;
const resources = `${base}/resources/`;
const search = (keyword: string) => `${base}/search-tenders?search_keyword=${encodeURIComponent(keyword)}`;
const item = (title: string, description: string, icon: LucideIcon, href: string, warm = false): MenuItem => ({ title, description, icon, href, warm });

export const navigationMenus: Menu[] = [
  { label: 'Platform', overview: 'Explore the connected platform', href: management, groups: [
    { label: 'Tender management', icon: FolderKanban, items: [
      item('Tender management overview', 'Your pipeline, from search to submission.', FolderKanban, '/services/tender-management'),
      item('Advanced AI Tender Search', 'Find relevant UK & Ireland contracts.', Search, '/services/tender-management/advanced-tender-search', true),
      item('Tender Scoring System', 'Prioritise opportunities that fit.', Target, '/services/tender-management/tender-scoring-system'),
      item('Saved Searches & Alerts', 'Keep up with new opportunities.', Bell, '/services/tender-management/saved-search-tenders-alert', true),
      item('PIN & Pipeline Tracking', 'Track early notices, frameworks and renewals.', Network, '/services/tender-management/track-pin-pipeline'),
      item('Tender Alert Service', 'Matching tenders, delivered on your schedule.', Bell, '/services/tender-management/tender-alerts-service'),
    ] },
    { label: 'Market intelligence', icon: ChartNoAxesCombined, items: [
      item('Market insights overview', 'Key buyer and competitor insights.', ChartNoAxesCombined, '/services/market-insights'),
      item('Buyer intelligence', 'Analyse buyer spending and history.', Building2, '/services/market-insights/complete-buyer-intel', true),
      item('Supplier intelligence', 'Track competitor wins and partners.', FileCheck2, '/services/market-insights/complete-supplier-intel'),
      item('Decision maker details', 'Direct contact info for key buyers.', Contact, '/services/market-insights/decision-makers-service'),
    ] },
    { label: 'Professional bid services', icon: ClipboardCheck, items: [
      item('Bid services overview', 'Expert tender strategy and support.', ClipboardCheck, '/services/bid-services'),
      item('End-to-end bid writing', 'Full support from drafting to filing.', PenLine, '/services/bid-services/end-to-end-bid-writing', true),
      item('Bid editing & polishing', 'Refine bids for maximum win impact.', FilePen, '/services/bid-services/bid-editing-polishing'),
      item('Bid / no-bid decision support', 'Evaluate fit and risks before bidding.', Scale, '/services/bid-services/bid-no-bid-decision'),
    ] },
    { label: 'Platform tools', icon: Settings2, items: [
      item('Search tenders', 'Find relevant public sector contracts.', Search, '/search-tenders'),
      item('Buyer tracker', 'Explore buyer pipelines and spending.', Building2, '/buyer/tracker', true),
      item('Supplier tracker', 'Track competitor and supplier wins.', Users, '/supplier/tracker'),
      item('API integration', 'Stream tender data into your systems.', Cloud, '/api-integration'),
    ] },
  ] },
  { label: 'Solutions', overview: 'Find the right solution for your team', href: '#teams', groups: [
    { label: 'By business goal', icon: Target, items: [
      item('Find government tenders', 'Discover relevant public sector contracts.', Search, `${base}/search-tenders`),
      item('Get tender alerts', 'Hear about opportunities that matter.', Bell, management, true),
      item('Track upcoming contracts', 'Follow pipelines, frameworks and renewals.', Network, intelligence),
      item('Evaluate tender opportunities', 'Check the fit before you commit.', Target, management),
      item('Research buyers & competitors', 'Turn market insight into a clearer plan.', ChartNoAxesCombined, '/services/market-insights'),
      item('Get professional bid support', 'Bring in specialists for your submission.', ClipboardCheck, bids, true),
    ] },
    { label: 'By customer type', icon: Users, items: [
      item('All use cases', 'Explore tools for your business needs.', Users, '#teams'),
      item('Solutions for small businesses', 'Tools to help SMEs win public tenders.', BriefcaseBusiness, '/solutions/small-businesses', true),
      item('Solutions for bid managers', 'Empower teams to discover and win bids.', ClipboardCheck, '/solutions/bid-managers'),
      item('Solutions for sales & BD teams', 'Spot target buyers and pipeline deals.', ChartNoAxesCombined, '/solutions/sales-and-business-development'),
    ] },
  ] },
  { label: 'Sectors', overview: 'Browse all sectors', href: `${base}/search-by-service/`, groups: [
    { label: 'Browse by industry', icon: BriefcaseBusiness, items: [
      item('Construction tenders', 'Building, infrastructure and maintenance.', HardHat, '/sectors/construction'),
      item('IT & software tenders', 'Technology and digital services.', Monitor, search('IT')),
      item('Security services tenders', 'Public safety and security contracts.', ShieldCheck, search('Security')),
      item('Healthcare tenders', 'Health, care and medical services.', HeartPulse, search('Healthcare'), true),
      item('Consultancy tenders', 'Professional and advisory services.', BriefcaseBusiness, search('Consultancy')),
      item('View all sectors', 'Find contracts in your industry.', Search, `${base}/search-by-service/`),
    ] },
    { label: 'Browse by location', icon: MapPin, items: [
      item('United Kingdom tenders', 'Find public contracts across the UK.', Globe, '/locations/united-kingdom'),
      item('England tenders', 'Find public sector contracts in England.', MapPin, '/locations/england', true),
      item('Scotland tenders', 'Explore Scottish public opportunities.', MapPin, '/locations/scotland'),
      item('Wales tenders', 'Explore Welsh public sector contracts.', MapPin, '/locations/wales'),
      item('Browse all locations', 'View all UK & Ireland opportunities.', Search, '/locations'),
    ] },
  ] },
  { label: 'Resources', overview: 'Explore resources', href: resources, groups: [
    { label: 'Learning & guides', icon: BookOpen, items: [
      item('Blogs & resources', 'Procurement guides and industry insight.', BookOpen, resources),
      item('How Tenderbase works', 'Explore your connected tender workflow.', Workflow, '#platform', true),
      item('Tender training', 'Develop your bidding skills.', GraduationCap, resources),
      item('Framework agreements', 'Understand frameworks and how to apply.', Network, resources),
      item('DPS & dynamic markets', 'Understand routes to public procurement.', FileSearch, resources),
      item('Procurement pipelines', 'Prepare for future opportunities.', ChartNoAxesCombined, intelligence, true),
    ] },
    { label: 'Help & company', icon: Headphones, items: [
      item('Frequently asked questions', 'Answers about our tools and services.', CircleHelp, '#faq-heading'),
      item('About Tenderbase', 'How we help you win public tenders.', Globe, `${base}/about`, true),
      item('Contact us', 'Reach our team for help or inquiries.', Phone, `${base}/contact`),
    ] },
  ] },
];
