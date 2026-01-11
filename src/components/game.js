import { useState, useEffect } from "react";
import questions from "../data/questions.json";
import QuestionCard from "./questionCard"
import { updateEMA } from "../utils/ema";
import { getAISpeed } from "../utils/aiSpeed";

function Game() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [time, setTime] = useState(0);
  const [intervalId, setIntervalId] = useState(null);

  const [userAnswerIndex, setUserAnswerIndex] = useState(null);
  const [aiAnswerIndex, setAiAnswerIndex] = useState(null);

  const MAX_QUESTIONS = 20;

  const [gameFinished, setGameFinished] = useState(false);
  const [score, setScore] = useState(0);

  // 🟦 TIMER START setiap ganti soal
  useEffect(() => {
    if (currentQuestion >= MAX_QUESTIONS) {
      setGameFinished(true);
      return;
    }

    setTime(0);
    setUserAnswerIndex(null);
    setAiAnswerIndex(null);

    const id = setInterval(() => {
      setTime((t) => t + 0.01);
    }, 10);

    setIntervalId(id);

    return () => clearInterval(id);
  }, [currentQuestion]);

  function stopTimer() {
    if (intervalId) clearInterval(intervalId);
  }

  function nextQuestion() {
    setTimeout(() => {
      setCurrentQuestion((prev) => prev + 1);
    }, 3000); // 3 detik jeda
  }

  // 🟩 USER MENJAWAB
  function handleUserAnswer(selectedIndex) {
    stopTimer();
    setUserAnswerIndex(selectedIndex);

    const q = questions[currentQuestion];

    // Hitung skor
    if (selectedIndex === q.answer) {
      setScore((s) => s + 1);
    }

    updateEMA(time);

    const aiSpeed = getAISpeed(q.difficulty);

    // AI menjawab
    setTimeout(() => {
      const aiPick = Math.floor(Math.random() * q.options.length);
      setAiAnswerIndex(aiPick);
    }, aiSpeed);

    nextQuestion();
  }

  // 🟥 AI menjawab duluan (jarang, tapi bisa)
  useEffect(() => {
    if (aiAnswerIndex !== null) stopTimer();
  }, [aiAnswerIndex]);

  if (gameFinished) {
    return (
      <div className="p-4 text-center">
        <h1 className="text-2xl font-bold mb-3">Game Selesai!</h1>
        <p className="text-lg">Skor Kamu: {score} / {MAX_QUESTIONS}</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1>Soal {currentQuestion + 1} / {MAX_QUESTIONS}</h1>

      <QuestionCard
        questionData={questions[currentQuestion]}
        onAnswer={handleUserAnswer}
        aiAnswerIndex={aiAnswerIndex}
        userAnswerIndex={userAnswerIndex}
        answerTime={time}
      />
    </div>
  );
}

export default Game;
