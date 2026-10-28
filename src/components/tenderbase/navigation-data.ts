import { Bell, BookOpen, BriefcaseBusiness, Building2, ChartNoAxesCombined, ClipboardCheck, FileCheck2, FileSearch, FolderKanban, GraduationCap, HardHat, Headphones, HeartPulse, MapPin, Monitor, Network, Search, Settings2, ShieldCheck, Target, Users, Workflow, type LucideIcon } from 'lucide-react';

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
      item('Tender management overview', 'Your pipeline, from search to submission.', FolderKanban, management),
      item('AI-assisted tender search', 'Find relevant UK & Ireland contracts.', Search, management, true),
      item('Tender matching', 'Prioritise opportunities that fit.', Target, management),
      item('Saved searches & alerts', 'Keep up with new opportunities.', Bell, management, true),
      item('Tender lifecycle & tasks', 'Track stages, deadlines and assignments.', Workflow, management),
      item('Tender documents', 'Request documents for your next bid.', FileSearch, management),
    ] },
    { label: 'Market intelligence', icon: ChartNoAxesCombined, items: [
      item('Market intelligence overview', 'Understand your market before you bid.', ChartNoAxesCombined, intelligence),
      item('Buyer profiles', 'Get to know public sector buyers.', Building2, intelligence),
      item('Supplier & contract awards', 'Research suppliers and previous awards.', FileCheck2, intelligence),
      item('PINs & procurement pipelines', 'Follow upcoming tenders and renewals.', Network, intelligence, true),
    ] },
    { label: 'Professional bid services', icon: ClipboardCheck, items: [
      item('Bid support overview', 'Expert support for stronger submissions.', ClipboardCheck, bids),
      item('Bid writing', 'Build a clear, compelling response.', BookOpen, bids),
      item('Bid reviews', 'Strengthen your submission before delivery.', FileCheck2, bids, true),
    ] },
    { label: 'Platform tools', icon: Settings2, items: [
      item('Shortlists & folders', 'Organise your best opportunities.', FolderKanban, management),
      item('Team tasks & deadlines', 'Keep your team and tenders on track.', Users, management),
      item('Connected tools', 'Bring your everyday tools together.', Network, '#teams', true),
    ] },
  ] },
  { label: 'Solutions', overview: 'Find the right solution for your team', href: '#teams', groups: [
    { label: 'By business goal', icon: Target, items: [
      item('Find government tenders', 'Discover relevant public sector contracts.', Search, `${base}/search-tenders`),
      item('Get tender alerts', 'Hear about opportunities that matter.', Bell, management, true),
      item('Track upcoming contracts', 'Follow pipelines, frameworks and renewals.', Network, intelligence),
      item('Evaluate tender opportunities', 'Check the fit before you commit.', Target, management),
      item('Research buyers & competitors', 'Turn market insight into a clearer plan.', ChartNoAxesCombined, intelligence),
      item('Get professional bid support', 'Bring in specialists for your submission.', ClipboardCheck, bids, true),
    ] },
    { label: 'By customer type', icon: Users, items: [
      item('Small businesses', 'Find opportunities that fit your business.', BriefcaseBusiness, 'https://tenderbase.lovable.app/solutions/small-businesses'),
      item('Bid managers & teams', 'Manage tenders and submissions together.', Users, management),
      item('Sales & business development', 'Build a pipeline before publication.', ChartNoAxesCombined, intelligence, true),
    ] },
  ] },
  { label: 'Sectors', overview: 'Browse all sectors', href: `${base}/search-by-service/`, groups: [
    { label: 'Browse by industry', icon: BriefcaseBusiness, items: [
      item('Construction tenders', 'Building, infrastructure and maintenance.', HardHat, search('Construction')),
      item('IT & software tenders', 'Technology and digital services.', Monitor, search('IT')),
      item('Security services tenders', 'Public safety and security contracts.', ShieldCheck, search('Security')),
      item('Healthcare tenders', 'Health, care and medical services.', HeartPulse, search('Healthcare'), true),
      item('Consultancy tenders', 'Professional and advisory services.', BriefcaseBusiness, search('Consultancy')),
      item('View all sectors', 'Find contracts in your industry.', Search, `${base}/search-by-service/`),
    ] },
    { label: 'Browse by location', icon: MapPin, items: [
      item('England', 'Public sector opportunities in England.', MapPin, search('England')),
      item('Scotland', 'Public sector opportunities in Scotland.', MapPin, search('Scotland')),
      item('Wales', 'Public sector opportunities in Wales.', MapPin, search('Wales')),
      item('Northern Ireland', 'Public sector opportunities in Northern Ireland.', MapPin, search('Northern Ireland')),
      item('Ireland', 'Public sector opportunities in Ireland.', MapPin, search('Ireland'), true),
      item('All locations', 'Explore tenders across the UK & Ireland.', Search, `${base}/sme-tenders#location`),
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
      item('Frequently asked questions', 'Answers to common tendering questions.', BookOpen, '#faq-heading'),
      item('Platform support', 'Get help with your tender workflow.', Headphones, resources),
      item('Professional bid support', 'Discuss your next submission.', ClipboardCheck, bids, true),
    ] },
  ] },
];