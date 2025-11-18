
import React, { useState } from 'react';
import type { Question } from '../types';

interface QuizProps {
    questions: Question[];
    onSubmit: (answers: (number | null)[]) => void;
    moduleTitle: string;
}

const Quiz: React.FC<QuizProps> = ({ questions, onSubmit, moduleTitle }) => {
    const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));

    const handleAnswerChange = (questionIndex: number, optionIndex: number) => {
        const newAnswers = [...answers];
        newAnswers[questionIndex] = optionIndex;
        setAnswers(newAnswers);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (answers.includes(null)) {
            alert('Por favor, responda todas las preguntas antes de continuar.');
            return;
        }
        onSubmit(answers);
    };

    return (
        <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
            <h3 className="text-2xl font-bold text-center mb-6 text-yellow-800">Autoevaluación: {moduleTitle}</h3>
            <form onSubmit={handleSubmit}>
                <div className="space-y-8">
                    {questions.map((q, qIndex) => (
                        <div key={qIndex}>
                            <p className="font-semibold text-lg mb-4 text-gray-800">{qIndex + 1}. {q.question}</p>
                            <div className="space-y-3">
                                {q.options.map((option, oIndex) => {
                                    const isSelected = answers[qIndex] === oIndex;
                                    const optionClasses = `block w-full text-left p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${isSelected ? ' bg-yellow-200 border-yellow-500' : ' bg-white hover:bg-yellow-100 border-gray-300'}`;

                                    return (
                                        <button
                                            type="button"
                                            key={oIndex}
                                            onClick={() => handleAnswerChange(qIndex, oIndex)}
                                            className={optionClasses}
                                        >
                                            {option}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-8 text-center">
                    <button 
                        type="submit" 
                        className="px-8 py-3 rounded-lg bg-yellow-500 text-white font-bold hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition-transform transform hover:scale-105 shadow-lg">
                        Guardar y Continuar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Quiz;
