export type Lang = 'en' | 'ur';

export interface ProfileContent {
  ref: string;
  age: number;
  city: string;
  edu: string;
  job: string;
  match: string;
  c: [number, number, number, number];
}

export interface PlanContent {
  name: string;
  tag?: string;
  tagline: string;
  currency: string;
  amount: string;
  period: string;
  specs: Array<{ label: string; value: string }>;
  features: string[];
  cta: string;
  recommended?: boolean;
}

export interface StoryContent {
  quote: string;
  couple: string;
  city: string;
  journey: string;
}

export interface SiteContent {
  metaTitle: string;
  brandAriaLabel: string;
  nav: {
    ariaLabel: string;
    home: string;
    about: string;
    howItWorks: string;
    membership: string;
    stories: string;
    contact: string;
    login: string;
    register: string;
    menuAriaLabel: string;
    langGroupAriaLabel: string;
  };
  announcement: {
    text: string;
    link: string;
  };
  hero: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    trust: [string, string, string];
    photoAlt: string;
    cardEyebrow: string;
    cardText: string;
  };
  trustStrip: {
    ariaLabel: string;
    items: Array<{ title: string; desc: string }>;
  };
  howItWorks: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    steps: Array<{ num: string; title: string; desc: string }>;
  };
  matchmaking: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    lead: string;
    note: string;
    cta: string;
    previewAriaLabel: string;
    previewTitle: string;
    previewSub: string;
    samplePill: string;
    preferenceMatchLine1: string;
    preferenceMatchLine2: string;
    breakdownTitle: string;
    breakdownLabels: [string, string, string, string];
    levels: {
      strong: string;
      good: string;
      partial: string;
    };
    privacyNote: string;
    profiles: ProfileContent[];
  };
  family: {
    photoAlt: string;
    portalAriaLabel: string;
    portalTitle: string;
    samplePill: string;
    candidateA: string;
    candidateB: string;
    proposalLabel: string;
    candidateResponseLabel: string;
    candidateResponseStatus: string;
    familyResponseLabel: string;
    familyResponseStatus: string;
    meetingLabel: string;
    meetingStatus: string;
    messageBureau: string;
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    lead: string;
    features: Array<{ num: string; title: string; desc: string }>;
    cta: string;
  };
  privacy: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    lead: string;
    features: Array<{ title: string; desc: string }>;
    dashAriaLabel: string;
    dashTitle: string;
    samplePill: string;
    switches: Array<[string, string]>;
    consentEyebrow: string;
    consentText: string;
    approve: string;
    decline: string;
    approvedStatus: string;
    declinedStatus: string;
  };
  membership: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    disclaimer: string;
    plans: PlanContent[];
    viewAll: string;
  };
  stories: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    disclaimerPill: string;
    photoAlt: string;
    featured: StoryContent;
    secondary: [StoryContent, StoryContent];
  };
  faq: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    lead: string;
    contactLink: string;
    items: Array<[string, string]>;
  };
  finalCta: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
  };
  footer: {
    logoAlt: string;
    tagline: string;
    quickLinksTitle: string;
    accountTitle: string;
    accountLinks: {
      login: string;
      register: string;
      individualReg: string;
      familyReg: string;
    };
    supportTitle: string;
    supportLinks: {
      faqs: string;
      privacyPolicy: string;
      terms: string;
      contactSupport: string;
    };
    copyright: string;
    poweredByLabel: string;
    socialLabels: {
      instagram: string;
      facebook: string;
      linkedin: string;
      youtube: string;
    };
  };
}
