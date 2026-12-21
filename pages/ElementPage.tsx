import React, { useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ALL_ELEMENTS } from '../constants';
import ElementModal from '../components/ElementModal';

const ElementPage: React.FC = () => {
    const { name } = useParams<{ name: string }>();
    const navigate = useNavigate();

    const element = useMemo(() => {
        if (!name) return null;
        const lowerName = name.toLowerCase();
        return ALL_ELEMENTS.find(e => e.name.toLowerCase() === lowerName) || null;
    }, [name]);

    const handleClose = useCallback(() => {
        navigate('/');
    }, [navigate]);

    const handleNext = useCallback(() => {
        if (!element) return;
        const currentIndex = ALL_ELEMENTS.findIndex(e => e.atomicNumber === element.atomicNumber);
        if (currentIndex === -1) return;
        const nextIndex = (currentIndex + 1) % ALL_ELEMENTS.length;
        navigate(`/element/${ALL_ELEMENTS[nextIndex].name}`);
    }, [element, navigate]);

    const handlePrev = useCallback(() => {
        if (!element) return;
        const currentIndex = ALL_ELEMENTS.findIndex(e => e.atomicNumber === element.atomicNumber);
        if (currentIndex === -1) return;
        const prevIndex = (currentIndex - 1 + ALL_ELEMENTS.length) % ALL_ELEMENTS.length;
        navigate(`/element/${ALL_ELEMENTS[prevIndex].name}`);
    }, [element, navigate]);

    if (!element) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-500 dark:text-gray-400">
                <p className="text-xl font-semibold mb-2">Element not found</p>
                <p className="text-sm mb-4">No element matches "{name}"</p>
                <button
                    onClick={() => navigate('/')}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                    Back to Table
                </button>
            </div>
        );
    }

    return (
        <ElementModal
            element={element}
            onClose={handleClose}
            onToggleFavorite={() => { }}
            isFavorite={false}
            onNext={handleNext}
            onPrev={handlePrev}
        />
    );
};

export default ElementPage;
