import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSerial } from '../src/lib/serial.js';

test('expands short numbers', () => {
  assert.equal(normalizeSerial('1'), 'DEMO-0001');
  assert.equal(normalizeSerial(' 23 '), 'DEMO-0023');
});

test('uppercases and strips spaces', () => {
  assert.equal(normalizeSerial('demo-0002'), 'DEMO-0002');
});

test('rejects bad input', () => {
  assert.equal(normalizeSerial(''), null);
  assert.equal(normalizeSerial('<script>'), null);
  assert.equal(normalizeSerial(42), null);
});
