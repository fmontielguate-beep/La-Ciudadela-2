
export interface User {
    name: string;
    licenseNumber: string;
}

export interface Question {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
}

export interface ModuleData {
    title: string;
    summary: string;
    content: string[];
    quiz: Question[];
}
