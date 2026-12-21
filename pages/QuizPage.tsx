import React from 'react';
import { useNavigate } from 'react-router-dom';
import QuizMode from '../components/QuizMode';

const QuizPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <QuizMode onExit={() => navigate('/')} />
    );
};

export default QuizPage;
