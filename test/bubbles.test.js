import assert from 'node:assert/strict';
import test from 'node:test';
import { addBubble, readBubbles, saveBubbles, vote } from '../src/bubbles.js';

function storage(value) {
  return { getItem: () => value, setItem: (_, next) => { value = next; } };
}

test('loads a starter post if storage is missing or invalid', () => {
  assert.equal(readBubbles(storage(null))[0].id, 'bubble-777');
  assert.equal(readBubbles(storage('{broken'))[0].id, 'bubble-777');
});

test('restores old posts and votes, normalizes counters, and ignores duplicate IDs', () => {
  const old = { title: 'Old', id: 'one', awesome: 2, hateful: 1, poopy: -1, score: 99, link: 'https://example.com/' };
  const result = readBubbles(storage(JSON.stringify([null, old, old])));
  assert.equal(result.length, 1);
  assert.equal(result[0].score, -8);
  assert.equal(result[0].link, old.link);
});

test('adds trimmed posts, rejects blank posts, and computes vote weights', () => {
  assert.deepEqual(addBubble([], '  ', 'one'), []);
  const first = addBubble([], '  New post  ', 'one');
  assert.equal(addBubble(first, 'duplicate', 'one'), first);
  const changed = vote(vote(first, 'one', 'awesome'), 'one', 'hateful');
  assert.equal(changed[0].title, 'New post');
  assert.equal(changed[0].score, -9);
  assert.equal(vote(changed, 'one', 'constructor'), changed);
  assert.equal(first[0].score, 0);
});

test('persists browser state and reports failed writes', () => {
  const target = storage(null);
  const bubbles = addBubble([], 'Persisted', 'one');
  assert.equal(saveBubbles(target, bubbles), true);
  assert.deepEqual(readBubbles(target), bubbles);
  assert.equal(saveBubbles({ setItem() { throw Error('blocked'); } }, bubbles), false);
});
