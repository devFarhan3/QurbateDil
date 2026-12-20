# Qurbat-e-Dil Firestore Security Specification

## 1. Data Invariants
1. `users/{userId}` can only be read, created, or updated by the verified authenticated owner (`request.auth.uid == userId && request.auth.token.email_verified == true`), isolating PII (`email`, `phone`).
2. `users/{userId}/candidates/{candidateId}`, `proposals/{proposalId}`, `consentRequests/{requestId}`, and `bureauMessages/{messageId}` require the parent `/users/{userId}` document to exist and enforce `ownerId == userId == request.auth.uid`.
3. `createdAt`, `uid`, and `ownerId` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
4. All strings enforce strict upper length bounds matching `firebase-blueprint.json`; all IDs match `^[a-zA-Z0-9_\-]+$`.
5. `shortlistedRefs` and `photoRequestedRefs` arrays are strictly capped at `<= 20` items.
6. `consentRequests` with terminal status (`approved` or `declined`) cannot be mutated unless resetting explicitly through allowed state keys; here we allow owner review only from `pending` -> `approved` | `declined` (locked once decided!).

## 2. Dirty Dozen Attack Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated read on `/users/{uid}` -> DENIED
2. Authenticated read of another user's `/users/{otherUid}` -> DENIED
3. Unverified email token writing `/users/{uid}` -> DENIED
4. Creating `/users/{uid}` with extra ghost field `isAdmin: true` -> DENIED (`hasOnly` check)
5. Creating `/users/{uid}` with spoofed `uid` !== `request.auth.uid` -> DENIED
6. Creating `/users/{uid}` with client-forged `createdAt` !== `request.time` -> DENIED
7. Updating `/users/{uid}` attempting to mutate immutable `uid` or `createdAt` -> DENIED
8. Oversized string (`fullName` > 120 chars or `preferences` > 500 chars) -> DENIED
9. Oversized list (`shortlistedRefs.size() > 20`) or non-string list element -> DENIED
10. Invalid document ID path (`users/{uid}/candidates/../../bad`) -> DENIED (`isValidId`)
11. Creating a subcollection document under `/users/{uid}/candidates` without existing parent `/users/{uid}` -> DENIED (`exists` parent check)
12. Mutating a `consentRequest` whose `status` has already reached terminal `'approved'` or `'declined'` -> DENIED
