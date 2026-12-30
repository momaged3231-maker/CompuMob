import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const rulesText = fs.readFileSync(new URL('./firestore.rules', import.meta.url), 'utf8');
const blueprint = JSON.parse(
  fs.readFileSync(new URL('./firebase-blueprint.json', import.meta.url), 'utf8'),
);

test('firestore.rules enforces default-deny catch-all first and rules_version 2', () => {
  assert.match(rulesText, /^rules_version\s*=\s*'2';/);
  assert.match(
    rulesText,
    /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/,
  );
});

test('firestore.rules covers every collection declared in firebase-blueprint.json', () => {
  const paths = Object.keys(blueprint.firestore);
  assert.ok(paths.length >= 4);
  for (const collectionPath of paths) {
    const cleanPath = collectionPath.replace(/^\//, '');
    assert.ok(
      rulesText.includes(`match /${cleanPath}`),
      `Missing match block for ${collectionPath}`,
    );
  }
});

test('Dirty Dozen guards: email_verified, strict keys, server timestamps, immutable authorUid/createdAt, bounded arrays, and PII isolation', () => {
  // 1-3: Email verification & admin gate
  assert.ok(rulesText.includes('request.auth.token.email_verified == true'));
  assert.ok(rulesText.includes("'alaa.radwan2006@gmail.com'"));
  assert.ok(rulesText.includes("'mohamed.maged.ali.salem@gmail.com'"));

  // 4: Shadow field protection via hasOnly & affectedKeys().hasOnly
  assert.ok(rulesText.includes('data.keys().hasOnly('));
  assert.ok(rulesText.includes('incoming().diff(existing()).affectedKeys().hasOnly('));

  // 5-7: Author UID immutability & server timestamp enforcement
  assert.ok(rulesText.includes('incoming().authorUid == request.auth.uid'));
  assert.ok(rulesText.includes('incoming().authorUid == existing().authorUid'));
  assert.ok(rulesText.includes('incoming().createdAt == existing().createdAt'));
  assert.ok(rulesText.includes('incoming().createdAt == request.time'));
  assert.ok(rulesText.includes('incoming().updatedAt == request.time'));

  // 8-10: Path ID hardening & bounded lists
  assert.ok(rulesText.includes("id.matches('^[a-zA-Z0-9_\\\\-]+$')"));
  assert.ok(rulesText.includes('data.photos.size() >= 1 && data.photos.size() <= 8'));
  assert.ok(rulesText.includes('data.deliverables.size() <= 10'));

  // 11-12: Draft protection & Admin PII isolation
  assert.ok(rulesText.includes('existing().published == true || isAdmin()'));
  assert.ok(rulesText.includes('adminId == request.auth.token.email'));
  assert.ok(rulesText.includes('allow list: if isAdmin();'));
  assert.ok(rulesText.includes("'serviceGalleryOverrides'"));
  assert.ok(rulesText.includes('isValidServiceGalleryMap'));
});
