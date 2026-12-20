(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TypeLiteScoring = api;
})(typeof self !== 'undefined' ? self : this, function () {
  function finite(value) {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
  }
  function wpm(correctChars, elapsedSeconds) {
    const chars = Math.max(0, finite(correctChars));
    const seconds = Math.max(0, finite(elapsedSeconds));
    return seconds > 0 ? Math.round((chars / 5) / (seconds / 60)) : 0;
  }
  function rawWpm(totalKeystrokes, elapsedSeconds) {
    return wpm(totalKeystrokes, elapsedSeconds);
  }
  function accuracy(correctKeystrokes, totalKeystrokes) {
    const correct = Math.max(0, finite(correctKeystrokes));
    const total = Math.max(0, finite(totalKeystrokes));
    if (total === 0) return 100;
    return Math.max(0, Math.min(100, Math.round((correct / total) * 100)));
  }
  function consistency(samples) {
    const values = Array.isArray(samples) ? samples.map(sample => finite(sample && sample.wpm)) : [];
    if (values.length <= 1) return 100;
    const average = values.reduce((sum, value) => sum + value, 0) / values.length;
    if (average <= 0) return 0;
    const variance = values.reduce((sum, value) => sum + Math.pow(value - average, 2), 0) / values.length;
    return Math.max(0, Math.min(100, Math.round(100 - (Math.sqrt(variance) / average) * 100)));
  }
  function errorsPerSecond(totalKeystrokes, correctKeystrokes, elapsedSeconds) {
    const errors = Math.max(0, finite(totalKeystrokes) - finite(correctKeystrokes));
    const seconds = Math.max(0, finite(elapsedSeconds));
    return seconds > 0 ? errors / seconds : 0;
  }
  return { wpm, rawWpm, accuracy, consistency, errorsPerSecond };
});
