
import React, { useState } from 'react';
import { courseModules } from '../services/courseData';
import Quiz from './Quiz';
import ProgressBar from './ProgressBar';
import type { ModuleData } from '../types';

interface CourseViewProps {
    currentModuleIndex: number;
    onQuizComplete: (answers: (number | null)[]) => void;
}

const CourseView: React.FC<CourseViewProps> = ({ currentModuleIndex, onQuizComplete }) => {
    const [showQuiz, setShowQuiz] = useState(false);
    const module: ModuleData = courseModules[currentModuleIndex];

    const handleStartQuiz = () => {
        setShowQuiz(true);
    };

    const handleQuizSubmission = (answers: (number | null)[]) => {
        onQuizComplete(answers);
        setShowQuiz(false); // Reset for the next module
    };

    return (
        <div className="transition-all duration-500 ease-in-out">
            <ProgressBar current={currentModuleIndex} total={courseModules.length} />
            
            <div className="mt-6">
                <h2 className="text-3xl font-bold text-yellow-800 mb-2">{module.title}</h2>
                <p className="text-base text-yellow-700 italic mb-6">{module.summary}</p>

                {showQuiz ? (
                    <Quiz
                        questions={module.quiz}
                        onSubmit={handleQuizSubmission}
                        moduleTitle={module.title}
                    />
                ) : (
                    <div className="space-y-4 text-lg leading-relaxed text-gray-800">
                        {module.content.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                        <div className="pt-6 text-center">
                            <button
                                onClick={handleStartQuiz}
                                className="px-8 py-3 rounded-lg bg-yellow-500 text-white font-bold hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition-transform transform hover:scale-105 shadow-lg"
                            >
                                Iniciar Autoevaluación del Módulo
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CourseView;
