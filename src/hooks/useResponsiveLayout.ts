'use client';
import { useState, useEffect, useCallback, useRef } from 'react';

const useResponsiveLayout = () => {
    const [isAsideVisible, setAsideVisible] = useState(true);
    const [isMobile, setIsMobile] = useState(() => {
        if (typeof window !== 'undefined') {
            return window.innerWidth <= 580;
        }
        return false;
    });

    // Храним id таймера в ref, чтобы не пересоздавался
    const timeoutRef = useRef(null);

    const handleResize = useCallback(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            const mobile = window.innerWidth <= 580;
            setIsMobile(mobile);

            if (!mobile) {
                setAsideVisible(true);
            }
        }, 150);
    }, []);

    useEffect(() => {
        // Первичная проверка
        handleResize();

        window.addEventListener('resize', handleResize);

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            window.removeEventListener('resize', handleResize);
        };
    }, [handleResize]);

    return { isAsideVisible, setAsideVisible, isMobile };
};

export default useResponsiveLayout;
