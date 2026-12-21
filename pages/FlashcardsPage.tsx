import React from 'react';
import { useNavigate } from 'react-router-dom';
import FlashcardMode from '../components/FlashcardMode';
import { ALL_ELEMENTS } from '../constants';

const FlashcardsPage: React.FC = () => {
    const navigate = useNavigate();

    // Use all elements for flashcard study
    // (favorites filtering can be added later via context/state)
    return (
        <FlashcardMode
            elements={ALL_ELEMENTS}
            onExit={() => navigate('/')}
        />
    );
};

export default FlashcardsPage;
