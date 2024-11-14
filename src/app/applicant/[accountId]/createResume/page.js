'use client';
import Nav from '@/components/Nav/Nav';
import ResumeForm from '@/components/ResumeForm/ResumeForm';
import ProgressBar from '@/components/ResumeForm/ProgressBar/ProgressBar';
import styles from './page.module.scss';
import { getApplicantData } from '@/store/API/accountUserSlice';
import { getResumeDetailById } from '@/store/API/resumeSlice';
import { useUserId } from '@/hooks/useUserId';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';

export default function CreateResume({ resume_id = 27 }) {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getApplicantData(useUserId('access_token')));
    dispatch(getResumeDetailById(resume_id));
  }, [dispatch]);
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Создание резюме" />
        {/* <button className={styles.btn__download}>Загрузить с hh</button> */}
      </nav>
      <div className={styles.container}>
        <aside>
          <div className={styles.sidebarContainer}>
            <ProgressBar />
          </div>
        </aside>
        <ResumeForm />
      </div>
    </main>
  );
}
