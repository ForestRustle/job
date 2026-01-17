// // нерабочий новый код
'use client';
import Nav from '@/components/Nav/Nav';
import ResumeForm from '@/components/ResumeForm/ResumeForm';
import ProgressBar from '@/components/ResumeForm/ProgressBar/ProgressBar';
import styles from './page.module.scss';
import { getApplicantData } from '@/store/API/accountUserSlice';
import { getResumeDetailById, resetResume } from '@/store/API/resumeSlice';
import { useUserId } from '@/hooks/useUserId';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import LoadingSpinner from '@/components/UI/LoadingSpinner/LoadingSpinner';
import { linkHrefVacancies } from '@/Links';
import BackButton from '@/components/UI/BackButton/BackButton';
import { setStep } from '@/store/progressSlice';
import { setFirstPageForm } from '@/store/pageSlice';
import ModalPublishResume from '@/components/modals/ModalPublish/ModalPublishResume';
import { closePublishModal } from '@/store/formSlice';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';

export default function UpdateResume() {
  const dispatch = useDispatch();
  const applicant = useSelector(s => s.accountUser.applicant);
  const isLoadingApplicant = useSelector(s => s.accountUser.isLoading);
  const isLoadingResume = useSelector(s => s.resume.isLoading);
  const openPublish = useSelector(s => s.form.openPublish);
  const { isMobile } = useResponsiveLayout();

  const isLoading = useSelector((state) => state.resume.isLoading);

  const userData = useSelector((state) => {
    return state.accountUser.applicant;
  });

  useEffect(() => {
    if (userData.resume_ids) {
      userData.resume_ids.forEach((id_resume, index) => {
        dispatch(getResumeDetailById(id_resume));
      });
    }
    dispatch(getApplicantData(useUserId('access_token')));
  }, [userData.user.email]);

  useEffect(() => {
    return () => {
      dispatch(setStep(0));
      dispatch(setFirstPageForm());
    };
  }, []);

  useEffect(() => {
    dispatch(resetResume());
  }, [applicant?.user?.email]);

  const loading = isLoadingApplicant || isLoadingResume;


  return (
    <main className={styles.main}>
        <nav className={styles.nav}>
          <Nav page="Редактирование резюме" />
        </nav>
      {!openPublish && (
        <div className={styles.back}>
          <BackButton
            nameLink={'Редактирование резюме'}
            linkToBack={linkHrefVacancies}
            isMobile={true}
          />
        </div>
      )}
      <div className={styles.container}>
        <aside>
          <div className={styles.sidebarContainer}>
            {(!openPublish || !isMobile) && <ProgressBar />}
          </div>
        </aside>
        {isLoading ? <LoadingSpinner /> : (!isMobile || !openPublish) && <ResumeForm create={false} />}
      </div>
      <ModalPublishResume 
        open={openPublish} 
        handleClose={() => dispatch(closePublishModal())} 
      />
    </main>
  );
}
