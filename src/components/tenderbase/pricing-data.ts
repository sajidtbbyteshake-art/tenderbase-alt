export const pricingPlans = [
  { id: 33, slug: 'local-regional', name: 'Local (Regional)', monthly: 25, annual: 225, additionalUsers: 0, coverage: 'Up to 3 regions', scope: 'Regional', tone: 'local', popular: false, integration: 'Self-setup guide', response: '4 hours', onboarding: 'Not included' },
  { id: 39, slug: 'regional-plus', name: 'Regional Plus', monthly: 33, annual: 297, additionalUsers: 1, coverage: 'Up to 5 selected regions', scope: 'Regional', tone: 'regional', popular: false, integration: 'Self-setup guide', response: '4 hours', onboarding: 'Not included' },
  { id: 36, slug: 'uk-wide', name: 'UK Wide', monthly: 42, annual: 378, additionalUsers: 3, coverage: 'UK-wide', scope: 'UK-wide', tone: 'uk', popular: true, integration: 'Self-setup guide', response: '4 hours', onboarding: '30 minutes, up to 2 users' },
  { id: 35, slug: 'uk-ireland', name: 'UK + Ireland', monthly: 55, annual: 495, additionalUsers: 3, coverage: 'UK & Ireland', scope: 'UK & Ireland', tone: 'ireland', popular: false, integration: 'Set up by Tenderbase', response: '2 hours', onboarding: '1 hour, up to 5 users' },
] as const;
export type PricingPlan = typeof pricingPlans[number];
export const additionalUserLabel = (count: number) => count === 0 ? 'No additional team members' : count === 1 ? '1 additional team member' : `Up to ${count} additional team members`;
export const annualMonthlyPrice = (plan: PricingPlan) => plan.annual / 12;
export const annualSaving = (plan: PricingPlan) => plan.monthly * 12 - plan.annual;
export const sharedFeatures = ['Full tender details on Tenderbase', 'Tender details PDF downloads', 'DPS & framework pipeline tenders', 'Email and ticket support', 'CPV self-setup guide', 'Daily tailored tender alerts', 'PIN & pipeline notifications', 'Unlimited saved searches', 'Phone support, Mon–Fri, 9am–5pm'];