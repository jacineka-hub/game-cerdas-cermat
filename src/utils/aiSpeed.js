import { getEMA } from "./ema";

export function getAISpeed(difficulty) {
  const userEMA = getEMA(); // ambil EMA terbaru

  let factor = 0.9; // default untuk easy
  if (difficulty === "medium") factor = 0.8;
  if (difficulty === "hard") factor = 0.7;

  const aiAnswerTime = userEMA * factor;

  return aiAnswerTime * 1000; // jadikan ms untuk setTimeout
}