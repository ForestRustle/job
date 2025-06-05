'use client';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { setPage } from '@/store/pageSliceAccount';
import styles from './Nav.module.scss';
import {
  linkHrefEmployerAccount,
  linkHrefAccountVacancy,
  linkHrefApplicantAboutEmployer,
  linkHrefEmployerChat,
  linkHrefVacancies,
  linkHrefApplicantFav,
} from '@/Links';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { useEffect } from 'react';

const Nav = ({
  page,
  isAboutCompany,
  isAboutResume,
  isAboutCompanyVacancy,
  isEditVacancy,
  isVacancy,
  isMobileAccount,
  isFavorite,
  onFavoritesClick,
  goBack
}) => {
  const handleBack = () => {
    window.history.back();
  };
  const { isMobile } = useResponsiveLayout();
  const mode = useSelector(({ mode }) => mode);
  const navigation = useSelector(({ navigation }) => navigation.backPage);
  const dispatch = useDispatch();

  return (
    <nav className={styles.nav}>
      {isFavorite ? (
        <>
          <Link
            className={`${styles.nav__item} ${styles.noline}`}
            href={linkHrefApplicantFav}
            onClick={onFavoritesClick}
          >
            Избранное
          </Link>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
          <div className={`${styles.nav__item} ${styles.page}`}>{page}</div>
        </>
      ) :
      isMobile && isAboutResume ? (
        <>
          <Link
            className={`${styles.nav__item} ${styles.noline}`}
            href={linkHrefEmployerChat}
          >
            {/* {navigation.title} */}
            Чаты
          </Link>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
          <div className={`${styles.nav__item} ${styles.page}`}>{page}</div>
        </>
      ) : isMobileAccount ? (
        <>
          <Link
            className={`${styles.nav__item} ${styles.noline}`}
            href={navigation.link}
            onClick={goBack}
          >
            {navigation.title}
          </Link>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
          <div className={`${styles.nav__item} ${styles.page}`}>
            {navigation.currentPageTitle}
          </div>
        </>
      ) : // ! О компании
      isAboutCompany && isMobile && navigation.link.includes('chat') ? (
        <>
          <Link
            className={`${styles.nav__item} ${styles.noline}`}
            href={navigation.link}
          >
            {/* {navigation.title} */}
            Чаты
          </Link>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
          <div className={`${styles.nav__item} ${styles.page}`}>{page}</div>
        </>
      ) : isAboutCompany &&
        isMobile &&
        !navigation.link.includes('chat') ? null : isAboutCompany ? (
        <>
          {/* <Link className={`${styles.nav__item}`} href={navigation.link}>
            {/* {navigation.title} 
            Назад
                        </Link> */}
          <button className={`${styles.nav__item}`} onClick={handleBack}>
            Назад
          </button>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
          <div className={`${styles.nav__item} ${styles.page}`}>{page}</div>
        </> //! О вакансии из комании
      ) : isAboutCompanyVacancy &&
        isMobile &&
        navigation.link.includes('chat') ? (
        <>
          <Link
            className={`${styles.nav__item} ${styles.noline}`}
            href={navigation.link}
          >
            {/* {navigation.title} */}
            Чаты
          </Link>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
          <Link
            className={`${styles.nav__item} ${styles.noline}`}
            // нужно вставить ссылку на страницу с выбранной вакансией и нужно придумать как ее передать
            href={linkHrefApplicantAboutEmployer}
          >
            О компании
          </Link>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
          <div className={`${styles.nav__item} ${styles.page}`}>{page}</div>
        </>
      ) : isAboutCompanyVacancy &&
        isMobile &&
        !navigation.link.includes('chat') ? null : isAboutCompanyVacancy ? (
        <>
          {/* <Link className={`${styles.nav__item}`} href={navigation.link}>
            {/* {navigation.title} 
            Назад
                        </Link> */}
          <button className={`${styles.nav__item}`} onClick={handleBack}>
            Назад
          </button>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
          <Link
            className={`${styles.nav__item} ${styles.noline}`}
            // нужно вставить ссылку на страницу с выбранной вакансией и нужно придумать как ее передать
            href={linkHrefApplicantAboutEmployer}
          >
            О компании
          </Link>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>
          <div className={`${styles.nav__item} ${styles.page}`}>{page}</div>
        </>
      ) : (
        <>
          <Link
            className={`${styles.nav__item}  ${styles.main}`}
            href={mode ? '/vacancies' : '/resumes'}
          >
            Главная страница
          </Link>
          <Link
            className={`${styles.nav__item} ${styles.main_mobile} ${styles.noline}`}
            href={mode ? '/vacancies' : '/resumes'}
          >
            Главная
          </Link>
          <span className={`${styles.nav__item} ${styles.graph}`}>
            &nbsp;/&nbsp;
          </span>

          {isVacancy && (
            <>
              <Link
                className={`${styles.nav__item} ${styles.noline}`}
                // нужно вставить ссылку на страницу с выбранной вакансией и нужно придумать как ее передать
                href={linkHrefEmployerAccount}
                onClick={(e) => {
                  dispatch(setPage(0));
                  }}
              >
                Аккаунт
              </Link>
              <span className={`${styles.nav__item} ${styles.graph}`}>
                &nbsp;/&nbsp;
              </span>
              <Link
                className={`${styles.nav__item} ${styles.noline}`}
                href={linkHrefEmployerAccount}
                onClick={(e) => {
                  dispatch(setPage(1));
                }}
              >
                Вакансии компании
              </Link>
              <span className={`${styles.nav__item} ${styles.graph}`}>
                &nbsp;/&nbsp;
              </span>
            </>
          )}

          {isAboutResume && (
            <>
              <Link
                className={`${styles.nav__item} `}
                href={linkHrefEmployerChat}
              >
                Чат и отклики
              </Link>
              <span className={`${styles.nav__item} ${styles.graph}`}>
                &nbsp;/&nbsp;
              </span>
            </>
          )}

          {isEditVacancy && (
            <>
              <Link
                className={`${styles.nav__item} ${styles.noline}`}
                // нужно вставить ссылку на страницу с выбранной вакансией и нужно придумать как ее передать
                href={linkHrefEmployerAccount}
              >
                Аккаунт
              </Link>
              <span className={`${styles.nav__item} ${styles.graph}`}>
                &nbsp;/&nbsp;
              </span>
              <Link
                className={`${styles.nav__item} ${styles.noline}`}
                href={linkHrefEmployerAccount}
                onClick={(e) => {
                  e.preventDefault();
                  dispatch(setPage(1));
                  window.location.href = linkHrefEmployerAccount;
                }}
              >
                Вакансии компании
              </Link>
              <span className={`${styles.nav__item} ${styles.graph}`}>
                &nbsp;/&nbsp;
              </span>
              <Link
                className={`${styles.nav__item} ${styles.noline}`}
                // нужно вставить ссылку на страницу с выбранной вакансией и нужно придумать как ее передать
                href={linkHrefAccountVacancy}
              >
                Вакансия
              </Link>
              <span className={`${styles.nav__item} ${styles.graph}`}>
                &nbsp;/&nbsp;
              </span>
            </>
          )}
          <div className={`${styles.nav__item} ${styles.page}`}>{page}</div>
        </>

      )}
      
    </nav>
  );
};

export default Nav;
