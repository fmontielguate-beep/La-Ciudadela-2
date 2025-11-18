
import React, { useRef } from 'react';
import { courseModules } from '../services/courseData';
import type { User, Question } from '../types';

// @ts-ignore html2canvas is imported globally via script tag in index.html
declare const html2canvas: any;

interface ResultsScreenProps {
    allAnswers: (number | null)[][];
    user: User;
    onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ allAnswers, user, onRestart }) => {
    const certificateRef = useRef<HTMLDivElement>(null);

    // Flatten questions and answers from all modules for easier processing
    const allQuestions: Question[] = courseModules.flatMap(module => module.quiz);
    const flatUserAnswers: (number | null)[] = allAnswers.flat();

    let correctAnswersCount = 0;
    flatUserAnswers.forEach((answer, index) => {
        if (answer === allQuestions[index].correctAnswer) {
            correctAnswersCount++;
        }
    });

    const totalQuestions = allQuestions.length;
    const scorePercentage = totalQuestions > 0 ? (correctAnswersCount / totalQuestions) * 100 : 0;
    const scoreColor = scorePercentage >= 70 ? 'text-green-600' : scorePercentage >= 50 ? 'text-orange-500' : 'text-red-600';

    const handleDownloadImage = async () => {
        const element = certificateRef.current;
        if (element) {
            try {
                const canvas = await html2canvas(element, {
                    scale: 2, // Higher scale for better quality
                    useCORS: true,
                    backgroundColor: '#ffffff' // Ensure background is white for the image
                });
                
                const data = canvas.toDataURL('image/png');
                const link = document.createElement('a');

                link.href = data;
                link.download = `Certificado-${user.name.replace(/\s+/g, '_')}.png`;

                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            } catch (error) {
                console.error("Error al generar la imagen:", error);
                alert("Hubo un error al intentar generar la imagen del certificado.");
            }
        }
    };

    return (
        <div className="flex flex-col items-center w-full">
            <div ref={certificateRef} className="w-full max-w-3xl bg-white p-8 rounded-xl border-2 border-yellow-300 shadow-lg">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-yellow-800">Resultados Finales del Curso</h2>
                    <p className="text-yellow-700 mt-1">Análisis de "La Ciudadela"</p>
                </div>

                <div className="my-8 text-center">
                    <h3 className="text-xl font-semibold text-gray-800">{user.name}</h3>
                    <p className="text-gray-600">Número de Colegiado: {user.licenseNumber}</p>
                </div>
                
                <div className="bg-yellow-50 rounded-lg p-6 text-center border border-yellow-200">
                    <p className="text-lg font-medium text-yellow-700">Calificación Final</p>
                    <p className={`text-6xl font-bold my-2 ${scoreColor}`}>{scorePercentage.toFixed(0)}%</p>
                    <p className="text-gray-600">({correctAnswersCount} de {totalQuestions} respuestas correctas)</p>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button
                    onClick={handleDownloadImage}
                    className="px-6 py-3 rounded-lg bg-yellow-500 text-white font-bold hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition-transform transform hover:scale-105 shadow-lg"
                >
                    Descargar Nota Obtenida
                </button>
                <button
                    onClick={onRestart}
                    className="px-6 py-3 rounded-lg bg-gray-200 text-gray-800 font-bold hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-transform transform hover:scale-105"
                >
                    Realizar el curso de nuevo
                </button>
            </div>

            <div className="w-full max-w-3xl mt-12">
                <h3 className="text-2xl font-bold text-yellow-800 text-center mb-6">Revisión Detallada</h3>
                <div className="space-y-6">
                    {allQuestions.map((question, index) => {
                        const userAnswerIndex = flatUserAnswers[index];
                        const isCorrect = userAnswerIndex === question.correctAnswer;

                        return (
                            <div key={index} className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
                                <p className="font-semibold text-lg text-gray-800 mb-3">{index + 1}. {question.question}</p>
                                <div className="space-y-2 text-gray-700">
                                    <p><strong>Tu respuesta:</strong> <span className={!isCorrect ? 'text-red-600 font-semibold' : 'text-green-700 font-semibold'}>{userAnswerIndex !== null ? question.options[userAnswerIndex] : 'No respondida'}</span></p>
                                    {!isCorrect && (
                                         <p><strong>Respuesta correcta:</strong> <span className="text-green-700 font-semibold">{question.options[question.correctAnswer]}</span></p>
                                    )}
                                    <div className="mt-2 pt-2 border-t border-gray-200 text-sm text-gray-600">
                                        <p><strong>Explicación:</strong> {question.explanation}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ResultsScreen;
