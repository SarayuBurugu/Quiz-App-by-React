import React, { useState } from "react";
import "./Quiz.css";
import { data } from "../../assets/data";

const Quiz = () => {
  let [quizStarted, setQuizStarted] = useState(false); // NEW state for start page
  let [index, setIndex] = useState(0);
  let [question, setQuestion] = useState(data[index]);
  let [lock, setLock] = useState(false);
  let [score, setScore] = useState(0);
  let [showResult, setShowResult] = useState(false);

  const checkAns = (e, ans) => {
    if (lock === false) {
      if (question.ans === ans) {
        e.target.classList.add("correct");
        setScore(score + 1);
      } else {
        e.target.classList.add("wrong");

        // Highlight correct option if wrong is clicked
        const options = document.querySelectorAll("li");
        options[question.ans - 1].classList.add("correct");
      }
      setLock(true);
    }
  };

  const nextQuestion = () => {
    if (index + 1 < data.length) {
      setIndex(index + 1);
      setQuestion(data[index + 1]);
      setLock(false);

      // Clear previous option styles
      const options = document.querySelectorAll("li");
      options.forEach((option) => {
        option.classList.remove("correct", "wrong");
      });
    } else {
      setShowResult(true);
    }
  };

  // Restart quiz
  const resetQuiz = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setLock(false);
    setShowResult(false);
    setQuizStarted(false); // Back to Start Page

    const options = document.querySelectorAll("li");
    options.forEach((option) => {
      option.classList.remove("correct", "wrong");
    });
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />

      {!quizStarted ? (
        <div className="start-screen">
          <h2>Welcome to the Quiz</h2>
          <button onClick={() => setQuizStarted(true)}>Start Quiz</button>
        </div>
      ) : showResult ? (
        <div>
          <h2>
            You scored {score} out of {data.length}
          </h2>
          <button onClick={resetQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <>
          <h2>
            {index + 1}. {question.question}
          </h2>
          <ul>
            <li onClick={(e) => checkAns(e, 1)}>{question.option1}</li>
            <li onClick={(e) => checkAns(e, 2)}>{question.option2}</li>
            <li onClick={(e) => checkAns(e, 3)}>{question.option3}</li>
            <li onClick={(e) => checkAns(e, 4)}>{question.option4}</li>
          </ul>
          <button onClick={nextQuestion}>
            {index + 1 === data.length ? "Finish" : "Next"}
          </button>
          <div className="index">
            {index + 1} of {data.length} questions
          </div>
        </>
      )}
    </div>
  );
};

export default Quiz;
