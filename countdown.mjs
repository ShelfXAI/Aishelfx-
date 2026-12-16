// Shared launch moment: 30 days after the initial launch-page brief (2026-12-14).
// It is intentionally static, not persisted per visitor and not connected to signup state.
export const LAUNCH_TARGET_MS = new Date('2027-01-13T10:51:29+05:30').getTime();
const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export function getCountdownParts(nowMs, targetMs = LAUNCH_TARGET_MS) {
  const remainingSeconds = Math.max(0, Math.floor((targetMs - nowMs) / SECOND));
  return {
    days: Math.floor(remainingSeconds / (DAY / SECOND)),
    hours: Math.floor((remainingSeconds % (DAY / SECOND)) / (HOUR / SECOND)),
    minutes: Math.floor((remainingSeconds % (HOUR / SECOND)) / (MINUTE / SECOND)),
    seconds: remainingSeconds % (MINUTE / SECOND),
  };
}
