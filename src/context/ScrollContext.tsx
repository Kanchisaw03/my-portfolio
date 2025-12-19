import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { Specimen } from '../types';

interface ScrollState {
    activeSection: 'hero' | 'specimens' | 'capabilities' | 'footer';
    activeSpecimen: Specimen | null;
    isSpecimenDetailOpen: boolean;
    highlightedSpecimenIds: string[];
}

interface ScrollContextType extends ScrollState {
    setActiveSection: (section: ScrollState['activeSection']) => void;
    openSpecimenDetail: (specimen: Specimen) => void;
    closeSpecimenDetail: () => void;
    highlightSpecimens: (ids: string[]) => void;
    clearHighlights: () => void;
}

const ScrollContext = createContext<ScrollContextType | null>(null);

export function ScrollProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<ScrollState>({
        activeSection: 'hero',
        activeSpecimen: null,
        isSpecimenDetailOpen: false,
        highlightedSpecimenIds: [],
    });

    const setActiveSection = useCallback((section: ScrollState['activeSection']) => {
        setState((prev) => ({ ...prev, activeSection: section }));
    }, []);

    const openSpecimenDetail = useCallback((specimen: Specimen) => {
        setState((prev) => ({
            ...prev,
            activeSpecimen: specimen,
            isSpecimenDetailOpen: true,
        }));
        // Lock body scroll
        document.body.style.overflow = 'hidden';
    }, []);

    const closeSpecimenDetail = useCallback(() => {
        setState((prev) => ({
            ...prev,
            activeSpecimen: null,
            isSpecimenDetailOpen: false,
        }));
        // Unlock body scroll
        document.body.style.overflow = '';
    }, []);

    const highlightSpecimens = useCallback((ids: string[]) => {
        setState((prev) => ({ ...prev, highlightedSpecimenIds: ids }));
    }, []);

    const clearHighlights = useCallback(() => {
        setState((prev) => ({ ...prev, highlightedSpecimenIds: [] }));
    }, []);

    return (
        <ScrollContext.Provider
            value={{
                ...state,
                setActiveSection,
                openSpecimenDetail,
                closeSpecimenDetail,
                highlightSpecimens,
                clearHighlights,
            }}
        >
            {children}
        </ScrollContext.Provider>
    );
}

export function useScrollContext() {
    const context = useContext(ScrollContext);
    if (!context) {
        throw new Error('useScrollContext must be used within a ScrollProvider');
    }
    return context;
}
