// Small helpers used by the practice app.
const _ = require('lodash');

// Highest scores first.
function topScores(scores, n = 3) {
  return [...scores].sort((a, b) => b - a).slice(0, n);
}

function average(nums) {
  if (nums.length === 0) return 0;
  return nums.reduce((sum, x) => sum + x, 0) / nums.length;
}

// { A: [students...], B: [students...] }
function groupByGrade(students) {
  return _.groupBy(students, (s) => s.grade);
}

module.exports = { topScores, average, groupByGrade };
