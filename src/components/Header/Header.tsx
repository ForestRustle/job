'use client';
import {
    linkHrefApplicantChat,
    linkHrefEmployerChat,
    linkHrefResumes,
    linkHrefVacancies,
} from '@/Links';
import HeaderSelectModeButton from './HeaderSelectModeButton/HeaderSelectModeButton';
import { useCookie } from '@/hooks/useCookie';
import { disableAutorization } from '@/store/authorizationSlice';
import { showModalLog, showModalSign } from '@/store/modalSlice';
import { switchToApplicant, switchToEmployer } from '@/store/modeSlice';
import Cookies from 'js-cookie';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Icons from './Icons/Icons';
import Filter from '../UI/Filter/Filter';
import HeaderButton from './HeaderButton/HeaderButton';
import ModalLogIn from '../modals/ModalLogIn/ModalLogIn';
import ModalSignUp from '../modals/ModalSignUp/ModalSignUp';
import styles from './Header.module.scss';
import { setCurrentId } from '@/store/favPageSlice';
import LoginNotification from '../UI/LoginNotification/LoginNotification';
import { cleanAccountUser, getEmployerData, getApplicantData } from '@/store/API/accountUserSlice';
import { useUserId } from '@/hooks/useUserId';
import { useUserRole } from '@/hooks/useUserRole';

const Header = () => {
    const dispatch = useDispatch();
    const { mode } = useUserRole();
    const modal = useSelector(({ modal }) => modal);
    const authorization = useSelector(({ authorization }) => authorization);
    const accountUser = useSelector((state) => state.accountUser);
    const pathname = usePathname();

    const [filter, setFilter] = useState(false);
    const [vacancy, setVacancy] = useState(false);
    const [resume, setResume] = useState(false);
    const [button, setButton] = useState(false);
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [headerClass, setHeaderClass] = useState(`${styles.header}`);
    const [isBurgerOpen, setIsBurgerOpen] = useState(false);
    const [accessToken, setAccessToken] = useState(null);

    // Обновляем токен при изменении authorization
    useEffect(() => {
        const token = useCookie('access_token');
        setAccessToken(token);
    }, [authorization]);

    const ACCESS_TOKEN = accessToken;
    const userId = useUserId('access_token');

    const activeIcon = {
        chat: pathname.includes('chat'),
    };

    useEffect(() => {
        if (ACCESS_TOKEN && userId) {
            const isEmployerPage = pathname.includes('employer');
            const isEmployerDataEmpty = !accountUser.employer.user.email;

            const isApplicantPage = pathname.includes('applicant');
            const isApplicantDataEmpty = !accountUser.applicant.user.email;

            if (isEmployerPage && isEmployerDataEmpty) {
                dispatch(getEmployerData(userId));
            }

            if (isApplicantPage && isApplicantDataEmpty) {
                dispatch(getApplicantData(userId));
            }
        }
    }, [
        ACCESS_TOKEN,
        userId,
        pathname,
        accountUser.employer.user.email,
        accountUser.applicant.user.email,
        dispatch,
    ]);

    useEffect(() => {
        if (pathname.includes('/employer/')) {
            dispatch(switchToEmployer());
        } else if (pathname.includes('/applicant/')) {
            dispatch(switchToApplicant());
        } else if (pathname === '/resumes' || pathname.startsWith('/resumes/')) {
            dispatch(switchToEmployer());
        } else if (pathname === '/vacancies' || pathname.startsWith('/vacancies/')) {
            dispatch(switchToApplicant());
        }

        const newHeaderClass = pathname.includes('employer/chat')
            ? `${styles.header} ${styles.employerChat}`
            : pathname.includes('createVacancy')
              ? `${styles.header} ${styles.createVacancy}`
              : pathname.includes('chat')
                ? `${styles.header} ${styles.chat}`
                : pathname.includes('resumes/filter')
                  ? `${styles.header} ${styles.filter}`
                  : pathname.includes('vacancies/filter')
                    ? `${styles.header} ${styles.filter}`
                    : pathname.includes('applicant/account/resumes')
                      ? `${styles.header}`
                      : pathname.includes('resumes')
                        ? `${styles.header} ${styles.resumes}`
                        : pathname.includes('vacancies')
                          ? `${styles.header} ${styles.vacancies}`
                          : `${styles.header}`;

        setHeaderClass(newHeaderClass);

        pathname.includes('vacancies') ||
        pathname.includes('applicant') ||
        pathname.includes('aboutCompany')
            ? setVacancy(true)
            : setVacancy(false);
        pathname.includes('resumes') || pathname.includes('employer')
            ? setResume(true)
            : setResume(false);

        pathname.includes('createVacancy') ||
        pathname.includes('chat') ||
        pathname.includes('favorites') ||
        pathname.includes('filter')
            ? setFilter(true)
            : setFilter(false);
        pathname.includes('createVacancy') || pathname.includes('createResume')
            ? setButton(false)
            : setButton(true);
    }, [pathname]);

    const hendleFavCleanId = () => {
        dispatch(setCurrentId(null));
    };

    useEffect(() => {
        const hasToken = ACCESS_TOKEN !== null && ACCESS_TOKEN !== undefined;
        setIsAuthorized(hasToken && authorization);
    }, [ACCESS_TOKEN, authorization]);

    const handleBurgerClick = () => {
        setIsBurgerOpen(!isBurgerOpen);
    };
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 580);
        };

        // Первоначальная проверка
        checkMobile();

        window.addEventListener('resize', checkMobile);

        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    useEffect(() => {
        try {
            const savedState = sessionStorage.getItem('modalState');
            if (!savedState) return;
            const { isLogModalOpen, isSignModalOpen } = JSON.parse(savedState);
            if (isLogModalOpen) {
                dispatch(showModalLog());
            }
            if (isSignModalOpen) {
                dispatch(showModalSign());
            }
        } catch (error) {}
    }, [dispatch]);

    useEffect(() => {
        const payload = {
            isLogModalOpen: modal.isLogModalOpen,
            isSignModalOpen: modal.isSignModalOpen,
        };
        try {
            sessionStorage.setItem('modalState', JSON.stringify(payload));
        } catch (error) {}
    }, [modal.isLogModalOpen, modal.isSignModalOpen]);

    return (
        <>
            <header className={`${headerClass} ${isBurgerOpen ? styles.header_menuOpen : ''}`}>
                <div className={styles.header__box}>
                    <Link href={mode ? linkHrefVacancies : linkHrefResumes}>
                        <div
                            className={`${styles.header__logowrap} ${
                                isBurgerOpen ? styles.header__logowrap_hidden : ''
                            }`}
                        >
                            <img
                                className={styles.header__logo}
                                onClick={() => hendleFavCleanId()}
                                src="/images/header/Logo_header.svg"
                                alt="Logo"
                            />
                        </div>
                    </Link>
                    {/* HeaderSelectModeButton перемещен в мобильное меню */}
                    <div className={styles.desktop_mode_switcher}>
                        <HeaderSelectModeButton />
                    </div>
                    {!isBurgerOpen && isAuthorized && (
                        <Link
                            href={mode ? linkHrefApplicantChat : linkHrefEmployerChat}
                            className={
                                activeIcon.chat
                                    ? `${styles.mobile_chat_icon} ${styles.active}`
                                    : `${styles.mobile_chat_icon}`
                            }
                        >
                            <img
                                className={styles.btn__item}
                                src={
                                    activeIcon.chat
                                        ? '/images/header/chat_active.svg'
                                        : '/images/header/chat.svg'
                                }
                                alt="Chat"
                            />
                        </Link>
                    )}

                    <div
                        className={`${styles.burger} ${isBurgerOpen ? styles.burger_active : ''}`}
                        onClick={handleBurgerClick}
                    >
                        <div className={styles.span}>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>

                {!isMobile && filter && <Filter forVacancy={vacancy} forResume={resume} />}

                <div
                    // ref={selectWrapperRef}
                    className={`${styles.header__btns} ${
                        isBurgerOpen ? styles.header__btns_active : ''
                    }`}
                >
                    <div className={styles.mobile_mode_switcher}>
                        <HeaderSelectModeButton isMobile={isMobile} renderAsText={isBurgerOpen} />
                    </div>
                    {(button || isMobile) && (
                        <HeaderButton
                            selectedMode={mode}
                            authorized={authorization}
                            closeMobileMenu={() => setIsBurgerOpen(false)}
                        />
                    )}

                    {isAuthorized ? (
                        <Icons
                            selectedMode={mode}
                            isMobile={isMobile}
                            closeMobileMenu={() => setIsBurgerOpen(false)}
                        />
                    ) : (
                        <button
                            className={styles.header__authorized}
                            onClick={() => dispatch(showModalLog())}
                        >
                            Войти
                        </button>
                    )}

                    {authorization && useCookie('access_token') && (
                        <button
                            className={styles.header__logout}
                            onClick={() => {
                                Cookies.remove('access_token');
                                Cookies.remove('refresh_token');
                                Cookies.remove('user_mode');
                                dispatch(cleanAccountUser());
                                dispatch(disableAutorization());
                            }}
                        >
                            Выйти
                        </button>
                    )}
                </div>

                <ModalLogIn open={modal.isLogModalOpen} />
                <ModalSignUp open={modal.isSignModalOpen} />
            </header>{' '}
            {pathname.includes('resumes') && !useCookie('access_token') && (
                <div
                    className={`${styles.notification} ${
                        !modal.isLogModalOpen && !modal.isSignModalOpen && styles.notification_down
                    }`}
                >
                    <LoginNotification
                        open={true}
                        title="Для просмотра резюме работодателю необходимо авторизоваться"
                    />
                </div>
            )}
        </>
    );
};

export default Header;
