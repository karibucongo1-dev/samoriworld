import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { destinationCards, destinationRegions } from '../src/lib/destination-cards.ts';

const root = path.join(import.meta.dirname, '..');
const destDir = path.join(root, 'public', 'destinations');

// The same rule the sitemap uses: indexable, and the canonical is the page itself.
function indexableGuides(): string[] {
  return fs
    .readdirSync(destDir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(destDir, e.name, 'index.html')))
    .map((e) => e.name)
    .filter((slug) => {
      const html = fs.readFileSync(path.join(destDir, slug, 'index.html'), 'utf8');
      if (/name="robots"\s+content="noindex/.test(html)) return false;
      const canonical = html.match(/rel="canonical"\s+href="([^"]*)"/)?.[1];
      return !canonical || canonical === `https://www.samori.net/destinations/${slug}/`;
    });
}

test('every indexable destination guide has a card on the /destinations/ hub', () => {
  const cards = new Set(destinationCards.map((c) => c.slug));
  const missing = indexableGuides().filter((slug) => !cards.has(slug));
  assert.deepEqual(missing, [], `guides with no hub card: ${missing.join(', ')}`);
});

test('every hub card points to a guide and an image that exist', () => {
  for (const card of destinationCards) {
    assert.ok(fs.existsSync(path.join(destDir, card.slug, 'index.html')), `${card.slug}: no guide page`);
    assert.ok(fs.existsSync(path.join(root, 'public', card.image)), `${card.slug}: image ${card.image} missing`);
    assert.ok(destinationRegions.includes(card.region), `${card.slug}: unknown region`);
  }
});

test('hub cards are unique', () => {
  const slugs = destinationCards.map((c) => c.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});
