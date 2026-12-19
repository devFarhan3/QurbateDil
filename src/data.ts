export const ASSETS = {
  lockupColor: '/assets/aistudio/lockup-color_41e90d36.png',
  markColor: '/assets/aistudio/mark-color_adaff1d7.png',
  wordColor: '/assets/aistudio/word-color_1ab4b532.png',
  markIvory: '/assets/aistudio/mark-ivory_2e46ff62.png',
  familyPhoto: '/assets/aistudio/family-photo_41da21a3.png',
} as const;

export interface ProfileItem {
  ref: string;
  age: number;
  city: string;
  edu: string;
  job: string;
  match: string;
  c: [number, number, number, number];
}

export const P: ProfileItem[] = [
  {
    ref: 'QD-2041',
    age: 28,
    city: 'Lahore',
    edu: 'MBA',
    job: 'Product Designer',
    match: '88%',
    c: [92, 70, 95, 84],
  },
  {
    ref: 'QD-1873',
    age: 30,
    city: 'Karachi',
    edu: 'MBBS',
    job: 'Physician',
    match: '84%',
    c: [80, 96, 88, 72],
  },
  {
    ref: 'QD-2216',
    age: 27,
    city: 'Islamabad',
    edu: 'BS Computer Science',
    job: 'Software Engineer',
    match: '79%',
    c: [74, 58, 90, 80],
  },
];

export const BREAKDOWN_LABELS = ['Education', 'Location', 'Age range', 'Preferences'] as const;

export function level(n: number): 'Strong' | 'Good' | 'Partial' {
  return n >= 85 ? 'Strong' : n >= 65 ? 'Good' : 'Partial';
}

export const F: Array<[string, string]> = [
  [
    'How does Qurbat-e-Dil work?',
    'You create a profile, set your preferences and receive recommendations that reflect them. Interests and proposals are then managed through a structured process that can include your family.',
  ],
  [
    'Can parents manage multiple candidate profiles?',
    'Yes. A family account lets parents or guardians look after more than one candidate profile, with each candidate’s responses kept separate from the family’s.',
  ],
  [
    'How does membership work?',
    'Members choose a package (Essential, Premium or Elite) for a set period. Each package defines profile visibility, matchmaking access and proposal allowances.',
  ],
  [
    'How are profiles verified?',
    'Profiles are reviewed by the Qurbat-e-Dil team before they are shown to other members.',
  ],
  [
    'Can I control who sees my contact details?',
    'Yes. Contact details stay protected, and are shared only when you give consent.',
  ],
  [
    'How are proposals managed?',
    'Proposals are sent, reviewed and answered inside the platform. Candidates and families respond separately, and meetings can be coordinated in the same place.',
  ],
  [
    'Can I use the platform in Urdu?',
    'Yes. Qurbat-e-Dil is designed to be used in both English and Urdu, with a full right-to-left Urdu experience.',
  ],
  [
    'How do I renew my membership?',
    'You can renew from your account before your membership period ends.',
  ],
];

export const SW: Array<[string, string]> = [
  ['Profile visibility', 'Visible to members I have approved'],
  ['Contact details', 'Shared only after mutual consent'],
  ['Photographs', 'Shown on request'],
];
