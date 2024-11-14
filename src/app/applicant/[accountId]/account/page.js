'use client';
import styles from './page.module.scss';
import Account from '@/components/Account/AccountApplicant';
import { useDispatch, useSelector } from 'react-redux';
import Nav from '@/components/Nav/Nav';
import AsideSteps from '@/components/Account/AsideSteps/AsideSteps';
import { getApplicantData } from '@/store/API/accountUserSlice';
import { getResumeDetailById } from '@/store/API/resumeSlice';
import { useEffect } from 'react';
import { useUserId } from '@/hooks/useUserId';

export default function ApplicantAccount({ resume_id = 27 }) {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getApplicantData(useUserId('access_token')));
    dispatch(getResumeDetailById(resume_id));
  }, [dispatch]);
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Аккаунт" />
      </nav>
      <div className={styles.container}>
        <aside>
          <div className={styles.sidebarContainer}>
            <AsideSteps />
          </div>
        </aside>
        <div>
          <Account />
        </div>
      </div>
    </main>
  );
}
