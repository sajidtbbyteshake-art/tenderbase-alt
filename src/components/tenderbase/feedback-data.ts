export type Rating = { key: string; question: string; options: string[]; issues: string[] };

export const serviceGroups = [
  { label: 'Platform', items: ['Complete Website', 'Advanced AI Tender Search', 'Tender Scoring System', 'Saved Searches & Alerts', 'Track PIN & Pipeline', 'Tender Alert Service'] },
  { label: 'Intelligence', items: ['Complete Buyer Intel', 'Complete Supplier Intel', 'Decision Maker Details'] },
  { label: 'Bid services', items: ['End-to-End Bid Writing', 'Bid Editing & Polishing'] },
];

export const ratings: Rating[] = [
  { key: 'quality', question: 'How would you rate the quality of our tender services?', options: ['Poor', 'Average', 'Good', 'Excellent'],
    issues: ['Tenders were not relevant to us', 'Information was missing or out of date', 'Search results were hard to filter', 'Written content needed a lot of rework', 'The platform was hard to use'] },
  { key: 'timeliness', question: 'How satisfied are you with the timeliness of our services?', options: ['Dissatisfied', 'Neutral', 'Satisfied', 'Very Satisfied'],
    issues: ['Alerts arrived too late', 'Slow replies from the team', 'Bid work was delivered late', 'Pages or searches loaded slowly'] },
  { key: 'expectations', question: 'Did our services meet your expectations?', options: ['No', 'Somewhat met expectations', 'Yes, met expectations', 'Yes, exceeded expectations'],
    issues: ['Features did not match what was described', 'Not enough tenders in my sector or region', 'Price did not match the value', 'Onboarding or setup was unclear'] },
  { key: 'recommend', question: 'How likely are you to recommend our tender services to others?', options: ['Unlikely', 'Neutral', 'Likely', 'Very Likely'],
    issues: ['Too expensive', 'A competitor suits us better', 'Results did not justify the effort', 'Support experience'] },
];

/** The first two options on each 4-point scale count as below average. */
export const isBelowAverage = (answer: string, rating: Rating) => {
  const i = rating.options.indexOf(answer);
  return i === 0 || i === 1;
};

export type FeedbackValues = {
  name: string; email: string; company: string; occupation: string; service: string;
  answers: Record<string, string>; issues: Record<string, string[]>; details: Record<string, string>;
  feedback: string;
};

export function feedbackEmail(v: FeedbackValues) {
  const lines = ratings.map(r => {
    const a = v.answers[r.key] ?? 'Not answered';
    const parts = [`${r.question}\n  ${a}`];
    if (isBelowAverage(a, r)) {
      const picked = v.issues[r.key] ?? [];
      if (picked.length) parts.push(`  Issues: ${picked.join('; ')}`);
      const d = v.details[r.key]?.trim();
      if (d) parts.push(`  Details: ${d}`);
    }
    return parts.join('\n');
  });
  const body = [`Service: ${v.service}`, '', ...lines, '', `Feedback / suggestion:\n${v.feedback}`, '', `Name: ${v.name}`, `Email: ${v.email}`, `Company: ${v.company}`, `Occupation: ${v.occupation}`].join('\n');
  return `mailto:contact@tenderbase.co.uk?subject=${encodeURIComponent(`Tenderbase feedback: ${v.service}`)}&body=${encodeURIComponent(body)}`;
}
