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

  // Вынесенный разделитель как элемент
  const separatorElement = <span className={`${styles.nav__item} ${styles.graph}`}>&nbsp;/&nbsp;</span>;
  
  // Вынесенный элемент для текущей страницы
  const currentPage = (title) => (
    <div className={`${styles.nav__item} ${styles.page}`}>{title}</div>
  );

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
          {separatorElement}
          {currentPage(page)}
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
          {separatorElement}
          {currentPage(page)}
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
          {separatorElement}
          {currentPage(navigation.currentPageTitle)}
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
          {separatorElement}
          {currentPage(page)}
        </>
      ) : isAboutCompany &&
        isMobile &&
        !navigation.link.includes('chat') ? null : isAboutCompany ? (
        <>
          <button className={`${styles.nav__item}`} onClick={handleBack}>
            Назад
          </button>
          {separatorElement}
          {currentPage(page)}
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
          {separatorElement}
          <Link
            className={`${styles.nav__item} ${styles.noline}`}
            href={linkHrefApplicantAboutEmployer}
          >
            О компании
          </Link>
          {separatorElement}
          {currentPage(page)}
        </>
      ) : isAboutCompanyVacancy &&
        isMobile &&
        !navigation.link.includes('chat') ? null : isAboutCompanyVacancy ? (
        <>
          <button className={`${styles.nav__item}`} onClick={handleBack}>
            Назад
          </button>
          {separatorElement}
          <Link
            className={`${styles.nav__item} ${styles.noline}`}
            href={linkHrefApplicantAboutEmployer}
          >
            О компании
          </Link>
          {separatorElement}
          {currentPage(page)}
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
          {separatorElement}

          {isVacancy && (
            <>
              <Link
                className={`${styles.nav__item} ${styles.noline}`}
                href={linkHrefEmployerAccount}
                onClick={(e) => {
                  dispatch(setPage(0));
                  }}
              >
                Аккаунт
              </Link>
              {separatorElement}
              <Link
                className={`${styles.nav__item} ${styles.noline}`}
                href={linkHrefEmployerAccount}
                onClick={(e) => {
                  dispatch(setPage(1));
                }}
              >
                Вакансии компании
              </Link>
              {separatorElement}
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
              {separatorElement}
            </>
          )}

          {isEditVacancy && (
            <>
              <Link
                className={`${styles.nav__item} ${styles.noline}`}
                href={linkHrefEmployerAccount}
              >
                Аккаунт
              </Link>
              {separatorElement}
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
              {separatorElement}
              <Link
                className={`${styles.nav__item} ${styles.noline}`}
                href={linkHrefAccountVacancy}
              >
                Вакансия
              </Link>
              {separatorElement}
            </>
          )}
          {currentPage(page)}
        </>
      )}
    </nav>
  );
};

export default Nav;
