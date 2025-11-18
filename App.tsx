
import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import CourseView from './components/CourseView';
import ResultsScreen from './components/ResultsScreen';
import { courseModules } from './services/courseData';
import type { User } from './types';

const COMPLETED_COURSES_KEY = 'completedCourses';

const App: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [isDemo, setIsDemo] = useState<boolean>(false);
    const [completedLicenseNumbers, setCompletedLicenseNumbers] = useState<string[]>([]);
    const [currentModuleIndex, setCurrentModuleIndex] = useState<number>(0);
    const [allAnswers, setAllAnswers] = useState<(number | null)[][]>([]);
    const [isCourseFinished, setIsCourseFinished] = useState<boolean>(false);

    useEffect(() => {
        try {
            const storedData = localStorage.getItem(COMPLETED_COURSES_KEY);
            if (storedData) {
                setCompletedLicenseNumbers(JSON.parse(storedData));
            }
        } catch (error) {
            console.error("Error al leer del localStorage:", error);
            setCompletedLicenseNumbers([]);
        }
    }, []);

    const handleLogin = (loggedInUser: User, demo: boolean = false) => {
        if (!demo) {
            const licenseNumber = loggedInUser.licenseNumber;
            if (completedLicenseNumbers.includes(licenseNumber)) {
                alert('Este número de colegiado ya ha completado el curso. No se puede realizar más de una vez.');
                return;
            }
        }
        setUser(loggedInUser);
        setIsDemo(demo);
    };

    const handleQuizComplete = (moduleAnswers: (number | null)[]) => {
        const newAnswers = [...allAnswers, moduleAnswers];
        setAllAnswers(newAnswers);

        if (currentModuleIndex < courseModules.length - 1) {
            setCurrentModuleIndex(prev => prev + 1);
        } else {
            finishCourse();
        }
    };
    
    const finishCourse = () => {
        if (user && !isDemo) {
            const updatedCompleted = [...completedLicenseNumbers, user.licenseNumber];
            localStorage.setItem(COMPLETED_COURSES_KEY, JSON.stringify(updatedCompleted));
            setCompletedLicenseNumbers(updatedCompleted);
        }
        setIsCourseFinished(true);
    };

    const restartCourse = () => {
        setUser(null);
        setIsDemo(false);
        setCurrentModuleIndex(0);
        setAllAnswers([]);
        setIsCourseFinished(false);
    };

    const renderContent = () => {
        if (!user) {
            return <LoginScreen onLogin={handleLogin} completedLicenseNumbers={completedLicenseNumbers} />;
        }
        if (isCourseFinished) {
            return <ResultsScreen allAnswers={allAnswers} user={user} onRestart={restartCourse} />;
        }
        return (
            <CourseView
                currentModuleIndex={currentModuleIndex}
                onQuizComplete={handleQuizComplete}
            />
        );
    };

    return (
        <div className="min-h-screen bg-yellow-50 text-yellow-900 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
            <div className="w-full max-w-5xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-4xl sm:text-5xl font-bold text-yellow-800 tracking-tight">Análisis de "La Ciudadela"</h1>
                    <p className="text-lg text-yellow-700 mt-2">Un Curso Interactivo sobre Ética y Práctica Médica</p>
                </header>
                <main className={!user ? '' : "bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-10 border border-yellow-200"}>
                    {renderContent()}
                </main>
                <footer className="text-center mt-8 text-yellow-600 text-sm">
                    <p>&copy; {new Date().getFullYear()} Academia Pediátrica. Todos los derechos reservados.</p>
                </footer>
            </div>
        </div>
    );
};

export default App;
