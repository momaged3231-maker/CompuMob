# Compu Mob CMS — Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants & Access Matrix
- **Global Safety Net**: Catch-all `match /{document=**} { allow read, write: if false; }` is the first block.
- **Bootstrapped Verified Admin**: `request.auth != null && request.auth.token.email_verified == true && (request.auth.token.email in ['alaa.radwan2006@gmail.com', 'mohamed.maged.ali.salem@gmail.com'] || exists(/databases/$(database)/documents/admins/$(request.auth.uid)) || exists(/databases/$(database)/documents/admins/$(request.auth.token.email)))`.
- **`/admins/{adminId}` (PII Isolation)**:
  - Strictly admin-only read/write; no blanket `isSignedIn()` reads.
  - Strict `isValidId(adminId)` on single-document ops.
- **`/projects/{projectId}`**:
  - Public `get` and `list` ONLY when `resource.data.published == true` (or `isAdmin()` for drafts).
  - Create / Update / Delete strictly `isAdmin()` + `isValidId(projectId)` + `isValidProject(incoming())`.
  - Immutable `authorUid` and `createdAt`; server timestamp enforcement (`request.time`) on `createdAt` (create) and `updatedAt` (create/update).
  - Bounded arrays: `photos.size() >= 1 && photos.size() <= 8`, `deliverables.size() <= 10`, with first-element type & structure validation.
- **`/articles/{articleId}`**:
  - Public `get` and `list` ONLY when `resource.data.published == true` (or `isAdmin()` for drafts).
  - Create / Update / Delete strictly `isAdmin()` + `isValidId(articleId)` + `isValidArticle(incoming())`.
  - Immutable `authorUid` and `createdAt`; server timestamp enforcement (`request.time`).
- **`/siteConfig/{configId}`**:
  - Only document `layout` is permitted (`configId == 'layout'`).
  - Public `get` only (no `list` needed); Create / Update strictly `isAdmin()` + `isValidSiteLayout(incoming())` + `updatedAt == request.time`.

## 2. The "Dirty Dozen" Attack Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Project Create**: Anonymous user attempts to create `/projects/hack-1`.
2. **Non-Admin Authenticated Project Create**: Signed-in non-admin user attempts to create `/projects/hack-2`.
3. **Unverified Admin Email Spoof**: Token has `email == 'alaa.radwan2006@gmail.com'` but `email_verified: false`.
4. **Shadow Ghost Field Injection**: Admin attempts to create/update a project with an undeclared field `isFeaturedHack: true`.
5. **Author UID Spoofing**: Admin attempts to create a project with `authorUid: 'other-user-uid'`.
6. **Immutable `createdAt` Tampering**: Admin attempts to update `createdAt` on an existing project.
7. **Client-Forged Timestamp**: Admin sends a forged `updatedAt` timestamp instead of `request.time`.
8. **ID Poisoning Attack**: Admin attempts to write to `/projects/../../../etc` or a 200-char invalid ID.
9. **Denial-of-Wallet String Bloat**: Admin submits a 50KB `title` or `summary` exceeding `maxLength`.
10. **Unbounded Array / Invalid Photo Element**: Admin submits 25 photos or a photo element that is not a valid `{ src, alt, caption }` map.
11. **Draft Leakage via Public Read/List**: Unauthenticated visitor tries to `get` or `list` a project/article with `published: false`.
12. **PII Leak on `/admins`**: Non-admin authenticated user tries to `get` or `list` `/admins/{adminId}`.
