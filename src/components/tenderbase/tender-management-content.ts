// Copy supplied verbatim in Tender_Management.docx; workspace replaced by the approved November 9 image.
const B = 'https://tenderbase.co.uk';
const workspaceTeamMemberLimit = 3;
export const tm = {
  metaTitle: 'Tender Management Software for UK & Ireland Suppliers | Tenderbase',
  metaDescription: 'Tender management software with six tools inside: AI search, match scores, saved searches, PIN tracking, alerts and a shared workspace. Try it free.',
  hero: {
    title: 'Tender Management Software for Every Stage of a Public Sector Tender',
    copy: 'Tenderbase brings notices from thousands of official portals and public sector sources into one feed. Inside, six tools help you search, score, track and organise every UK and Ireland tender you follow.',
    points: ['AI search that understands plain English', 'Match scores on the tenders that fit your profile', 'PIN, framework and DPS tracking with renewal reminders', 'Shared folders, tasks and deadlines for every tender'],
    actions: [{ text: 'Start Free Trial', href: `${B}/signup` }, { text: 'Book a Demo', href: 'https://calendly.com/d/cvrs-3g7-trn/tenderbase-presentation' }],
    note: '14-day free trial. No payment today.',
  },
  tools: {
    title: 'The Six Tools Inside Our Tender Management Software',
    copy: 'Each tool tackles a problem suppliers run into every week. Find the one that sounds like yours, then see how it works.',
    items: [
      { title: 'Advanced AI Tender Search', copy: 'Guessing the right keyword or CPV code can turn one search into ten. Describe the work in your own words instead, and the search sets the location, date and buyer filters for you.', link: 'Explore AI tender search', href: '/services/tender-management/advanced-tender-search' },
      { title: 'Tender Scoring System', copy: 'When half your results don’t fit, every notice becomes a slow, doubtful read. Match badges mark each tender as Excellent, Good or Potential Match, so you know where to start.', link: 'See how tender scoring works', href: '/services/tender-management/tender-scoring-system' },
      { title: 'Saved Searches and Alerts', copy: 'Tired of starting your tender search from scratch every day? Save your filters once, and Tenderbase keeps watching, then emails you when new matches appear.', link: 'Set up saved searches', href: '/services/tender-management/saved-search-tenders-alert' },
      { title: 'PIN and Pipeline Tracking', copy: 'Spotting a tender on the day it goes live leaves very little time to prepare. Follow prior information notices (PINs) and renewals early, while there’s still time to plan.', link: 'Track PINs and renewals', href: '/services/tender-management/track-pin-pipeline' },
      { title: 'Tender Alert Service', copy: 'Not everyone has the time to build searches and keep adjusting filters. Tell Tenderbase about your business once, and matching tenders arrive as they’re published, on the schedule you choose.', link: 'Explore the Tender Alert Service', href: '/services/tender-management/tender-alerts-service' },
      { title: 'Task Management', copy: 'Bids start to slip when deadlines stack up and tasks sit in different inboxes. Shortlists, shared folders and task deadlines keep each one moving, with a clear owner for every job.', link: 'See the workspace', href: '#workspace' },
    ],
  },
  workspace: {
    title: 'Advanced Tender Management Features to Give You More Control',
    copy: 'Go beyond tender discovery with powerful tools to organise opportunities, manage your team and streamline your entire tendering process.',
    teamMemberLimit: workspaceTeamMemberLimit,
    items: [
      { title: 'Team Collaboration & Tasks', copy: `Bring your team together, assign responsibilities, set deadlines and track bid progress. Manage team activities in one place with support for up to ${workspaceTeamMemberLimit} team members.` },
      { title: 'Tender Lifecycle & Pipeline Tracking', copy: 'Track opportunities from early-stage PIN notices and pre-tender activity through to open, awarded and closed stages. Monitor procurement progress and manage your tender pipeline with greater visibility.' },
      { title: 'Customisable Folders', copy: 'Organise saved tenders into folders by buyer, sector, project or priority. Keep opportunities accessible, structured and easy to manage with system archives.' },
      { title: 'Personalised Tender Profiles', copy: 'Tailor your profile using CPV codes, keywords, locations, business types and contract values to discover opportunities that better match your business.' },
      { title: 'Tender Shortlisting', copy: 'Save relevant opportunities from anywhere across the platform. Build your shortlist, revisit promising tenders and keep your potential bids in one dedicated place.' },
      { title: 'Platform Integrations & API', copy: 'Connect Tenderbase with Microsoft Teams, HubSpot, Salesforce, WhatsApp and monday.com. Use API access to bring tender data into your own systems.' },
    ],
    note: 'Colleagues can join from Regional Plus and above. <a href="https://tenderbase.co.uk/pricing">Compare plans</a>',
  },
  flow: {
    title: 'How the Tools Work Together on One Tender',
    copy: 'Follow one tender from its first early signal to a finished bid, and see where each tool takes over.',
    items: [
      { title: 'A Buyer Signals a Purchase', copy: 'A contracting authority publishes a PIN for the kind of work you deliver. You track it with one click, and it joins your pipeline.' },
      { title: 'The Tender Goes Live', copy: 'Tenderbase emails you when the PIN becomes a live tender. On the platform, it already carries its <a href="https://tenderbase.co.uk/services/tender-management/tender-scoring-system">match badge</a>.' },
      { title: 'You Decide to Bid', copy: 'You read the notice and check you’re eligible and can meet the deadline. Want to know the buyer first? Look up their history in <a href="https://tenderbase.co.uk/services/market-insights">Market Insights</a>.' },
      { title: 'The Work Gets Shared Out', copy: 'You shortlist the tender, split the response into tasks and assign each one. It also goes to Microsoft Teams, where your colleagues already work.' },
    ],
  },
  addons: {
    title: 'Tender Documents and Bid Support, Added When You Need Them',
    copy: 'The tools cover most tenders on their own. For the rest, switch these on monthly, only when you need them.',
    items: [
      { title: 'Request Tender Documents', copy: 'Go beyond tender listings. Access available ITTs, RFPs, RFQs, PQQs and SQs directly through Tenderbase.' },
      { title: 'Bid Support', copy: 'Not sure a tender is worth the effort? Start with a <a href="https://tenderbase.co.uk/services/bid-services/bid-no-bid-decision">bid/no-bid decision</a>. Then hand it to <a href="https://tenderbase.co.uk/services/bid-services">our bid writers</a> for writing, editing or a final review.' },
    ],
    link: { text: 'Compare plans and add-ons', href: `${B}/pricing` },
  },
  faqs: {
    title: 'Questions About Tenderbase’s Tender Management Software',
    items: [
      { q: 'What Can I Track With Tenderbase?', a: 'You can track open, awarded and expired tenders, including historical awards, across the regions your plan covers. PIN and Pipeline Tracking adds PINs, frameworks, DPS and contracts nearing expiry.' },
      { q: 'Where Does Tenderbase Get Its Tender Data?', a: 'Tenderbase collects notices from thousands of official portals, plus procurement platforms, public sector sources and industry blogs. Everything lands in one feed, filtered around your business.' },
      { q: 'What’s the Difference Between Saved Search Alerts and the Tender Alert Service?', a: 'Saved search alerts follow the filters you build and save yourself. The Tender Alert Service works from your business profile, so matches reach you with no searches to set up.' },
      { q: 'Can I Work on Tenders With Colleagues?', a: 'Yes, from the Regional Plus plan upwards. Add colleagues, assign them tenders, tasks and folders, then follow each bid’s progress together.' },
      { q: 'Can Tenderbase Connect to My CRM or Our Own Systems?', a: 'Yes. It connects to Microsoft Teams, HubSpot, Salesforce, WhatsApp and monday.com, and the API streams tender data into your own systems. Most plans include a set-up guide, and on UK + Ireland, we set the integrations up for you.' },
      { q: 'Can I Download Tender Documents?', a: 'Every plan includes full tender details with PDF downloads. If you need the buyer’s own documents, such as the ITT or RFQ, request them as an add-on.' },
      { q: 'Is Tenderbase Useful If I’ve Never Bid for a Tender Before?', a: 'Yes. Build your business profile with the self set-up CPV guide that comes with every plan. Then alerts and match badges point you to the tenders worth reading first.' },
      { q: 'What Support Comes With My Plan?', a: 'Every plan includes email, ticket and phone support from 9am to 5pm, Monday to Friday, plus 24/7 emergency support. UK Wide and UK + Ireland add a dedicated support manager and an onboarding session.' },
    ],
  },
  cta: {
    title: 'Take Control of Every Tender You Bid For',
    copy: 'Search, score, track and organise every UK and Ireland tender from a single login. Your 14-day free trial starts today, with no payment and no cancellation fees.',
    actions: [{ text: 'Search Tenders', href: `${B}/search-tenders` }, { text: 'Sign Up', href: `${B}/signup` }],
    note: 'Rather see the six tools in action first? <a href="https://calendly.com/d/cvrs-3g7-trn/tenderbase-presentation">Book a demo</a>, and we’ll walk you through each one.',
  },
};
