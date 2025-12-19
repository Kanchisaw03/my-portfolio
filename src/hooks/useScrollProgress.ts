import { useState, useEffect, useCallback } from 'react';
import type { RefObject } from 'react';

interface ScrollProgressOptions {
    threshold?: number; // 0-1, when element is considered "in view"
    offset?: number; // px offset from top
}

interface ScrollProgress {
    progress: number; // 0-1 progress through the element
    isInView: boolean;
    hasPassedStart: boolean;
    hasPassedEnd: boolean;
}

export function useScrollProgress(
    ref: RefObject<HTMLElement>,
    options: ScrollProgressOptions = {}
): ScrollProgress {
    const { threshold = 0.5, offset = 0 } = options;

    const [progress, setProgress] = useState<ScrollProgress>({
        progress: 0,
        isInView: false,
        hasPassedStart: false,
        hasPassedEnd: false,
    });

    const updateProgress = useCallback(() => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const elementHeight = rect.height;

        // Calculate how far through the element we've scrolled
        const startPoint = windowHeight - offset;
        const endPoint = -elementHeight;
        const currentPoint = rect.top;

        // Progress from 0 (element just entering) to 1 (element just leaving)
        const totalDistance = startPoint - endPoint;
        const traveled = startPoint - currentPoint;
        const rawProgress = traveled / totalDistance;

        const clampedProgress = Math.max(0, Math.min(1, rawProgress));

        // Is the element in view?
        const isInView = rect.top < windowHeight * (1 - threshold) && rect.bottom > windowHeight * threshold;

        setProgress({
            progress: clampedProgress,
            isInView,
            hasPassedStart: rect.top < windowHeight,
            hasPassedEnd: rect.bottom < 0,
        });
    }, [ref, threshold, offset]);

    useEffect(() => {
        updateProgress();

        const handleScroll = () => {
            requestAnimationFrame(updateProgress);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', updateProgress);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', updateProgress);
        };
    }, [updateProgress]);

    return progress;
}

// Hook for hero section scaling effect
export function useHeroScroll(): { scale: number; opacity: number } {
    const [state, setState] = useState({ scale: 1, opacity: 1 });

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;

            // Scale from 1 to 0.94 over first 50% of viewport
            const scrollProgress = Math.min(scrollY / (windowHeight * 0.5), 1);
            const scale = 1 - (scrollProgress * 0.06); // 1 -> 0.94
            const opacity = 1 - (scrollProgress * 0.3); // 1 -> 0.7

            setState({ scale, opacity });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return state;
}
