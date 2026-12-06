// Run with: npm test  (Node's built-in test runner; Node 22.18+ strips the types)
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  addDays,
  completionRate,
  currentStreak,
  dailyTotals,
  dayKey,
  longestStreak,
  toggleDay,
  type Habit,
} from './habits.ts';

const T = '2026-12-06';

test('dayKey uses the local calendar day', () => {
  assert.equal(dayKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
  assert.equal(dayKey(new Date(2026, 11, 31, 0, 1)), '2026-12-31');
});

test('addDays crosses month and year boundaries', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2026-03-01', -1), '2026-02-28');
  assert.equal(addDays('2028-03-01', -1), '2028-02-29');
});

test('current streak counts back from today', () => {
  assert.equal(currentStreak(['2026-12-04', '2026-12-05', T], T), 3);
});

test('current streak keeps yesterday’s run when today is not done yet', () => {
  assert.equal(currentStreak(['2026-12-04', '2026-12-05'], T), 2);
});

test('current streak is 0 after a missed day', () => {
  assert.equal(currentStreak(['2026-12-03', '2026-12-04'], T), 0);
  assert.equal(currentStreak([], T), 0);
});

test('longest streak finds the best run regardless of order or duplicates', () => {
  const days = ['2026-11-30', '2026-12-01', '2026-12-01', '2026-11-28', '2026-11-29', '2026-12-05'];
  assert.equal(longestStreak(days), 4);
  assert.equal(longestStreak([]), 0);
});

test('completion rate over the last 7 days', () => {
  assert.equal(completionRate([T, '2026-12-05', '2026-11-20'], 7, T), 2 / 7);
});

test('toggleDay adds then removes a day', () => {
  const on = toggleDay(['2026-12-01'], T);
  assert.deepEqual(on, ['2026-12-01', T]);
  assert.deepEqual(toggleDay(on, T), ['2026-12-01']);
});

test('daily totals only count habits that existed on that day', () => {
  const habits: Habit[] = [
    { id: 'a', name: 'A', detail: '', reminder: null, createdAt: '2026-12-01' },
    { id: 'b', name: 'B', detail: '', reminder: null, createdAt: T },
  ];
  const totals = dailyTotals(habits, { a: ['2026-12-05', T], b: [T] }, 2, T);
  assert.deepEqual(totals, [
    { day: '2026-12-05', done: 1, total: 1 },
    { day: T, done: 2, total: 2 },
  ]);
});
