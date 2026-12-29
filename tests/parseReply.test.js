import assert from 'node:assert/strict';
import test from 'node:test';
import { parseReply } from '../lib/parseReply.js';

test('reports an accepted message', () => {
  assert.equal(parseReply('{1:F21SAMPLE}{4:{451:0}}').kind, 'ok');
});

test('reports a rejected message with its error code', () => {
  const reply = parseReply('{1:F21SAMPLE}{4:{451:1}{405:T52}}');
  assert.equal(reply.kind, 'bad');
  assert.match(reply.message, /T52/);
});

test('reports unbalanced braces', () => {
  assert.match(parseReply('{4:{451:0}').message, /1 brace is never closed/);
  assert.match(parseReply('}{').message, /closes before it opens/);
});

test('reports a missing status field', () => {
  assert.match(parseReply('{1:F21SAMPLE}').message, /no 451 field/);
});

test('tracks depth at each character', () => {
  assert.deepEqual(parseReply('{a{b}}').characters.map(({ depth }) => depth), [1, 1, 2, 2, 2, 1]);
});
