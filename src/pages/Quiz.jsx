import { useState, useEffect } from "react";
import "./Quiz.css";
import { quizzes } from "../data/quiz";
import Navbar from "../components/Navbar/Navbar";
const topics = [
  "Variables",
  "Functions",
  "Arrays",
  "Objects",
  "Loops",
  "DOM"
];

export default function Quiz() {

  const [selectedTopic, setSelectedTopic] = useState(null);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);

  const questions =
    selectedTopic
      ? quizzes[selectedTopic] || []
      : [];

  useEffect(() => {

    if (!selectedTopic) return;
    if (showResult) return;

    const timer = setTimeout(() => {

      if (timeLeft > 0) {
        setTimeLeft(prev => prev - 1);
      } else {

        if (current + 1 < questions.length) {

          setCurrent(prev => prev + 1);
          setTimeLeft(15);

        } else {

          setShowResult(true);

        }

      }

    }, 1000);

    return () => clearTimeout(timer);

  }, [
    timeLeft,
    current,
    selectedTopic,
    showResult,
    questions.length
  ]);

  function nextQuestion() {

    if (current + 1 < questions.length) {

      setCurrent(prev => prev + 1);
      setTimeLeft(15);

    } else {

      setShowResult(true);

    }

  }

  function checkAnswer(option) {

    if (option === questions[current].answer) {
      setScore(prev => prev + 1);
    }

    nextQuestion();

  }

  function restartQuiz() {

    setSelectedTopic(null);
    setCurrent(0);
    setScore(0);
    setShowResult(false);
    setTimeLeft(15);

  }

  
if (!selectedTopic) {

  return (

    <div className="quiz-page">

      {/* HEADER */}
 <Navbar />
     

      {/* HERO SECTION */}

      <div className="hero-section">

        <h1>JavaScript Quiz Center</h1>

        <p>
          Test your JavaScript skills with
          72+ interview questions, timer based
          quizzes and earn certificates.
        </p>

      </div>

      {/* TOPICS */}

      <div className="topic-grid">

        {topics.map((topic, index) => (

          <div
            key={index}
            className="topic-card"
          >

            <div className="topic-icon">
              📘
            </div>

            <h2>{topic}</h2>

            <p>
              {quizzes[topic]?.length} Questions
              <br />
              ⏱ Timer Enabled
              <br />
              🎓 Certificate
            </p>

            <button
              onClick={() => {

                setSelectedTopic(topic);
                setCurrent(0);
                setScore(0);
                setShowResult(false);
                setTimeLeft(15);

              }}
            >
              Start Quiz
            </button>

          </div>

        ))}

      </div>

    </div>

  );


        

  }

  if (questions.length === 0) {

    return (

      <div className="quiz-page">

        <h1>No Questions Found</h1>

        <button
          onClick={restartQuiz}
        >
          Back
        </button>

      </div>

    );

  }

  if (showResult) {

    const percentage =
      Math.round(
        (score / questions.length) * 100
      );

    return (

      <div className="quiz-page">

        <div className="result-card">

          <h1>🎓 Certificate</h1>

          <h2>{selectedTopic} Quiz</h2>

          <h3>
            Score: {score}/{questions.length}
          </h3>

          <h3>
            Percentage: {percentage}%
          </h3>

          <p>

            {
              percentage >= 80
                ? "🔥 Excellent"
                : percentage >= 60
                ? "👍 Good Job"
                : "📚 Keep Practicing"
            }

          </p>

          <button
            onClick={restartQuiz}
          >
            Back To Topics
          </button>

        </div>

      </div>

    );

  }

  const progress =
    ((current + 1) / questions.length) * 100;

  return (

    <div className="quiz-page">

      <div className="quiz-card">

        <div className="quiz-header">

          <span>
            Q{current + 1} of {questions.length}
          </span>

          <span className="timer">
            ⏱ {timeLeft}s
          </span>

        </div>

        <div className="progress">

          <div
            className="progress-fill"
            style={{
              width: `${progress}%`
            }}
          />

        </div>

       <h2 className="question-title">
  Q{current + 1}. {questions[current]?.question}
</h2>

        {
          questions[current]?.options.map(
            (option, index) => (

              <button
                key={index}
                className="option-btn"
                onClick={() =>
                  checkAnswer(option)
                }
              >
                {option}
              </button>

            )
          )
        }

      </div>

    </div>

  );

}