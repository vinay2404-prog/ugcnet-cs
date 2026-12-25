# NETPrep CS Security Specification

## 1. Data Invariants
1. **Strict Ownership & PII Isolation**: Every document lives under `/users/{userId}` where `userId == request.auth.uid` and `request.auth.token.email_verified == true`. No user can read, list, create, update, or delete another user's profile, email, notes, mock attempts, progress, or daily activity.
2. **No Collection Listing on `/users`**: Listing `/users` is explicitly denied so user emails and profiles cannot be enumerated.
3. **Master Gate**: Every subcollection document (`progress`, `notes`, `attempts`, `activity`) requires the parent `/users/{userId}` document to exist (via `exists(...)` on single-doc operations, and path + `resource.data.ownerId == request.auth.uid` on `list`).
4. **Immutable Ownership & Timestamps**: `uid`, `ownerId`, `topicId`, `attemptId`, `dateKey`, and `createdAt` cannot be modified after creation. `createdAt` and `updatedAt` must strictly equal `request.time`.
5. **Bounded Payloads**: Every string has an explicit `.size()` bound, every array is bounded (`<= 100` items with first-element string check when non-empty), and every integer counter is bounded against overflow/negative values.
6. **Strict Key Allowlists**: `create` enforces `hasAll` and `hasOnly`; `update` enforces action-scoped `diff(existing()).affectedKeys().hasOnly(...)`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Cross-User Profile Read**: `GET /users/victimUid` as `attackerUid` -> `PERMISSION_DENIED`.
2. **User Directory Scraping**: `LIST /users` as any signed-in user -> `PERMISSION_DENIED`.
3. **Unverified Email Write**: `CREATE /users/uid` with `email_verified: false` -> `PERMISSION_DENIED`.
4. **Identity Spoofing on Profile**: `CREATE /users/attackerUid` with `{ uid: "victimUid", ... }` -> `PERMISSION_DENIED`.
5. **Shadow Field Injection**: `CREATE /users/uid` adding `{ isAdmin: true, role: "admin" }` -> `PERMISSION_DENIED`.
6. **Invalid Target Cycle Enum**: `UPDATE /users/uid` with `{ targetCycle: "Arbitrary String" }` -> `PERMISSION_DENIED`.
7. **Forged Timestamp**: `CREATE /users/uid` with client-chosen `createdAt: 2020-01-01T00:00:00Z` -> `PERMISSION_DENIED`.
8. **ID Poisoning**: `CREATE /users/uid/notes/<150-char-junk-id>` -> `PERMISSION_DENIED`.
9. **Array Overflow**: `UPDATE /users/uid/progress/summary` with 150 `completedTopicIds` -> `PERMISSION_DENIED`.
10. **Note Size Exhaustion**: `CREATE /users/uid/notes/p2-u7-t1` with 10,000-character `content` -> `PERMISSION_DENIED`.
11. **Mutating Attempt History**: `UPDATE /users/uid/attempts/a1` changing `marks` from 20 to 300 -> `PERMISSION_DENIED` (attempts are immutable create-only/delete-only).
12. **Unscoped List Query**: `LIST /users/uid/activity` without `where('ownerId', '==', uid)` -> `PERMISSION_DENIED` (enforced via `resource.data.ownerId == request.auth.uid`).

## 3. Red Team Audit Summary
- **Identity Spoofing**: Closed via `isOwner(userId)` + `data.uid == userId` / `data.ownerId == userId`.
- **Shadow Updates**: Closed via `keys().hasAll(...) && keys().hasOnly(...)` on `create` and `affectedKeys().hasOnly(...)` on `update`.
- **Email Spoofing**: No email-based admin grants exist; writes additionally enforce `request.auth.token.email_verified == true`.
- **PII Blanket Access**: Closed; `/users/{userId}` is strictly owner-only with `list: if false`.
- **Query Trust**: All `allow list` rules explicitly enforce `isOwner(userId) && resource.data.ownerId == request.auth.uid`.
- **Value Poisoning**: Every `allow update` begins with `isValid[Entity](incoming(), ...)` validating types, enums, regexes, and size bounds.
