const test = require('node:test');
const assert = require('node:assert/strict');
const scoring = require('../scoring.js');

test('wpm uses five characters per word', () => {
  assert.equal(scoring.wpm(300, 60), 60);
  assert.equal(scoring.wpm(150, 30), 60);
  assert.equal(scoring.wpm(300, 0), 0);
});

test('raw wpm counts all keystrokes', () => {
  assert.equal(scoring.rawWpm(350, 60), 70);
});

test('accuracy is bounded and defaults to 100', () => {
  assert.equal(scoring.accuracy(90, 100), 90);
  assert.equal(scoring.accuracy(0, 0), 100);
  assert.equal(scoring.accuracy(120, 100), 100);
});

test('consistency rewards steady samples', () => {
  assert.equal(scoring.consistency([{ wpm: 60 }, { wpm: 60 }, { wpm: 60 }]), 100);
  assert.equal(scoring.consistency([{ wpm: 60 }]), 100);
  assert.equal(scoring.consistency([{ wpm: 0 }, { wpm: 0 }]), 0);
  assert.ok(scoring.consistency([{ wpm: 40 }, { wpm: 80 }]) < 100);
});

test('errors per second handles invalid duration', () => {
  assert.equal(scoring.errorsPerSecond(120, 90, 60), 0.5);
  assert.equal(scoring.errorsPerSecond(120, 90, 0), 0);
});
