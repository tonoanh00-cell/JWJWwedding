import React, { useState } from 'react';
import '../css/Quiz.css';

// 🚨 바로 이 부분! 질문을 하나만 남기고 모두 지웠습니다.
const questions = [
  {
    questionText: '신혼여행지로 올바른 곳은?',
    correctAnswer: '저희는 태국으로 여행갑니다.',
    answerOptions: [
      { answerText: '일본', isCorrect: false },
      { answerText: '몽골', isCorrect: false },
      { answerText: '캐나다', isCorrect: false },
      { answerText: '스페인', isCorrect: false },
      { answerText: '태국', isCorrect: true },
    ],
  },
];


function Quiz() {

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [score, setScore] = useState(0);
  const [answerFeedback, setAnswerFeedback] = useState(null);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);


  const handleAnswerButtonClick = (correctAnswer, isCorrect, index) => {
      const nextQuestion = currentQuestion + 1;
      setSelectedOptionIndex(index);
    
      if (isCorrect) {
        setScore(score + 1);
        setAnswerFeedback(`정답입니다!`);
      } else {
        setAnswerFeedback(`틀렸습니다! ${correctAnswer} `);
      }
    
      setTimeout(() => {
        if (nextQuestion < questions.length) {
          setCurrentQuestion(nextQuestion);
        } else {
          setShowScore(true);
        }
        setAnswerFeedback(null);
        setSelectedOptionIndex(null);
      }, 3000);
    };

    const handleRestart = () => {
      setCurrentQuestion(0);
      setShowScore(false);
      setScore(0);
      setSelectedOptionIndex(null);
    };

  return (
    <div className='container bc-pink'>
      <div className='title'>깜짝 퀴즈</div>
      {showScore ? (
      <div className='score-section'>
        <div>{questions.length} 문제 중에 <span className='my-score'>{score} 문제</span> 맞혔습니다! </div>
        <button onClick={handleRestart} className='restart-button'>다시하기</button> 
      </div>
      ) : (
          <>
          <div className='question-section'>
              <div className='question-count'>
              <span>문제 {currentQuestion + 1}</span>/{questions.length}
              </div>
              <div className='question-text'>
                <div>신랑♥신부</div>
                <div>{questions[currentQuestion].questionText}</div>
              </div>
          </div>
          <div className='answer-section'>
              {questions[currentQuestion].answerOptions.map((answerOption, index) => (
              <button
                  className={`answer-button ${selectedOptionIndex === index ? (answerOption.isCorrect ? 'correct' : 'incorrect') : ''}`}
                  onClick={() => handleAnswerButtonClick(questions[currentQuestion].correctAnswer, answerOption.isCorrect, index)}
                  key={index}
              >
                {answerOption.answerText}
              </button>
              ))}
          </div>
          {answerFeedback && <div className='feedback'>{answerFeedback}</div>}
          </>
      )}
    </div>
  )
}

export default Quiz