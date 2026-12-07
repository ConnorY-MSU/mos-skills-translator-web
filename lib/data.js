// The content of the translator: military specialties, duties, and civilian
// job titles. Everything here is plain data so it can be reviewed and edited
// by a veteran without touching any program logic.

export const MOS = [
  { code: '0311', name: 'Rifleman', unit: 'Infantry rifle squad', team: 'rifle squad',
    special: { label: 'Kept a unit safe and aware over multi-day operations',
      bullet: 'Maintained situational awareness and security of personnel and property across multi-day operations, escalating issues early.',
      keywords: ['Situational Awareness', 'Security Operations', 'Risk Management'] } },
  { code: '0331', name: 'Machine Gunner', unit: 'Crew-served weapons team', team: 'crew-served weapons team',
    special: { label: 'Operated and maintained complex technical systems',
      bullet: 'Operated and maintained complex technical equipment systems, troubleshooting faults and keeping them mission-ready.',
      keywords: ['Troubleshooting', 'Preventive Maintenance', 'Systems Operation'] } },
  { code: '0341', name: 'Mortarman', unit: 'Indirect fire section', team: 'fire support section',
    special: { label: 'Ran fast calculations that others depended on',
      bullet: 'Performed rapid quantitative calculations and coordinated multi-party timing where errors carry high consequences.',
      keywords: ['Quantitative Analysis', 'Coordination', 'Attention to Detail'] } },
  { code: '0321', name: 'Reconnaissance Marine', unit: 'Recon team', team: 'reconnaissance team',
    special: { label: 'Gathered and reported information to decision makers',
      bullet: 'Gathered, analyzed, and reported information to decision makers, producing clear written and verbal briefs under time pressure.',
      keywords: ['Intelligence Analysis', 'Reporting', 'Briefing'] } },
  { code: '0372', name: 'Critical Skills Operator', unit: 'MARSOC special operations', team: 'small special operations team',
    special: { label: 'Planned and led small-team missions',
      bullet: 'Planned and led small-team operations in ambiguous, high-risk environments, managing risk, resources, and partner coordination.',
      keywords: ['Strategic Planning', 'Stakeholder Management', 'Crisis Management'] } },
];

// `bullet` is the normal wording and `safe` leaves out operational detail.
// {n}, {team} and {value} are filled in from the user's answers.
export const DUTIES = [
  { id: 'lead', label: 'Led a team',
    bullet: 'Led a {n}-person {team}, assigning tasks, enforcing standards, and holding every member accountable for results.',
    safe: 'Led a {n}-person team in high-stakes environments with limited information, assigning tasks and holding every member accountable.',
    why: 'Hiring managers scan for "led" plus a team size. Naming the number makes the leadership concrete.',
    keywords: ['Team Leadership', 'Supervision', 'Performance Management'],
    question: 'Tell me about a time you led a team under pressure.',
    task: 'Keep everyone aligned on the objective and safe.',
    action: 'Set clear roles, briefed contingencies, and checked in at every decision point.' },
  { id: 'equip', label: 'Kept gear accountable',
    bullet: 'Maintained accountability for {value} in equipment through scheduled inspections, inventory control, and maintenance tracking.',
    safe: 'Maintained accountability for {value} in equipment through inspections and inventory control.',
    why: '"Equipment" alone is vague. A dollar figure and "inventory control" are asset management keywords.',
    keywords: ['Asset Management', 'Inventory Control', 'Compliance'],
    question: 'How do you manage resources you are accountable for?',
    task: 'Keep every item tracked, maintained, and ready.',
    action: 'Ran scheduled inspections and kept inventory records current.' },
  { id: 'plan', label: 'Planned and rehearsed missions',
    bullet: 'Planned and rehearsed multi-step operations with defined timelines, contingencies, and clear communication plans.',
    safe: 'Developed and rehearsed operational plans with timelines and contingencies.',
    why: 'Planning with contingencies maps directly to project and operations planning roles.',
    keywords: ['Operational Planning', 'Contingency Planning', 'Risk Management'],
    question: 'Describe how you handle a plan that falls apart.',
    task: 'Re-plan quickly without losing the objective.',
    action: 'Re-prioritized tasks, communicated the new plan, and adapted as conditions changed.' },
  { id: 'train', label: 'Trained junior Marines',
    bullet: 'Trained and mentored junior personnel on procedures and safety, raising team readiness ahead of high-demand periods.',
    safe: 'Trained and mentored junior personnel on procedures and safety.',
    why: 'Training and mentoring shows that you develop other people, not just yourself.',
    keywords: ['Training', 'Mentoring', 'Onboarding'],
    question: 'Tell me about someone you helped improve.',
    task: 'Bring a newer team member up to standard.',
    action: 'Broke the skill into steps, demonstrated it, and checked their work until it was reliable.' },
  { id: 'press', label: 'Made calls under pressure',
    bullet: 'Made time-critical decisions under physical and mental stress, balancing risk against requirements and communicating clearly.',
    safe: 'Made time-critical decisions under stress, balancing risk and communicating clearly.',
    why: 'This reframes military experience as decision making under pressure, which civilian employers recognize.',
    keywords: ['Decision Making', 'Crisis Management', 'Communication'],
    question: 'Describe a hard decision you made with little time.',
    task: 'Choose a course of action before all the facts were in.',
    action: 'Weighed the main risks, made the call, communicated it, and adjusted as new information arrived.' },
];

export const RANKS = ['E-3 / E-4', 'E-5', 'E-6', 'E-7 and above', 'Officer'];

export const EQUIPMENT_VALUES = [
  { id: 'low', label: 'Under $100K', phrase: 'up to $100K' },
  { id: 'mid', label: '$100K to $500K', phrase: '$100K to $500K' },
  { id: 'high', label: '$500K or more', phrase: 'over $500K' },
];

// Civilian titles, the keywords each one usually asks for, and words that
// identify a similar job title in a live listing.
export const TITLES = [
  { title: 'Operations Supervisor', keywords: ['Team Leadership', 'Supervision', 'Operational Planning', 'Performance Management'], match: ['operations', 'supervisor', 'team lead'] },
  { title: 'Logistics Coordinator', keywords: ['Inventory Control', 'Coordination', 'Asset Management', 'Attention to Detail'], match: ['logistics', 'supply', 'coordinator', 'dispatch'] },
  { title: 'Safety Coordinator', keywords: ['Compliance', 'Risk Management', 'Training', 'Situational Awareness'], match: ['safety', 'compliance', 'risk'] },
  { title: 'Project Coordinator', keywords: ['Operational Planning', 'Coordination', 'Communication', 'Contingency Planning'], match: ['project', 'program'] },
  { title: 'Intelligence or Risk Analyst', keywords: ['Intelligence Analysis', 'Reporting', 'Briefing', 'Risk Management'], match: ['analyst', 'intelligence', 'threat'] },
  { title: 'Security Operations Lead', keywords: ['Security Operations', 'Crisis Management', 'Situational Awareness', 'Team Leadership'], match: ['security', 'trust and safety', 'incident'] },
  { title: 'Maintenance Team Lead', keywords: ['Preventive Maintenance', 'Troubleshooting', 'Systems Operation', 'Supervision'], match: ['maintenance', 'technician', 'support engineer'] },
  { title: 'Program Manager', keywords: ['Strategic Planning', 'Stakeholder Management', 'Operational Planning', 'Decision Making'], match: ['program manager', 'project manager', 'chief of staff'] },
  { title: 'Training Specialist', keywords: ['Training', 'Mentoring', 'Onboarding', 'Communication'], match: ['training', 'enablement', 'learning and development', 'onboarding'] },
];

// Other ways a job posting might say each keyword.
export const SYNONYMS = {
  'Team Leadership': ['leadership', 'lead a team', 'leading teams', 'team lead'],
  'Supervision': ['supervise', 'supervisor', 'direct reports'],
  'Performance Management': ['performance reviews', 'accountability', 'coaching'],
  'Asset Management': ['assets', 'equipment accountability'],
  'Inventory Control': ['inventory', 'stock control'],
  'Compliance': ['compliant', 'regulations', 'regulatory', 'audit'],
  'Operational Planning': ['operations planning', 'planning', 'logistics planning'],
  'Contingency Planning': ['contingency', 'business continuity'],
  'Risk Management': ['risk assessment', 'mitigate risk', 'risk mitigation', 'risks'],
  'Training': ['train', 'trainer', 'instruct'],
  'Mentoring': ['mentor', 'coach'],
  'Onboarding': ['onboard', 'new hire'],
  'Decision Making': ['decision-making', 'judgment', 'decisive'],
  'Crisis Management': ['crisis', 'incident response', 'emergency'],
  'Communication': ['communicate', 'communicator'],
  'Situational Awareness': ['situational'],
  'Security Operations': ['physical security', 'security'],
  'Troubleshooting': ['troubleshoot', 'diagnose'],
  'Preventive Maintenance': ['maintenance'],
  'Systems Operation': ['operate systems', 'equipment operation'],
  'Quantitative Analysis': ['quantitative', 'data analysis', 'calculations'],
  'Coordination': ['coordinate', 'cross-functional'],
  'Attention to Detail': ['detail-oriented', 'detail oriented', 'accuracy'],
  'Intelligence Analysis': ['intelligence', 'research and analysis'],
  'Reporting': ['reports', 'dashboards'],
  'Briefing': ['presentations', 'present findings', 'brief'],
  'Strategic Planning': ['strategy', 'strategic'],
  'Stakeholder Management': ['stakeholder', 'partners'],
};
