let previousEMA = 4; // default average 4 detik

export function updateEMA(userTime, alpha = 0.3) {
  previousEMA = alpha * userTime + (1 - alpha) * previousEMA;
  return previousEMA;
}

export function getEMA() {
  return previousEMA;
}
