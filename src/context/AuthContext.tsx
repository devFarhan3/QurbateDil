import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { AccountType, PlanId } from './NavigationContext';
import { EN_CONTENT } from '../content/en';
import type { ProfileContent } from '../content/types';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';

export type ProposalResponseStatus = 'interested' | 'under_review' | 'declined';
export type MeetingState = 'none' | 'proposed' | 'confirmed';

export interface MemberUserProfile {
  uid: string;
  accountType: AccountType;
  fullName: string;
  guardianRole: string;
  city: string;
  email: string;
  phone: string;
  plan: PlanId;
  proposalsLimit: number;
  proposalsUsed: number;
  privacyVisibility: boolean;
  privacyContact: boolean;
  privacyPhotos: boolean;
  shortlistedRefs: string[];
  photoRequestedRefs: string[];
}

export interface CandidateRecord {
  id: string;
  ownerId: string;
  code: string;
  name: string;
  age: number;
  gender: 'male' | 'female';
  city: string;
  education: string;
  profession: string;
  preferences: string;
  verified: boolean;
}

export interface ProposalItem {
  id: string;
  ownerId: string;
  candidateId: string;
  targetRef: string;
  targetSummary: string;
  direction: 'incoming' | 'outgoing';
  candidateStatus: ProposalResponseStatus;
  familyStatus: ProposalResponseStatus;
  meetingTime: string;
  meetingState: MeetingState;
  compatibility: number;
}

export interface ConsentRequestItem {
  id: string;
  ownerId: string;
  fromRef: string;
  fromCity: string;
  scope: 'contact' | 'photos';
  status: 'pending' | 'approved' | 'declined';
}

export interface BureauMessageItem {
  id: string;
  ownerId: string;
  sender: 'member' | 'bureau';
  proposalRef: string;
  text: string;
}

export interface SignupFormData {
  accountType: AccountType;
  fullName: string;
  guardianRole: string;
  city: string;
  phone: string;
  candidateName: string;
  candidateAge: number;
  candidateGender: 'male' | 'female';
  candidateEdu: string;
  candidateJob: string;
  preferences: string;
  plan: PlanId;
}

export interface AddCandidateInput {
  name: string;
  age: number;
  gender: 'male' | 'female';
  city: string;
  education: string;
  profession: string;
  preferences: string;
}

const PLAN_LIMITS: Record<PlanId, number> = {
  essential: 10,
  premium: 25,
  elite: 60,
};

function sanitizeRefId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '');
  return (cleaned || 'QD-REF').slice(0, 24);
}

function clampString(val: string, fallback: string, maxLen: number): string {
  const trimmed = val.trim();
  return (trimmed || fallback).slice(0, maxLen);
}

interface AuthContextValue {
  authReady: boolean;
  firebaseUser: User | null;
  isDemoMode: boolean;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  clearError: () => void;
  profile: MemberUserProfile | null;
  candidates: CandidateRecord[];
  activeCandidateId: string;
  setActiveCandidateId: (id: string) => void;
  proposals: ProposalItem[];
  consentRequests: ConsentRequestItem[];
  bureauMessages: BureauMessageItem[];
  signInWithGoogle: () => Promise<boolean>;
  completeSignupWithGoogle: (form: SignupFormData) => Promise<boolean>;
  enterDemoAccount: (type: AccountType) => void;
  signOut: () => Promise<void>;
  addCandidate: (input: AddCandidateInput) => Promise<void>;
  sendProposal: (match: ProfileContent, candidateId: string) => Promise<void>;
  toggleShortlist: (targetRef: string) => Promise<void>;
  requestPhotoAccess: (targetRef: string) => Promise<void>;
  updateProposalResponse: (
    proposalId: string,
    side: 'candidate' | 'family',
    status: ProposalResponseStatus,
  ) => Promise<void>;
  updateProposalMeeting: (
    proposalId: string,
    meetingTime: string,
    meetingState: MeetingState,
  ) => Promise<void>;
  decideConsentRequest: (
    requestId: string,
    status: 'approved' | 'declined',
  ) => Promise<void>;
  updatePrivacyFlags: (patch: {
    privacyVisibility?: boolean;
    privacyContact?: boolean;
    privacyPhotos?: boolean;
  }) => Promise<void>;
  switchPlan: (plan: PlanId) => Promise<void>;
  sendBureauMessage: (proposalRef: string, text: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function createStarterWorkspace(
  uid: string,
  seed: {
    accountType: AccountType;
    fullName: string;
    guardianRole: string;
    city: string;
    email: string;
    phone: string;
    plan: PlanId;
    candidateName: string;
    candidateAge: number;
    candidateGender: 'male' | 'female';
    candidateEdu: string;
    candidateJob: string;
    preferences: string;
  },
) {
  const userProfile: MemberUserProfile = {
    uid,
    accountType: seed.accountType,
    fullName: clampString(seed.fullName, 'Member Household', 120),
    guardianRole: clampString(seed.guardianRole, seed.accountType === 'family' ? 'Parent' : 'Self', 60),
    city: clampString(seed.city, 'Lahore', 60),
    email: clampString(seed.email, 'member@qurbatedil.pk', 160),
    phone: clampString(seed.phone, '+92 300 0000000', 32),
    plan: seed.plan,
    proposalsLimit: PLAN_LIMITS[seed.plan],
    proposalsUsed: 2,
    privacyVisibility: true,
    privacyContact: false,
    privacyPhotos: false,
    shortlistedRefs: ['QD-1873'],
    photoRequestedRefs: [],
  };

  const candId = 'cand_01';
  const candidate: CandidateRecord = {
    id: candId,
    ownerId: uid,
    code: 'CAND-01',
    name: clampString(seed.candidateName, seed.fullName, 100),
    age: Math.min(80, Math.max(18, Math.round(seed.candidateAge || 27))),
    gender: seed.candidateGender,
    city: userProfile.city,
    education: clampString(seed.candidateEdu, 'Master of Science', 120),
    profession: clampString(seed.candidateJob, 'Chartered Accountant', 120),
    preferences: clampString(
      seed.preferences,
      'Looking for an educated, family-oriented match with mutual respect and shared values.',
      500,
    ),
    verified: true,
  };

  const proposals: ProposalItem[] = [
    {
      id: 'prop_qd_2041',
      ownerId: uid,
      candidateId: candId,
      targetRef: 'QD-2041',
      targetSummary: '28 · Lahore · MBBS · Physician',
      direction: 'incoming',
      candidateStatus: 'interested',
      familyStatus: 'under_review',
      meetingTime: 'Saturday · 5:00 PM PKT',
      meetingState: 'proposed',
      compatibility: 91,
    },
    {
      id: 'prop_qd_1873',
      ownerId: uid,
      candidateId: candId,
      targetRef: 'QD-1873',
      targetSummary: '29 · Islamabad · MBA · Product Manager',
      direction: 'outgoing',
      candidateStatus: 'interested',
      familyStatus: 'interested',
      meetingTime: 'Sunday · 4:30 PM PKT',
      meetingState: 'confirmed',
      compatibility: 88,
    },
  ];

  const consentRequests: ConsentRequestItem[] = [
    {
      id: 'req_qd_2041',
      ownerId: uid,
      fromRef: 'QD-2041',
      fromCity: 'Lahore',
      scope: 'contact',
      status: 'pending',
    },
    {
      id: 'req_qd_3190',
      ownerId: uid,
      fromRef: 'QD-3190',
      fromCity: 'Karachi',
      scope: 'photos',
      status: 'pending',
    },
  ];

  const bureauMessages: BureauMessageItem[] = [
    {
      id: 'msg_welcome_01',
      ownerId: uid,
      sender: 'bureau',
      proposalRef: 'QD-2041',
      text: 'Assalam-o-Alaikum. Our Lahore bureau coordinator has verified family introduction request #QD-2041 and proposed Saturday 5:00 PM PKT for an initial household call.',
    },
  ];

  return { userProfile, candidate, proposals, consentRequests, bureauMessages };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [profile, setProfile] = useState<MemberUserProfile | null>(null);
  const [candidates, setCandidates] = useState<CandidateRecord[]>([]);
  const [activeCandidateId, setActiveCandidateId] = useState<string>('cand_01');
  const [proposals, setProposals] = useState<ProposalItem[]>([]);
  const [consentRequests, setConsentRequests] = useState<ConsentRequestItem[]>([]);
  const [bureauMessages, setBureauMessages] = useState<BureauMessageItem[]>([]);

  const clearError = useCallback(() => setError(null), []);

  const hydrateFromFirestore = useCallback(async (user: User, customSignup?: SignupFormData) => {
    const uid = sanitizeRefId(user.uid);
    const userDocRef = doc(db, 'users', uid);

    let snap;
    try {
      snap = await getDoc(userDocRef);
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, `users/${uid}`);
    }

    if (!snap.exists()) {
      const starter = createStarterWorkspace(uid, {
        accountType: customSignup?.accountType ?? 'family',
        fullName: customSignup?.fullName ?? user.displayName ?? 'Member Household',
        guardianRole:
          customSignup?.guardianRole ??
          (customSignup?.accountType === 'individual' ? 'Self' : 'Parent / Guardian'),
        city: customSignup?.city ?? 'Lahore',
        email: user.email ?? 'member@qurbatedil.pk',
        phone: customSignup?.phone ?? '+92 300 0000000',
        plan: customSignup?.plan ?? 'premium',
        candidateName: customSignup?.candidateName ?? user.displayName ?? 'Hina Ahmed',
        candidateAge: customSignup?.candidateAge ?? 27,
        candidateGender: customSignup?.candidateGender ?? 'female',
        candidateEdu: customSignup?.candidateEdu ?? 'MS Computer Science · LUMS',
        candidateJob: customSignup?.candidateJob ?? 'Architect',
        preferences:
          customSignup?.preferences ??
          'Respectful, educated family in Lahore or Islamabad valuing mutual understanding.',
      });

      // Master Gate Ordering: parent users/{uid} document MUST exist before writing subcollections
      try {
        await setDoc(userDocRef, {
          ...starter.userProfile,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${uid}`);
      }

      const candPath = `users/${uid}/candidates`;
      try {
        const { id: candId, ...candPayload } = starter.candidate;
        await setDoc(doc(db, candPath, candId), {
          ...candPayload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `${candPath}/${starter.candidate.id}`);
      }

      for (const prop of starter.proposals) {
        const propPath = `users/${uid}/proposals`;
        try {
          const { id: propId, ...propPayload } = prop;
          await setDoc(doc(db, propPath, propId), {
            ...propPayload,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `${propPath}/${prop.id}`);
        }
      }

      for (const req of starter.consentRequests) {
        const reqPath = `users/${uid}/consentRequests`;
        try {
          const { id: reqId, ...reqPayload } = req;
          await setDoc(doc(db, reqPath, reqId), {
            ...reqPayload,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `${reqPath}/${req.id}`);
        }
      }

      for (const msg of starter.bureauMessages) {
        const msgPath = `users/${uid}/bureauMessages`;
        try {
          const { id: msgId, ...msgPayload } = msg;
          await setDoc(doc(db, msgPath, msgId), {
            ...msgPayload,
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `${msgPath}/${msg.id}`);
        }
      }

      setProfile(starter.userProfile);
      setCandidates([starter.candidate]);
      setActiveCandidateId(starter.candidate.id);
      setProposals(starter.proposals);
      setConsentRequests(starter.consentRequests);
      setBureauMessages(starter.bureauMessages);
      return;
    }

    const loadedProfile = snap.data() as MemberUserProfile;
    setProfile(loadedProfile);

    const candPath = `users/${uid}/candidates`;
    const propPath = `users/${uid}/proposals`;
    const reqPath = `users/${uid}/consentRequests`;
    const msgPath = `users/${uid}/bureauMessages`;

    const [candSnap, propSnap, reqSnap, msgSnap] = await Promise.all([
      getDocs(query(collection(db, candPath), where('ownerId', '==', uid), limit(50))).catch((err) =>
        handleFirestoreError(err, OperationType.LIST, candPath),
      ),
      getDocs(query(collection(db, propPath), where('ownerId', '==', uid), limit(50))).catch((err) =>
        handleFirestoreError(err, OperationType.LIST, propPath),
      ),
      getDocs(query(collection(db, reqPath), where('ownerId', '==', uid), limit(50))).catch((err) =>
        handleFirestoreError(err, OperationType.LIST, reqPath),
      ),
      getDocs(query(collection(db, msgPath), where('ownerId', '==', uid), limit(50))).catch((err) =>
        handleFirestoreError(err, OperationType.LIST, msgPath),
      ),
    ]);

    const loadedCandidates = candSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<CandidateRecord, 'id'>),
    }));
    const loadedProposals = propSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ProposalItem, 'id'>),
    }));
    const loadedRequests = reqSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ConsentRequestItem, 'id'>),
    }));
    const loadedMessages = msgSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<BureauMessageItem, 'id'>),
    }));

    setCandidates(loadedCandidates);
    if (loadedCandidates.length > 0) {
      setActiveCandidateId(loadedCandidates[0].id);
    }
    setProposals(loadedProposals);
    setConsentRequests(loadedRequests);
    setBureauMessages(loadedMessages);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        setIsDemoMode(false);
        setLoading(true);
        try {
          await hydrateFromFirestore(user);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Unable to load workspace data.');
        } finally {
          setLoading(false);
          setAuthReady(true);
        }
      } else {
        setAuthReady(true);
      }
    });
    return unsubscribe;
  }, [hydrateFromFirestore]);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setError(null);
    setLoading(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      setIsDemoMode(false);
      await hydrateFromFirestore(cred.user);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in could not be completed.');
      return false;
    } finally {
      setLoading(false);
    }
  }, [hydrateFromFirestore]);

  const completeSignupWithGoogle = useCallback(
    async (form: SignupFormData): Promise<boolean> => {
      setError(null);
      setLoading(true);
      try {
        const cred = await signInWithPopup(auth, googleProvider);
        setIsDemoMode(false);
        const uid = sanitizeRefId(cred.user.uid);
        const userDocRef = doc(db, 'users', uid);

        let existing;
        try {
          existing = await getDoc(userDocRef);
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, `users/${uid}`);
        }

        if (existing.exists()) {
          // Update profile details from onboarding form within allowed rule slices
          try {
            await updateDoc(userDocRef, {
              accountType: form.accountType,
              fullName: clampString(form.fullName, cred.user.displayName ?? 'Member', 120),
              guardianRole: clampString(form.guardianRole, 'Self', 60),
              city: clampString(form.city, 'Lahore', 60),
              phone: clampString(form.phone, '+92 300 0000000', 32),
              updatedAt: serverTimestamp(),
            });
            await updateDoc(userDocRef, {
              plan: form.plan,
              proposalsLimit: PLAN_LIMITS[form.plan],
              updatedAt: serverTimestamp(),
            });
          } catch (err) {
            handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
          }
          await hydrateFromFirestore(cred.user);
        } else {
          await hydrateFromFirestore(cred.user, form);
        }
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Registration could not be completed.');
        return false;
      } finally {
        setLoading(false);
      }
    },
    [hydrateFromFirestore],
  );

  const enterDemoAccount = useCallback((type: AccountType) => {
    setError(null);
    setIsDemoMode(true);
    const seed =
      type === 'family'
        ? createStarterWorkspace('demo_family_lahore', {
            accountType: 'family',
            fullName: 'Ahmed Household',
            guardianRole: 'Parents / Guardians',
            city: 'Lahore',
            email: 'ahmed.family@qurbatedil.pk',
            phone: '+92 300 8421190',
            plan: 'premium',
            candidateName: 'Hina Ahmed',
            candidateAge: 26,
            candidateGender: 'female',
            candidateEdu: 'M.Arch · NCA Lahore',
            candidateJob: 'Architect',
            preferences:
              'Seeking an educated, considerate household in Lahore or Islamabad with shared family values.',
          })
        : createStarterWorkspace('demo_individual_isb', {
            accountType: 'individual',
            fullName: 'Sara Tariq',
            guardianRole: 'Self',
            city: 'Islamabad',
            email: 'sara.tariq@qurbatedil.pk',
            phone: '+92 321 5550192',
            plan: 'essential',
            candidateName: 'Sara Tariq',
            candidateAge: 27,
            candidateGender: 'female',
            candidateEdu: 'MBA · LUMS',
            candidateJob: 'Brand Strategist',
            preferences:
              'Looking for an empathetic, career-oriented partner with optional parent coordination.',
          });

    const secondCandidate: CandidateRecord | null =
      type === 'family'
        ? {
            id: 'cand_02',
            ownerId: 'demo_family_lahore',
            code: 'CAND-02',
            name: 'Zaid Ahmed',
            age: 29,
            gender: 'male',
            city: 'Lahore',
            education: 'BSc Electrical Engineering · UET',
            profession: 'Senior Systems Engineer',
            preferences: 'Values family warmth, humility, and thoughtful communication.',
            verified: true,
          }
        : null;

    setProfile(seed.userProfile);
    const allCands = secondCandidate ? [seed.candidate, secondCandidate] : [seed.candidate];
    setCandidates(allCands);
    setActiveCandidateId(seed.candidate.id);
    setProposals(seed.proposals);
    setConsentRequests(seed.consentRequests);
    setBureauMessages(seed.bureauMessages);
  }, []);

  const signOut = useCallback(async () => {
    setError(null);
    setIsDemoMode(false);
    setProfile(null);
    setCandidates([]);
    setProposals([]);
    setConsentRequests([]);
    setBureauMessages([]);
    if (firebaseUser) {
      await firebaseSignOut(auth);
    }
  }, [firebaseUser]);

  const addCandidate = useCallback(
    async (input: AddCandidateInput) => {
      if (!profile) return;
      const nextNum = candidates.length + 1;
      const id = `cand_${Date.now()}`;
      const code = `CAND-${String(nextNum).padStart(2, '0')}`;
      const newCand: CandidateRecord = {
        id,
        ownerId: profile.uid,
        code,
        name: clampString(input.name, 'Candidate', 100),
        age: Math.min(80, Math.max(18, Math.round(input.age || 26))),
        gender: input.gender,
        city: clampString(input.city, profile.city, 60),
        education: clampString(input.education, 'University Graduate', 120),
        profession: clampString(input.profession, 'Professional', 120),
        preferences: clampString(input.preferences, '', 500),
        verified: true,
      };

      if (!isDemoMode && firebaseUser) {
        const candPath = `users/${profile.uid}/candidates`;
        try {
          const { id: docId, ...payload } = newCand;
          await setDoc(doc(db, candPath, docId), {
            ...payload,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `${candPath}/${id}`);
        }
      }

      setCandidates((prev) => [...prev, newCand]);
      setActiveCandidateId(id);
    },
    [candidates.length, firebaseUser, isDemoMode, profile],
  );

  const sendProposal = useCallback(
    async (match: ProfileContent, candidateId: string) => {
      if (!profile) return;
      const cleanRef = sanitizeRefId(match.ref);
      if (proposals.some((p) => p.targetRef === cleanRef && p.candidateId === candidateId)) {
        return;
      }
      if (profile.proposalsUsed >= profile.proposalsLimit) return;

      const avgCompatibility = Math.round(
        (match.c[0] + match.c[1] + match.c[2] + match.c[3]) / 4,
      );
      const id = `prop_${cleanRef.toLowerCase()}_${Date.now()}`;
      const newProposal: ProposalItem = {
        id,
        ownerId: profile.uid,
        candidateId: sanitizeRefId(candidateId),
        targetRef: cleanRef,
        targetSummary: clampString(`${match.age} · ${match.city} · ${match.edu} · ${match.job}`, cleanRef, 180),
        direction: 'outgoing',
        candidateStatus: 'interested',
        familyStatus: profile.accountType === 'family' ? 'interested' : 'under_review',
        meetingTime: '',
        meetingState: 'none',
        compatibility: Math.min(100, Math.max(0, avgCompatibility)),
      };

      const nextUsed = Math.min(100, profile.proposalsUsed + 1);

      if (!isDemoMode && firebaseUser) {
        const propPath = `users/${profile.uid}/proposals`;
        try {
          const { id: propId, ...payload } = newProposal;
          await setDoc(doc(db, propPath, propId), {
            ...payload,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          await updateDoc(doc(db, 'users', profile.uid), {
            shortlistedRefs: profile.shortlistedRefs,
            photoRequestedRefs: profile.photoRequestedRefs,
            proposalsUsed: nextUsed,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `${propPath}/${id}`);
        }
      }

      setProposals((prev) => [newProposal, ...prev]);
      setProfile((prev) => (prev ? { ...prev, proposalsUsed: nextUsed } : prev));
    },
    [firebaseUser, isDemoMode, profile, proposals],
  );

  const toggleShortlist = useCallback(
    async (targetRef: string) => {
      if (!profile) return;
      const cleanRef = sanitizeRefId(targetRef);
      const exists = profile.shortlistedRefs.includes(cleanRef);
      const nextShortlist = exists
        ? profile.shortlistedRefs.filter((r) => r !== cleanRef)
        : [cleanRef, ...profile.shortlistedRefs].slice(0, 20);

      if (!isDemoMode && firebaseUser) {
        try {
          await updateDoc(doc(db, 'users', profile.uid), {
            shortlistedRefs: nextShortlist,
            photoRequestedRefs: profile.photoRequestedRefs,
            proposalsUsed: profile.proposalsUsed,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${profile.uid}`);
        }
      }

      setProfile((prev) => (prev ? { ...prev, shortlistedRefs: nextShortlist } : prev));
    },
    [firebaseUser, isDemoMode, profile],
  );

  const requestPhotoAccess = useCallback(
    async (targetRef: string) => {
      if (!profile) return;
      const cleanRef = sanitizeRefId(targetRef);
      if (profile.photoRequestedRefs.includes(cleanRef)) return;
      const nextPhotoReqs = [cleanRef, ...profile.photoRequestedRefs].slice(0, 20);

      if (!isDemoMode && firebaseUser) {
        try {
          await updateDoc(doc(db, 'users', profile.uid), {
            shortlistedRefs: profile.shortlistedRefs,
            photoRequestedRefs: nextPhotoReqs,
            proposalsUsed: profile.proposalsUsed,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${profile.uid}`);
        }
      }

      setProfile((prev) => (prev ? { ...prev, photoRequestedRefs: nextPhotoReqs } : prev));
    },
    [firebaseUser, isDemoMode, profile],
  );

  const updateProposalResponse = useCallback(
    async (
      proposalId: string,
      side: 'candidate' | 'family',
      status: ProposalResponseStatus,
    ) => {
      if (!profile) return;
      const patch =
        side === 'candidate' ? { candidateStatus: status } : { familyStatus: status };

      if (!isDemoMode && firebaseUser) {
        const path = `users/${profile.uid}/proposals/${proposalId}`;
        try {
          await updateDoc(doc(db, 'users', profile.uid, 'proposals', proposalId), {
            ...patch,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      }

      setProposals((prev) =>
        prev.map((p) => (p.id === proposalId ? { ...p, ...patch } : p)),
      );
    },
    [firebaseUser, isDemoMode, profile],
  );

  const updateProposalMeeting = useCallback(
    async (proposalId: string, meetingTime: string, meetingState: MeetingState) => {
      if (!profile) return;
      const boundedTime = clampString(meetingTime, '', 80);

      if (!isDemoMode && firebaseUser) {
        const path = `users/${profile.uid}/proposals/${proposalId}`;
        try {
          await updateDoc(doc(db, 'users', profile.uid, 'proposals', proposalId), {
            meetingTime: boundedTime,
            meetingState,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      }

      setProposals((prev) =>
        prev.map((p) =>
          p.id === proposalId ? { ...p, meetingTime: boundedTime, meetingState } : p,
        ),
      );
    },
    [firebaseUser, isDemoMode, profile],
  );

  const decideConsentRequest = useCallback(
    async (requestId: string, status: 'approved' | 'declined') => {
      if (!profile) return;

      if (!isDemoMode && firebaseUser) {
        const path = `users/${profile.uid}/consentRequests/${requestId}`;
        try {
          await updateDoc(doc(db, 'users', profile.uid, 'consentRequests', requestId), {
            status,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, path);
        }
      }

      setConsentRequests((prev) =>
        prev.map((req) => (req.id === requestId ? { ...req, status } : req)),
      );
    },
    [firebaseUser, isDemoMode, profile],
  );

  const updatePrivacyFlags = useCallback(
    async (patch: {
      privacyVisibility?: boolean;
      privacyContact?: boolean;
      privacyPhotos?: boolean;
    }) => {
      if (!profile) return;
      const next = {
        privacyVisibility: patch.privacyVisibility ?? profile.privacyVisibility,
        privacyContact: patch.privacyContact ?? profile.privacyContact,
        privacyPhotos: patch.privacyPhotos ?? profile.privacyPhotos,
      };

      if (!isDemoMode && firebaseUser) {
        try {
          await updateDoc(doc(db, 'users', profile.uid), {
            ...next,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${profile.uid}`);
        }
      }

      setProfile((prev) => (prev ? { ...prev, ...next } : prev));
    },
    [firebaseUser, isDemoMode, profile],
  );

  const switchPlan = useCallback(
    async (plan: PlanId) => {
      if (!profile) return;
      const nextLimit = PLAN_LIMITS[plan];

      if (!isDemoMode && firebaseUser) {
        try {
          await updateDoc(doc(db, 'users', profile.uid), {
            plan,
            proposalsLimit: nextLimit,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${profile.uid}`);
        }
      }

      setProfile((prev) =>
        prev ? { ...prev, plan, proposalsLimit: nextLimit } : prev,
      );
    },
    [firebaseUser, isDemoMode, profile],
  );

  const sendBureauMessage = useCallback(
    async (proposalRef: string, text: string) => {
      if (!profile) return;
      const trimmed = clampString(text, '', 600);
      if (!trimmed) return;

      const cleanRef = clampString(proposalRef || EN_CONTENT.family.proposalLabel, 'General', 24);
      const id = `msg_${Date.now()}`;
      const newMsg: BureauMessageItem = {
        id,
        ownerId: profile.uid,
        sender: 'member',
        proposalRef: cleanRef,
        text: trimmed,
      };

      if (!isDemoMode && firebaseUser) {
        const msgPath = `users/${profile.uid}/bureauMessages`;
        try {
          const { id: msgId, ...payload } = newMsg;
          await setDoc(doc(db, msgPath, msgId), {
            ...payload,
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `${msgPath}/${id}`);
        }
      }

      setBureauMessages((prev) => [...prev, newMsg]);
    },
    [firebaseUser, isDemoMode, profile],
  );

  const isAuthenticated = Boolean(profile && (isDemoMode || firebaseUser));

  return (
    <AuthContext.Provider
      value={{
        authReady,
        firebaseUser,
        isDemoMode,
        isAuthenticated,
        loading,
        error,
        clearError,
        profile,
        candidates,
        activeCandidateId,
        setActiveCandidateId,
        proposals,
        consentRequests,
        bureauMessages,
        signInWithGoogle,
        completeSignupWithGoogle,
        enterDemoAccount,
        signOut,
        addCandidate,
        sendProposal,
        toggleShortlist,
        requestPhotoAccess,
        updateProposalResponse,
        updateProposalMeeting,
        decideConsentRequest,
        updatePrivacyFlags,
        switchPlan,
        sendBureauMessage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
