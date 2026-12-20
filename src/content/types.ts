import type { PlanId } from '../context/NavigationContext';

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
  id: PlanId;
  name: string;
  tag?: string;
  tagline: string;
  currency: string;
  amount: string;
  period: string;
  features: string[];
  specs: Array<{ label: string; value: string }>;
  cta: string;
  recommended?: boolean;
}

export interface StorySlide {
  couple: string;
  city: string;
  quote: string;
  image: 'tea' | 'family';
  position: string;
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
    dashboard: string;
    signOut: string;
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
    items: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ];
  };
  howItWorks: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    steps: Array<{ icon: 'profile' | 'rings' | 'chat'; title: string; desc: string }>;
  };
  matchmaking: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    lead: string;
    cta: string;
    previewAriaLabel: string;
    previewTitle: string;
    previewSub: string;
    compatibilityLabel: string;
    samplePill: string;
    preferenceFootnote: string;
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
    proposalLabel: string;
    candidateLabel: string;
    candidateStatus: string;
    familyLabel: string;
    familyStatus: string;
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    lead: string;
    checks: [string, string, string];
    cta: string;
  };
  privacy: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    lead: string;
    groupAriaLabel: string;
    options: Array<{ title: string; desc: string }>;
  };
  membership: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    disclaimer: string;
    plans: PlanContent[];
    viewAll: string;
    modalTitle: string;
    closeLabel: string;
  };
  stories: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    disclaimerPill: string;
    prevLabel: string;
    nextLabel: string;
    slides: StorySlide[];
  };
  faq: {
    eyebrow: string;
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
    contactLink: string;
    items: Array<[string, string]>;
  };
  finalCta: {
    headingBefore: string;
    headingEm: string;
    headingAfter: string;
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
      individualReg: string;
      familyReg: string;
      dashboard: string;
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
  auth: {
    backHome: string;
    loginEyebrow: string;
    loginTitle: string;
    loginSubtitle: string;
    emailLabel: string;
    passwordLabel: string;
    loginSubmit: string;
    googleContinue: string;
    demoHeading: string;
    demoFamilyBtn: string;
    demoIndividualBtn: string;
    noAccount: string;
    createOne: string;
    signupEyebrow: string;
    signupTitle: string;
    signupSubtitle: string;
    accountTypeLabel: string;
    individualRole: string;
    individualRoleDesc: string;
    familyRole: string;
    familyRoleDesc: string;
    fullNameLabel: string;
    guardianRoleLabel: string;
    cityLabel: string;
    cityOptions: Array<{ value: string; label: string }>;
    defaultGuardianRoleFamily: string;
    defaultGuardianRoleIndividual: string;
    phoneLabel: string;
    candidateNameLabel: string;
    candidateAgeLabel: string;
    candidateGenderLabel: string;
    genderMale: string;
    genderFemale: string;
    candidateEduLabel: string;
    candidateJobLabel: string;
    prefNotesLabel: string;
    selectPlanLabel: string;
    consentLabel: string;
    signupSubmit: string;
    haveAccount: string;
    signInHere: string;
    validationErrorRequired: string;
    validationErrorConsent: string;
    invalidLogin: string;
  };
  dashboard: {
    title: string;
    welcomePrefix: string;
    roleBadgeIndividual: string;
    roleBadgeFamily: string;
    verifiedLabel: string;
    tabs: {
      overview: string;
      matches: string;
      familyPortal: string;
      privacy: string;
      membership: string;
    };
    stats: {
      matchesCount: string;
      pendingProposals: string;
      scheduledMeetings: string;
      proposalsRemaining: string;
    };
    overview: {
      recentActivity: string;
      quickActions: string;
      activeCandidate: string;
      switchCandidate: string;
      addCandidateBtn: string;
      viewMatchesBtn: string;
      managePrivacyBtn: string;
      bureauNoteTitle: string;
      bureauNoteBody: string;
    };
    matches: {
      heading: string;
      searchPlaceholder: string;
      allCities: string;
      sendProposal: string;
      proposalSent: string;
      shortlist: string;
      shortlisted: string;
      requestPhoto: string;
      photoRequested: string;
      compatibilityBreakdown: string;
      emptyState: string;
      resetFilters: string;
    };
    familyPortal: {
      heading: string;
      subtitle: string;
      candidatesHeading: string;
      addCandidateTitle: string;
      addCandidateSave: string;
      proposalsHeading: string;
      candidateResponse: string;
      familyResponse: string;
      statuses: {
        interested: string;
        underReview: string;
        declined: string;
      };
      meetingHeading: string;
      meetingProposed: string;
      meetingConfirmed: string;
      noMeetings: string;
      defaultMeetingSlot: string;
      confirmMeeting: string;
      rescheduleLabel: string;
      bureauChatHeading: string;
      bureauSenderName: string;
      bureauInputPlaceholder: string;
      sendBtn: string;
    };
    privacyTab: {
      heading: string;
      subtitle: string;
      consentRequestsHeading: string;
      scopeLabels: {
        contact: string;
        photos: string;
      };
      approve: string;
      decline: string;
      approved: string;
      declined: string;
      pending: string;
    };
    membershipTab: {
      heading: string;
      currentPlan: string;
      renewalLabel: string;
      switchPlanSuccess: string;
      activeBadge: string;
      selectPlan: string;
    };
  };
  modals: {
    privacyTitle: string;
    privacyBody: string[];
    termsTitle: string;
    termsBody: string[];
    supportTitle: string;
    supportLead: string;
    supportEmail: string;
    supportHours: string;
    supportFormName: string;
    supportFormEmail: string;
    supportFormMsg: string;
    supportSend: string;
    supportSuccess: string;
  };
}
