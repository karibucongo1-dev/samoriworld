import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { TRIP_COM_URLS, tripComUrl } from '../src/lib/trip-com.ts';

test('British English browsers get the UK Trip.com link, everyone else the US one', () => {
  assert.equal(tripComUrl('en-GB'), TRIP_COM_URLS.uk);
  for (const language of ['en-US', 'en', 'fr-FR', '', undefined]) {
    assert.equal(tripComUrl(language), TRIP_COM_URLS.us);
  }
});

test('the Trip.com click URLs are kept in src/lib/trip-com.ts only', () => {
  const files = execFileSync('git', ['grep', '--untracked', '-lE', 'click-[0-9]+-(11947208|13993401)', '--', 'src', 'public'], {
    encoding: 'utf8',
  });
  assert.deepEqual(files.trim().split('\n'), ['src/lib/trip-com.ts']);
});
