// Simulated AI image comparison.
// Replace with a real model (TensorFlow.js, OpenCV, external API) later.
exports.compareImages = (prevPath, currPath) => {
  // Mock similarity 0-1; lower = bigger change = suspicious
  const score = Math.random();
  let risk = 'low';
  if (score < 0.35) risk = 'high';
  else if (score < 0.6) risk = 'medium';
  return { score: Number(score.toFixed(3)), risk, suspicious: score < 0.6 };
};
