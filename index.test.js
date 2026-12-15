const test = require('node:test');
const assert = require('node:assert');
const { topScores, average, groupByGrade } = require('./index');

test('topScores returns the highest scores first', () => {
  assert.deepStrictEqual(topScores([50, 90, 70, 85], 2), [90, 85]);
});

test('topScores does not change the original array', () => {
  const scores = [3, 1, 2];
  topScores(scores);
  assert.deepStrictEqual(scores, [3, 1, 2]);
});

test('average of numbers', () => {
  assert.strictEqual(average([2, 4, 6]), 4);
});

test('average of an empty list is 0', () => {
  assert.strictEqual(average([]), 0);
});

test('groupByGrade groups students', () => {
  const groups = groupByGrade([
    { name: 'Ada', grade: 'A' },
    { name: 'Bola', grade: 'B' },
    { name: 'Chi', grade: 'A' },
  ]);
  assert.strictEqual(groups.A.length, 2);
  assert.strictEqual(groups.B.length, 1);
});
