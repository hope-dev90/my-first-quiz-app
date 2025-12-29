import { useState, useEffect } from "react";
import questions from "../data/questions";

interface QuizProps {
  darkMode: boolean;
}

function Quiz({ darkMode }: QuizProps) {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);

  function handleAnswer(index: number) {
    if (index === questions[current].correctAnswer) {
      setScore(score + 1);
    }

    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
      setTimeLeft(15);
    } else {
      setShowResult(true);
    }
  }

  // Timer
  useEffect(() => {
    if (!showResult && started) {
      if (timeLeft === 0) {
        handleAnswer(-1); // move to next question if time runs out
      }
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, showResult, current, started]);

  // Welcome screen
  if (!started) {
    return (
      <div className="welcome">
        <h2>👋 Welcome to My Quiz App</h2>
        <p>Test your knowledge and see how smart you are!</p>
        <button className="start-btn" onClick={() => setStarted(true)}>
          Start Quiz
        </button>
      </div>
    );
  }

  // Result screen
  if (showResult) {
    const isPerfect = score === questions.length;

    return (
      <div className="result">
        <h2>
          Your Score: {score}/{questions.length}
        </h2>
        {isPerfect && (
          <p className="congrats">🎉 Congratulations! You maximized!</p>
        )}
        <button
          className="restart-btn"
          onClick={() => {
            setCurrent(0);
            setScore(0);
            setShowResult(false);
            setTimeLeft(15);
            setStarted(false);
          }}
        >
          🔄 Restart Quiz
        </button>
      </div>
    );
  }

  // Quiz question screen
  return (
    <div>
      <p style={{ color: timeLeft <= 5 ? "#e53e3e" : darkMode ? "#e2e8f0" : "#2d3748" }}>
        ⏱ Time Left: {timeLeft}s
      </p>
      <h2 className="quiz-question">{questions[current].question}</h2>
      <div className="options">
        {questions[current].options.map((option, i) => (
          <button
            key={i}
            className="option-btn"
            onClick={() => handleAnswer(i)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Quiz;
