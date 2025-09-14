import React, { useState } from 'react';
import type { Page, QuizQuestion, TestResult } from '../types';
import { Icon } from '../components/Icon';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

interface ResultsPageProps {
  result: TestResult;
  questions: QuizQuestion[];
  onNavigate: (page: Page, params?: any) => void;
}

const ResultStatCard: React.FC<{ label: string; value: string | number; color: string; icon?: React.ReactNode }> = ({ label, value, color, icon }) => (
    <div className="text-center">
        <p className="text-gray-500">{label}</p>
        <div className={`text-4xl font-bold mt-1 ${color} flex items-center justify-center`}>
            {value}
            {icon && <span className="ml-2">{icon}</span>}
        </div>
    </div>
);

const AnswerReview: React.FC<{ question: QuizQuestion; userAnswer: number; correctAnswer: number }> = ({ question, userAnswer, correctAnswer }) => {
    const isCorrect = userAnswer === correctAnswer;
    return (
        <div className="border-t border-gray-200 py-4">
            <p className="font-semibold">{question.question}</p>
            <p className={`mt-2 text-sm ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                Your Answer: <span className="font-bold">{question.options[userAnswer]}</span>
            </p>
            {!isCorrect && (
                <p className="mt-1 text-sm text-green-600">
                    Correct Answer: <span className="font-bold">{question.options[correctAnswer]}</span>
                </p>
            )}
        </div>
    );
};

export const ResultsPage: React.FC<ResultsPageProps> = ({ result, questions, onNavigate }) => {
    const [showMore, setShowMore] = useState(false);

    const wrongAnswers = result.totalQuestions - result.score;
    const chartData = [
        { name: 'Correct', value: result.score },
        { name: 'Wrong', value: wrongAnswers },
    ];
    const COLORS = ['#8DC53F', '#F87171'];

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <p className="text-left text-sm text-gray-500 mb-2">Test Page</p>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h1 className="text-center text-3xl font-bold text-brand-text">Day 5 Test Completed!</h1>
                
                <div className="my-8 bg-green-50 p-6 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div>
                        <div className="grid grid-cols-2 gap-y-8">
                            <ResultStatCard label="Your Score" value={`${result.score}/${result.totalQuestions}`} color="text-green-600"/>
                            <ResultStatCard label="Wrong Answers" value={`${wrongAnswers}/${result.totalQuestions}`} color="text-red-500"/>
                            <ResultStatCard label="Time Taken" value={result.timeTaken} color="text-brand-text"/>
                            <ResultStatCard label="Vidya Coins Earned" value={`+${result.coinsEarned}`} color="text-yellow-500" icon={<Icon name="coin" className="w-8 h-8"/>}/>
                        </div>
                    </div>
                    <div style={{ width: '100%', height: 200 }}>
                        <ResponsiveContainer>
                            <PieChart>
                                {/* FIX: Add 'any' type to Pie label props to resolve TypeScript error from recharts library typings. */}
                                <Pie data={chartData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value" label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl">
                    <h2 className="text-xl font-bold text-brand-text mb-4">Review Your Answers</h2>
                    {result.answers.slice(0, showMore ? result.answers.length : 4).map((ans, index) => {
                        const question = questions.find(q => q.id === ans.questionId);
                        if (!question) return null;
                        return <AnswerReview key={index} question={question} userAnswer={ans.userAnswer} correctAnswer={ans.correctAnswer}/>
                    })}
                     <div className="text-center mt-4">
                        <button onClick={() => setShowMore(!showMore)} className="bg-white border border-gray-200 text-brand-green-dark font-semibold py-2 px-5 rounded-lg shadow-sm hover:bg-gray-50 transition-colors flex items-center justify-center mx-auto">
                            {showMore ? 'Show Less' : 'Know More'} <Icon name="chevronDown" className={`w-5 h-5 ml-1 transition-transform ${showMore ? 'rotate-180' : ''}`} />
                        </button>
                    </div>
                </div>

                 <div className="mt-8 flex justify-center items-center space-x-4">
                    <button 
                        onClick={() => onNavigate('course-detail', { courseId: 'mobile-app-dev', day: 6 })}
                        className="bg-brand-green-dark text-white font-semibold py-3 px-6 rounded-lg shadow transition-transform hover:scale-105"
                    >
                        Continue to Day 6
                    </button>
                    <button className="bg-white border-2 border-brand-green-dark text-brand-green-dark font-semibold py-3 px-6 rounded-lg transition-colors hover:bg-green-50 flex items-center">
                        Solve related questions <Icon name="refresh" className="w-4 h-4 ml-2"/>
                    </button>
                </div>
            </div>
        </div>
    );
};