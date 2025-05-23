// нерабочий новый код
//  'use client';
// import Nav from '@/components/Nav/Nav';
// import ResumeForm from '@/components/ResumeForm/ResumeForm';
// import ProgressBar from '@/components/ResumeForm/ProgressBar/ProgressBar';
// import styles from './page.module.scss';
// import { getApplicantData } from '@/store/API/accountUserSlice';
// import { getResumeDetailById, resetResume } from '@/store/API/resumeSlice';
// import { useUserId } from '@/hooks/useUserId';
// import { useDispatch, useSelector } from 'react-redux';
// import { useEffect, useRef, useState } from 'react';
// import LoadingSpinner from '@/components/UI/LoadingSpinner/LoadingSpinner';
// import { linkHrefVacancies } from '@/Links';
// import useResponsiveLayout from '@/hooks/useResponsiveLayout';
// import BackButton from '@/components/UI/BackButton/BackButton';
//  // const dispatch = useDispatch();
//   // const { isMobile } = useResponsiveLayout();

//   // const applicant = useSelector(s => s.accountUser.applicant);
//   // const isLoadingApplicant = useSelector(s => s.accountUser.isLoading);
//   // const isLoadingResume = useSelector(s => s.resume.isLoading);
//   // const openPublish = useSelector(s => s.form.openPublish);
//   // const isLoading = useSelector((state) => state.resume.isLoading);
//   // // formVersion нужен, если ты хочешь хард-remount формы
//   // const [formVersion, setFormVersion] = useState(0);

//   // // 1) Сначала грузим профиль
//   // useEffect(() => {
//   //   dispatch(getApplicantData(useUserId('access_token')));
//   // }, [dispatch]);

//   // // 2) Как только пришёл applicant и есть resume_ids — сбрасываем старый резюме и тащим новые
//   // useEffect(() => {
//   //   if (!isLoadingApplicant && applicant?.resume_ids?.length > 0) {
//   //     // **один раз** сбрасываем предыдущее резюме
//   //     dispatch(resetResume());
//   //     // если нужен remount:
//   //     setFormVersion(v => v + 1);

//   //     // и сразу же запрашиваем детали
//   //     applicant.resume_ids.forEach(id => {
//   //       dispatch(getResumeDetailById(id));
//   //     });
//   //   }
//   // }, [dispatch, isLoadingApplicant, applicant]);

//   // const loading = isLoadingApplicant || isLoadingResume;

// export default function CreateResume() {
//   const dispatch = useDispatch();
//   const applicant = useSelector(s => s.accountUser.applicant);
//   const isLoadingApplicant = useSelector(s => s.accountUser.isLoading);
//   const isLoadingResume   = useSelector(s => s.resume.isLoading);
//   const openPublish       = useSelector(s => s.form.openPublish);
//   const isLoading = useSelector((state) => state.resume.isLoading);
//   const [formVersion, setFormVersion] = useState(0);
//   const [initialized, setInitialized] = useState(false);

//   const userData = useSelector((state) => {
//     return state.accountUser.applicant;
//   });


//   // // При монтировании — всегда сбрасываем всё, что было в resume
//   // useEffect(() => {
//   //   dispatch(resetResume());
//   //   setFormVersion(v => v + 1);  // если нужен принудительный remount
//   // }, [dispatch]);

//   // // Когда профиль загрузился — подгружаем детали по своим resume_ids
//   // useEffect(() => {
//   //   if (!isLoadingApplicant) {
//   //     // сбросим то, что было
//   //     dispatch(resetResume());

//   //     if (applicant?.resume_ids?.length > 0) {
//   //       applicant.resume_ids.forEach(id => {
//   //         dispatch(getResumeDetailById(id));
//   //       });
//   //     }


//   //     // пометим, что инициализация завершена — можно рендерить форму
//   //     setInitialized(true);
//   //   }
//   // }, [dispatch, isLoadingApplicant, applicant]);

//   useEffect(() => {
//     if (!isLoadingApplicant && !initialized) {
//       // Если резюме ещё не создано — сбрасываем
//       if (!applicant?.resume_ids?.length) {
//         dispatch(resetResume());
//       } else {
//         // Загружаем только своё резюме
//         applicant.resume_ids.forEach(id => {
//           dispatch(getResumeDetailById(id));
//         });
//       }

//       // Помечаем, что всё инициализировано
//       setInitialized(true);
//     }
//   }, [dispatch, isLoadingApplicant, applicant, initialized]);

//   const loading = isLoadingApplicant || isLoadingResume;


//   return (
//     <main className={styles.main}>
//         <nav className={styles.nav}>
//           <Nav page="Создание резюме" />
//         {/* <button className={styles.btn__download}>Загрузить с hh</button> */}
//         </nav>
//       {!openPublish && (
//         <div className={styles.back}>
//           <BackButton
//             nameLink={'Создание резюме'}
//             linkToBack={linkHrefVacancies}
//             isMobile={true}
//           />
//         </div>
//       )}
//       <div className={styles.container}>
//         <aside>
//           <div className={styles.sidebarContainer}>
//             {!openPublish && <ProgressBar />}
//           </div>
//         </aside>
//         {isLoading || !initialized  ? <LoadingSpinner /> : <ResumeForm />}
//       </div>
//     </main>
//   );
// }


// рабочий, старый код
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
  useEffect(() => {
    if (userData.resume_ids) {
      userData.resume_ids.forEach((id_resume, index) => {
        dispatch(getResumeDetailById(id_resume));
      });
    }
    dispatch(getApplicantData(useUserId('access_token')));
  }, [userData.user.email]);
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
        {isLoading ? <LoadingSpinner /> : <ResumeForm />}
      </div>
    </main>
  );
}
