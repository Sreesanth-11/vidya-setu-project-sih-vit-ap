
import React, { useState } from 'react';
import type { Course, QuizQuestion, TestResult, Page } from '../types';
import { ProgressBar } from '../components/ProgressBar';

interface TestPageProps {
  course: Course;
  day: number;
  questions: QuizQuestion[];
  onTestComplete: (result: TestResult) => void;
  onNavigate: (page: Page, params?: any) => void;
}

type AnswerStatus = 'unanswered' | 'correct' | 'incorrect';

export const TestPage: React.FC<TestPageProps> = ({ course, day, questions, onTestComplete, onNavigate }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answerStatus, setAnswerStatus] = useState<AnswerStatus>('unanswered');
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleOptionSelect = (optionIndex: number) => {
    if (answerStatus !== 'unanswered') return;

    setSelectedOption(optionIndex);
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setUserAnswers(newAnswers);

    if (optionIndex === currentQuestion.correctAnswer) {
      setAnswerStatus('correct');
    } else {
      setAnswerStatus('incorrect');
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setAnswerStatus('unanswered');
    } else {
      // Test finished
      const score = userAnswers.filter((ans, i) => ans === questions[i].correctAnswer).length;
      const result: TestResult = {
        score: score,
        totalQuestions: questions.length,
        timeTaken: "6 min 30 sec", // Dummy data
        coinsEarned: score * 5, // Dummy calculation
        answers: userAnswers.map((ans, i) => ({
          questionId: questions[i].id,
          userAnswer: ans!,
          correctAnswer: questions[i].correctAnswer,
        })),
      };
      onTestComplete(result);
      onNavigate('results');
    }
  };
  
  const getOptionClasses = (index: number) => {
    if (answerStatus === 'unanswered') {
      return 'border-gray-300 hover:border-brand-green-light hover:bg-green-50';
    }
    if (index === currentQuestion.correctAnswer) {
      return 'border-green-500 bg-green-100 text-green-800 font-semibold';
    }
    if (index === selectedOption && answerStatus === 'incorrect') {
       return 'border-red-500 bg-red-100 text-red-800 font-semibold';
    }
    return 'border-gray-300 opacity-70';
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-gray-500">Course Name:</span>
            <h2 className="text-xl font-bold text-brand-text">{course.name}</h2>
          </div>
          <div>
            <span className="text-gray-500">Progress:</span>
            <p className="font-semibold text-brand-green-dark">{currentQuestionIndex + 1} of {questions.length}</p>
          </div>
        </div>
        <ProgressBar value={progress} className="mt-4" />
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="mb-6">
          <p className="font-semibold text-lg text-brand-text">
            Q{currentQuestionIndex + 1}. {currentQuestion.question}
          </p>
        </div>

        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionSelect(index)}
              disabled={answerStatus !== 'unanswered'}
              className={`w-full text-left p-4 border-2 rounded-lg transition-colors ${getOptionClasses(index)}`}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>

        {answerStatus !== 'unanswered' && (
          <div className={`mt-6 p-4 rounded-lg ${answerStatus === 'correct' ? 'bg-green-50' : 'bg-red-50'}`}>
            <h4 className={`font-bold ${answerStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
              {answerStatus === 'correct' ? 'Correct Answer!' : 'Incorrect Answer!'}
            </h4>
            <p className="text-sm mt-1 text-gray-600">{currentQuestion.explanation}</p>
          </div>
        )}

        {answerStatus !== 'unanswered' && (
          <div className="text-right mt-6">
            <button
              onClick={handleNextQuestion}
              className="bg-brand-green-light text-white font-semibold py-3 px-8 rounded-lg shadow transition-transform hover:scale-105"
            >
              {currentQuestionIndex < questions.length - 1 ? 'Continue to Next Question' : 'Finish Test'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
