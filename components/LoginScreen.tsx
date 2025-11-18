
import React, { useState } from 'react';
import type { User } from '../types';

interface LoginScreenProps {
    onLogin: (user: User, isDemo?: boolean) => void;
    completedLicenseNumbers: string[];
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, completedLicenseNumbers }) => {
    const [name, setName] = useState('');
    const [licenseNumber, setLicenseNumber] = useState('');
    const [isDemoLogin, setIsDemoLogin] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (isDemoLogin) {
            if (password === 'Helena2016') {
                onLogin({ name: 'Usuario Demo', licenseNumber: '000000' }, true);
            } else {
                setError('Contraseña incorrecta para el curso de prueba.');
            }
        } else {
            if (!name.trim() || !licenseNumber.trim()) {
                setError('Todos los campos son obligatorios.');
                return;
            }
            if (completedLicenseNumbers.includes(licenseNumber.trim())) {
                setError('Este número de colegiado ya ha completado el curso.');
                return;
            }
            onLogin({ name: name.trim(), licenseNumber: licenseNumber.trim() });
        }
    };

    const inputClasses = "w-full px-4 py-3 rounded-lg bg-yellow-100 border border-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-shadow";
    const buttonClasses = "w-full px-4 py-3 rounded-lg bg-yellow-500 text-white font-bold hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition-transform transform hover:scale-105 shadow-lg";

    return (
        <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-yellow-200 flex flex-col md:flex-row min-h-[550px]">
            {/* Left Panel */}
            <div className="w-full md:w-1/2 bg-gradient-to-br from-yellow-400 to-yellow-500 p-8 sm:p-12 text-white flex flex-col justify-center items-center text-center">
                <div className="mb-4">
                    <svg className="w-24 h-24 text-white opacity-75" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M6.5 17a2.5 2.5 0 0 1-2.5-2.5V4.5A2.5 2.5 0 0 1 6.5 2H20v15H6.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </div>
                <h2 className="text-3xl font-bold">Bienvenido al Curso</h2>
                <p className="mt-2 text-yellow-100 max-w-sm">
                    Un viaje a través de la ética médica y los desafíos profesionales inspirados en "La Ciudadela".
                </p>
            </div>

            {/* Right Panel */}
            <div className="w-full md:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-yellow-800">Identificación del Participante</h3>
                <p className="text-yellow-600 mb-6">Seleccione su modo de acceso para comenzar.</p>

                <div className="bg-yellow-100 p-1.5 rounded-lg flex mb-6 transition-all duration-300">
                    <button 
                        onClick={() => setIsDemoLogin(false)} 
                        className={`w-1/2 py-2 rounded-md text-sm font-bold transition-colors ${!isDemoLogin ? 'bg-white shadow text-yellow-800' : 'text-yellow-600 hover:bg-yellow-200'}`}>
                        Curso Oficial
                    </button>
                    <button 
                        onClick={() => setIsDemoLogin(true)} 
                        className={`w-1/2 py-2 rounded-md text-sm font-bold transition-colors ${isDemoLogin ? 'bg-white shadow text-yellow-800' : 'text-yellow-600 hover:bg-yellow-200'}`}>
                        Curso de Prueba
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {isDemoLogin ? (
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-yellow-700 mb-1">Contraseña del Curso de Prueba</label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={inputClasses}
                                placeholder="Ingrese la contraseña"
                                autoFocus
                            />
                        </div>
                    ) : (
                        <>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-yellow-700 mb-1">Nombre y Apellido</label>
                                <input
                                    id="name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className={inputClasses}
                                    placeholder="Ej: Dra. Ana Torres"
                                />
                            </div>
                            <div>
                                <label htmlFor="licenseNumber" className="block text-sm font-medium text-yellow-700 mb-1">Número de Colegiado</label>
                                <input
                                    id="licenseNumber"
                                    type="text"
                                    value={licenseNumber}
                                    onChange={(e) => setLicenseNumber(e.target.value)}
                                    className={inputClasses}
                                    placeholder="Ej: 12345"
                                />
                            </div>
                        </>
                    )}
                    
                    {error && <p className="text-red-600 text-sm text-center">{error}</p>}

                    <button type="submit" className={buttonClasses}>
                        {isDemoLogin ? 'Acceder al Curso de Prueba' : 'Iniciar Curso'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginScreen;
