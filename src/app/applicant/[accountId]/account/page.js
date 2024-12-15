'use client';
import styles from './page.module.scss';
import Account from '@/components/Account/AccountApplicant';
import { useDispatch, useSelector } from 'react-redux';
import Nav from '@/components/Nav/Nav';
import AsideSteps from '@/components/Account/AsideSteps/AsideSteps';
import { getApplicantData } from '@/store/API/accountUserSlice';
import { getResumeDetailById } from '@/store/API/resumeSlice';
import { useEffect, useState } from 'react';
import { useUserId } from '@/hooks/useUserId';

export default function ApplicantAccount() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getApplicantData(useUserId('access_token')));
  }, [dispatch]);
  const [isAsideVisible, setAsideVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 360) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
        setAsideVisible(true); 
      }
    };
    handleResize(); 
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const goBack = () => {
    setAsideVisible(true); 
  };

  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Аккаунт" />
      </nav>

      <div className={styles.container}>
        {isMobile ? (
          isAsideVisible ? (
            <aside>
              <div className={styles.sidebarContainer}>
              <AsideSteps
              onOptionClick={() => setAsideVisible(false)}
              />
              </div>
            </aside>
          ) : (
            <div>
              <Account goBack={goBack}/>
            </div>
          )
        ) : (
          <>
            <aside>
              <div className={styles.sidebarContainer}>
                <AsideSteps
                />
              </div>
            </aside>
            <div>
              <Account  goBack={goBack}/>
            </div>
            </>
        )}
      </div>
    </main>
  );
}
