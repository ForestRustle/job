'use client';
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from './MobileFilterWrapper.module.scss';
import FilterForMobile from '@/components/UI/Filter/FilterForMobile/FilterForMobile';

const MobileFilterWrapper = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [isVacancy, setIsVacancy] = useState(false);
  const [isResume, setIsResume] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const shouldShowFilter = !(
      pathname.includes('createVacancy') ||
      pathname.includes('chat') ||
      pathname.includes('favorites') ||
      pathname.includes('filter')
    );

    setIsVacancy(pathname.includes('vacancies'));
    setIsResume(pathname.includes('resumes'));
    setShowFilter(shouldShowFilter);
  }, [pathname]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 580);
    };

    checkMobile();

    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  if (!isMobile || !showFilter) return null;

  return (
    <div className={styles.mobileFilterWrapper}>
      <FilterForMobile forVacancy={isVacancy} forResume={isResume} />
    </div>
  );
};

export default MobileFilterWrapper;
