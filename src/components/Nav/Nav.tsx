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
    linkHrefApplicantFav,
} from '@/Links';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { useUserRole } from '@/hooks/useUserRole';
import { linkHrefApplicantAccount, linkHrefApplicantResumes } from '@/Links';

const Nav = ({
    page,
    isAboutCompany,
    isAboutResume,
    isAboutCompanyVacancy,
    isEditVacancy,
    isVacancy,
    isResume,
    isMobileAccount,
    isFavorite,
    onFavoritesClick,
    onGoBack,
}) => {
    const handleBack = () => {
        window.history.back();
    };
    const { isMobile } = useResponsiveLayout();
    const { isApplicant } = useUserRole();
    const navigation = useSelector(({ navigation }) => navigation.backPage);
    const dispatch = useDispatch();

    const separatorElement = (
        <span className={`${styles.nav__item} ${styles.graph}`}>&nbsp;/&nbsp;</span>
    );

    const currentPage = (title) => (
        <div className={`${styles.nav__item} ${styles.page}`}>{title}</div>
    );

    const isChatLink = navigation?.link && navigation.link.includes('chat');

    let content = null;

    if (isMobile && isAboutResume) {
        content = (
            <>
                <Link
                    className={`${styles.nav__item} ${styles.noline}`}
                    href={linkHrefEmployerChat}
                >
                    Чаты
                </Link>
                {separatorElement}
                {currentPage(page)}
            </>
        );
    } else if (isMobile && isChatLink && isAboutCompany) {
        content = (
            <>
                <Link className={`${styles.nav__item} ${styles.noline}`} href={navigation.link}>
                    Чаты
                </Link>
                {separatorElement}
                {currentPage(page)}
            </>
        );
    } else if (isMobile && !isChatLink && isAboutCompany) {
        content = null;
    } else if (isMobile && isChatLink && isAboutCompanyVacancy) {
        content = (
            <>
                <Link className={`${styles.nav__item} ${styles.noline}`} href={navigation.link}>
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
        );
    } else if (isMobile && !isChatLink && isAboutCompanyVacancy) {
        content = null;
    } else if (isMobileAccount) {
        content = (
            <>
                <Link
                    className={`${styles.nav__item} ${styles.noline}`}
                    href={navigation.link}
                    onClick={onGoBack}
                >
                    {navigation.title}
                </Link>
                {separatorElement}
                {currentPage(navigation.currentPageTitle)}
            </>
        );
    } else if (isFavorite) {
        content = (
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
        );
    } else if (isAboutCompany) {
        content = (
            <>
                <button className={`${styles.nav__item}`} onClick={handleBack}>
                    Назад
                </button>
                {separatorElement}
                {currentPage(page)}
            </>
        );
    } else if (isAboutCompanyVacancy) {
        content = (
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
        );
    } else {
        content = (
            <>
                <Link
                    className={`${styles.nav__item}  ${styles.main}`}
                    href={isApplicant ? '/vacancies' : '/resumes'}
                >
                    Главная страница
                </Link>
                <Link
                    className={`${styles.nav__item} ${styles.main_mobile} ${styles.noline}`}
                    href={isApplicant ? '/vacancies' : '/resumes'}
                >
                    Главная
                </Link>
                {separatorElement}

                {isVacancy && (
                    <>
                        <Link
                            className={`${styles.nav__item} ${styles.noline}`}
                            href={linkHrefEmployerAccount}
                            onClick={() => dispatch(setPage(0))}
                        >
                            Аккаунт
                        </Link>
                        {separatorElement}
                        <Link
                            className={`${styles.nav__item} ${styles.noline}`}
                            href={linkHrefEmployerAccount}
                            onClick={() => dispatch(setPage(1))}
                        >
                            Вакансии компании
                        </Link>
                        {separatorElement}
                    </>
                )}

                {isResume && (
                    <>
                        <Link
                            className={`${styles.nav__item} ${styles.noline}`}
                            href={linkHrefApplicantAccount}
                            onClick={() => dispatch(setPage(0))}
                        >
                            Аккаунт
                        </Link>
                        {separatorElement}
                        <Link
                            className={`${styles.nav__item} ${styles.noline}`}
                            href={linkHrefApplicantAccount}
                            onClick={() => dispatch(setPage(1))}
                        >
                            Мои резюме
                        </Link>
                        {separatorElement}
                    </>
                )}

                {isAboutResume && (
                    <>
                        <Link className={`${styles.nav__item} `} href={linkHrefEmployerChat}>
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
                            onClick={() => dispatch(setPage(0))}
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
        );
    }

    return content ? <nav className={styles.nav}>{content}</nav> : null;
};

export default Nav;
