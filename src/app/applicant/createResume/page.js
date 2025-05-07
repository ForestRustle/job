'use client';
import Nav from '@/components/Nav/Nav';
import ResumeForm from '@/components/ResumeForm/ResumeForm';
import ProgressBar from '@/components/ResumeForm/ProgressBar/ProgressBar';
import styles from './page.module.scss';
import { getApplicantData } from '@/store/API/accountUserSlice';
import { getResumeDetailById, resetResume } from '@/store/API/resumeSlice';
import { useUserId } from '@/hooks/useUserId';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useRef, useState } from 'react';
import LoadingSpinner from '@/components/UI/LoadingSpinner/LoadingSpinner';
import { linkHrefVacancies } from '@/Links';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import BackButton from '@/components/UI/BackButton/BackButton';

export default function CreateResume() {
  const dispatch = useDispatch();
  const userData = useSelector((state) => {
    return state.accountUser.applicant;
  });
  const openPublish = useSelector((state) => state.form.openPublish);
  const { isMobile } = useResponsiveLayout();
  const isLoading = useSelector((state) => state.resume.isLoading);
  const [formVersion, setFormVersion] = useState(0);
  const applicant = useSelector((state) => state.accountUser.applicant)
  const employer = useSelector((state) => state.accountUser.employer)

  // // const didReset = useRef(false);
  
  // // if (!didReset.current) {
  // //   dispatch(resetResume());
  // //   didReset.current = true;
  // // }

  // // useEffect(() => {
  // //   dispatch(getApplicantData(useUserId('access_token')));
  // // }, []);


  // // Сброс store при смене роли
  // useEffect(() => {
  //   setFormVersion((v) => v + 1);      // инкремент версии формы
  //   dispatch(resetResume());           // чистим Redux
  // }, [applicant, employer]);

  // // Подгрузка резюме после сброса
  const isLoadingApplicant = useSelector((s) => s.accountUser.isLoading);

  // useEffect(() => {
  //   if (!isLoadingApplicant && userData.resume_ids !== undefined) {
  //     if (userData.resume_ids.length > 0) {
  //       userData.resume_ids.forEach((id) => dispatch(getResumeDetailById(id)));
  //     }
  //   }
  // }, [isLoadingApplicant, userData.resume_ids]);


  // useEffect(() => {
  //   if (!isLoadingApplicant && (applicant || employer)) {
  //     dispatch(resetResume()); // очищаем старые данные
  //     if (userData?.resume_ids?.length > 0) {
  //       userData.resume_ids.forEach((id) => dispatch(getResumeDetailById(id)));
  //     }
  //   }
  // }, [isLoadingApplicant, applicant, employer]);

  useEffect(() => {
    if (!isLoadingApplicant && (applicant || employer)) {
      dispatch(resetResume());
      setFormVersion((v) => v + 1);
    }
  }, [isLoadingApplicant, applicant, employer]);

  useEffect(() => {
    if (!isLoadingApplicant && userData?.resume_ids?.length > 0) {
      userData.resume_ids.forEach((id) => dispatch(getResumeDetailById(id)));
    }
  }, [isLoadingApplicant, userData?.resume_ids]);

  console.log("Current applicant:", applicant);
  console.log("Applicant resume_ids:", userData?.resume_ids);



  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Создание резюме" />
        {/* <button className={styles.btn__download}>Загрузить с hh</button> */}
      </nav>
      {!openPublish && (
        <div className={styles.back}>
          <BackButton
            nameLink={'Создание резюме'}
            linkToBack={linkHrefVacancies}
            isMobile={true}
          />
        </div>
      )}
      <div className={styles.container}>
        <aside>
          <div className={styles.sidebarContainer}>
            {!openPublish && <ProgressBar />}
          </div>
        </aside>
        {/* {isLoading ? <LoadingSpinner /> : <ResumeForm key={formVersion}/>} */}
        {isLoading || !userData?.resume_ids ? (
          <LoadingSpinner />
        ) : (
          <ResumeForm key={formVersion}/>
        )}
      </div>
    </main>
  );
}
