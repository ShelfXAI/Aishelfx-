import assert from 'node:assert/strict';
import { LAUNCH_TARGET_MS, getCountdownParts } from '../src/countdown.mjs';

const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
assert.equal(new Date(LAUNCH_TARGET_MS).toISOString(), '2027-01-13T05:21:29.000Z');
assert.deepEqual(getCountdownParts(LAUNCH_TARGET_MS - thirtyDaysMs), {
  days: 30,
  hours: 0,
  minutes: 0,
  seconds: 0,
});
assert.deepEqual(getCountdownParts(LAUNCH_TARGET_MS - 3_723_000), {
  days: 0,
  hours: 1,
  minutes: 2,
  seconds: 3,
});
assert.deepEqual(getCountdownParts(LAUNCH_TARGET_MS), {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
});
assert.deepEqual(getCountdownParts(LAUNCH_TARGET_MS + 60_000), {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
});

console.log('Countdown tests passed: fixed 30-day target, unit decomposition, and expired state.');
