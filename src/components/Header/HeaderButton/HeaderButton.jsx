'use client';
import { showModalLog } from '@/store/modalSlice';
import { useDispatch } from 'react-redux';
import styles from './HeaderButton.module.scss';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { linkHrefCreateResume, linkHrefCreateVacancy } from '@/Links';
import { useRouter } from 'next/navigation';
import { cleanForm } from '@/store/API/vacanciesSlice';

const HeaderButton = ({ selectedMode, authorized, closeMobileMenu }) => {
  const dispatch = useDispatch();
  const router = useRouter();


  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const resumeText = windowWidth <= 580 ? 'Мое Резюме' : 'Резюме';

  const onCreateVacancy = () => {
    console.log('Create Vacancy Clicked');
    localStorage.removeItem('selectedVacancyId');
    closeMobileMenu();
    dispatch(cleanForm());
    router.push(linkHrefCreateVacancy);
  }

  return selectedMode ? (
    <>
      {authorized ? (
        <button className={styles.btn}
          onClick={() => {
            closeMobileMenu();
            router.push(linkHrefCreateResume);
          }}
        >
          <span className={styles.btn_resumeSpan}>{resumeText}</span>
        </button>
      ) : (
        <button
          onClick={() => {
            dispatch(showModalLog());
          }}
          className={styles.btn}
        >
          Создать резюме
        </button>
      )}
    </>
  ) : (
    <>
      {authorized ? (
        <button className={styles.btn} onClick={onCreateVacancy}>
          <span className={styles.btn_span}>Новая вакансия</span>
        </button>
      ) : (
        <button
          onClick={() => {
            dispatch(showModalLog());
          }}
          className={styles.btn}
        >
          Новая вакансия
        </button>
      )}
    </>
  );
};
export default HeaderButton;

// return selectedMode ? (
//     <Link href="/applicant/createResume" className={styles.link}>
//         {authorized ? (
//             <button className={styles.btn}>Резюме</button>
//         ) : (
//             <button className={styles.btn}>Создать резюме</button>
//         )}
//     </Link>
// ) : (
//     <Link href="/employer/createVacancy" className={styles.link}>
//         <button className={styles.btn}>Новая вакансия</button>
//     </Link>
// );
