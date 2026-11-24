export type StarterTask = { title: string; tender: string; pri: 'High' | 'Medium' | 'Low'; due: string; cat: 'Setup' | 'Tenders' | 'Alerts' | 'Team' };

/** Tasks assigned on registration, before the user has set up their tender profile. */
export const newUserTasks: StarterTask[] = [
  { title: 'Set up your tender profile', tender: 'Add CPV categories, keywords and locations', pri: 'High', due: 'Overdue', cat: 'Setup' },
  { title: 'Set your alert preferences', tender: 'Choose how and when we email new tenders', pri: 'Medium', due: 'Tomorrow', cat: 'Alerts' },
  { title: 'Run your first AI search', tender: 'Describe what you sell in plain words', pri: 'Medium', due: 'In 3 days', cat: 'Tenders' },
  { title: 'Invite a teammate', tender: 'Share tenders and tasks with your team', pri: 'Low', due: 'Next week', cat: 'Team' },
];

/** Tasks assigned on registration when the profile was set up during sign-up. */
export const configuredTasks: StarterTask[] = [
  { title: 'Review your matching tenders', tender: '14 opportunities match your profile', pri: 'High', due: 'Overdue', cat: 'Tenders' },
  { title: 'Shortlist your first tender', tender: 'Save a tender you want to pursue', pri: 'Medium', due: 'Tomorrow', cat: 'Tenders' },
  { title: 'Set your alert preferences', tender: 'Choose how and when we email new tenders', pri: 'Medium', due: 'In 3 days', cat: 'Alerts' },
  { title: 'Create a folder for your bids', tender: 'Organise shortlisted tenders by theme', pri: 'Low', due: 'Next week', cat: 'Setup' },
];

export const starterTasks = (configured: boolean) => (configured ? configuredTasks : newUserTasks);
export const overdueCount = (list: StarterTask[]) => list.filter((t) => t.due === 'Overdue').length;
