'use client';
import { useEffect, useState } from 'react';
import DetailedCookieNotice from './DetailedCookieNotice';
import ShortCookieNotice from './ShortCookieNotice';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';

const CookieNoticeContainer = () => {
    const [isAccepted, setIsAccepted] = useState(true);
    const [showDetailed, setShowDetailed] = useState(false);
    const { isMobile } = useResponsiveLayout();

    useEffect(() => {
        const cookiesAccepted = localStorage.getItem('cookiesAccepted');
        setIsAccepted(cookiesAccepted === 'true');
    }, []);

    const handleAccept = () => {
        setIsAccepted(true);
        localStorage.setItem('cookiesAccepted', 'true');
    };

    const handleShowMore = () => {
        setShowDetailed(true);
    };

    if (isAccepted) {
        return null;
    }

    return !isMobile ? (
        <DetailedCookieNotice onAccept={handleAccept} />
    ) : (
        <ShortCookieNotice
            onAccept={handleAccept}
            onShowMore={handleShowMore}
            showDetailed={showDetailed}
        />
    );
};

export default CookieNoticeContainer;
