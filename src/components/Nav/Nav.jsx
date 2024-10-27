'use client';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import styles from './Nav.module.scss';

const Nav = ({ page, isChatAboutCompany, isChatAboutVacancy }) => {
  const mode = useSelector(({ mode }) => mode);
  return (
    <nav className={styles.nav}>
      <Link
        className={`${styles.nav__item} ${styles.main}`}
        href={mode ? '/vacancies' : '/resumes'}
      >
        Главная страница
      </Link>
      <span className={`${styles.nav__item} ${styles.graph}`}>
        &nbsp;/&nbsp;
      </span>
      {isChatAboutCompany && (
        <>
          <Link
            className={`${styles.nav__item} ${styles.main} ${styles.noline}`}
            // нужно вставить ссылку на страницу с выбранной вакансией и нужно придумать как ее передать
            href={'/applicant/1/chat'}
          >
            Чат и отклики
          </Link>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
        </>
      )}

      {isChatAboutVacancy && (
        <>
          <Link
            className={`${styles.nav__item} ${styles.main} ${styles.noline}`}
            // нужно вставить ссылку на страницу с выбранной вакансией и нужно придумать как ее передать
            href={'/applicant/1/chat'}
          >
            Чат и отклики
          </Link>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
          <Link
            className={`${styles.nav__item} ${styles.main} ${styles.noline}`}
            // нужно вставить ссылку на страницу с выбранной вакансией и нужно придумать как ее передать
            href={'/applicant/1/chat/aboutEmployer'}
          >
            О компании
          </Link>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
        </>
      )}
      <div className={`${styles.nav__item} ${styles.page}`}>{page}</div>
    </nav>
  );
};

export default Nav;
