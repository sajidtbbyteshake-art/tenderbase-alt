export type HowStep = { id: string; short: string; title: string; intro: string; points?: { label: string; copy: string }[]; list?: string[]; after?: string; cta: { text: string; href: string } };

export const howContent = {
  meta: { title: 'Tender Workflow: How Tenderbase Works | Tenderbase', description: 'See how Tenderbase takes you from tender search to submission. Find tenders, request documents, research buyers and get bid support. Try free for 14 days.' },
  h1: 'A Clear Tender Workflow From First Search to Submission',
  sub: 'Tenders are spread across portals, and each one needs research, documents and a plan before you bid. Tenderbase brings search, buyer research and bid support into five steps. Discover the right opportunities, organise your activity, explore their details, research the market and get bid help when you need it.',
  steps: [
    { id: 'discover', short: 'Discover tenders that suit your business', title: 'Discover Tenders That Suit Your Business', intro: 'Explore public sector opportunities with AI-powered search and filters for tender type, location, value and procurement stage. Search in everyday language, then see each match rated Excellent, Good or Potential Match. Save your searches and set alerts, so new opportunities reach you without the digging.', cta: { text: 'Explore Open Tenders', href: '/search-tenders' } },
    { id: 'organise', short: 'Organise and track your tender activity', title: 'Organise, Manage and Track Your Tender Activity', intro: 'Several tenders spread across spreadsheets, emails and separate tools soon get messy. Tenderbase keeps tender and task management in one workspace, so your team stays aligned.', points: [
      { label: 'Tender pipeline', copy: 'track opportunities from early pipeline notices and framework tracking through to live tenders' },
      { label: 'Task management', copy: 'create, organise and assign tender tasks' },
      { label: 'Folders', copy: 'keep opportunities and tender information organised and easy to reach' },
      { label: 'Deadline tracking', copy: 'see important tender dates and upcoming activity' },
    ], after: 'Whether you work alone or with a team, everything stays in one organised place.', cta: { text: 'Explore Tender Management', href: '/services/tender-management' } },
    { id: 'details', short: 'Explore details and request documents', title: 'Explore Tender Details and Request the Documents', intro: "Once you find a fit, read what the buyer is looking for. You'll see the description and requirements, the contract value and duration where published, the buyer's details, deadlines, procurement stage and available documents. If you need more documents, use the document request facility where it's available.", cta: { text: 'Explore Tender Opportunities', href: '/search-tenders' } },
    { id: 'research', short: 'Research buyers, awards and competitors', title: 'Research the Buyer and Understand Your Market', intro: "Finding a tender is only part of the job. Buyer and market research helps you decide where your effort will count. Use Tenderbase's market and buyer intelligence to explore:", points: [
      { label: 'Buyer activity', copy: 'purchasing patterns and previous procurement' },
      { label: 'Contract awards', copy: 'previously awarded contracts and their published values' },
      { label: 'Competitor intelligence', copy: 'suppliers who have secured contracts and related market activity' },
      { label: 'Decision-maker information', copy: 'available buyer and contact details for your research' },
    ], cta: { text: 'Explore Market Insights', href: '/services/market-insights' } },
    { id: 'support', short: 'Get professional bid support when you need it', title: 'Get Professional Bid Support When You Need It', intro: 'Not every business has a bid writing team on hand. Tenderbase offers professional bid services for when you need extra help. Support can include:', list: ['End-to-end bid writing', 'Bid editing and review', 'Response refinement and polishing', 'Bid/no-bid assessments', 'Help understanding and responding to evaluation criteria'], after: 'Share the opportunity and your requirements with us. Our bid writers review the tender documentation and quote based on the scope of work. Once you agree the scope and engagement terms, they support the preparation of your bid. You stay responsible for reviewing, approving and submitting the final response as the buyer instructs.', cta: { text: 'See Our Bid Services', href: '/services/bid-services' } },
  ] as HowStep[],
  final: { title: 'Begin With the Search, and Take Each Step at Your Own Pace', copy: 'Your 14-day free trial needs no payment today. Search tenders first, then add documents, research or bid help when you need them.', note: "Prefer a walkthrough first? Book a demo, and we'll show you around." },
};
