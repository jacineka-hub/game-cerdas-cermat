// Alpha menentukan seberapa cepat AI belajar
export const alpha = 0.2;

// Hitung EMA berdasarkan performa player
export function updateEMA(prevEMA, playerCorrect) {
  const valueNow = playerCorrect ? 1 : 0;
  return alpha * valueNow + (1 - alpha) * prevEMA;
}

// Hitung akurasi AI berdasarkan EMA
export function calculateAICorrectChance(ema) {
  // AI minimal 30% benar, maksimal 100%
  return 0.3 + ema * 0.7;
}

// Tentukan apakah AI menjawab benar
export function aiAnswer(aiAccuracy) {
  return Math.random() < aiAccuracy;
}
