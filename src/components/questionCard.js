function QuestionCard({ questionData, onAnswer, aiAnswerIndex, userAnswerIndex, answerTime }) {
  return (
    <div className="p-4 border rounded-md relative">

      {/* Timer real-time di pojok kanan atas */}
      <div style={{ position: "absolute", top: 10, right: 10, fontWeight: "bold" }}>
        ⏱ {answerTime.toFixed(2)}s
      </div>

      <h2 className="font-semibold mb-2">{questionData.question}</h2>

      <div className="grid grid-cols-1 gap-2">
        {questionData.options.map((opt, index) => {
          let bg = "white";
          if (userAnswerIndex === index) bg = "#68D391"; // hijau
          if (aiAnswerIndex === index) bg = "#FC8181"; // merah

          return (
            <button
              key={index}
              onClick={() => onAnswer(index)}
              style={{
                backgroundColor: bg,
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default QuestionCard;