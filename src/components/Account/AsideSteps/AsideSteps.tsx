'use client';

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPage } from '@/store/pageSliceAccount';
import { disableAutorization } from '@/store/authorizationSlice';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import styles from './AsideSteps.module.scss';
import ModalDeleteAccount from '@/components/modals/ModalDeleteAccount/ModalDeleteAccount';
import ModalDeleteComplete from '@/components/modals/ModalDeleteAccount/ModalDeleteComplete';
import ModalGoodbye from '@/components/modals/ModalDeleteAccount/ModalGoodbye';
import { updateNavToBackPage } from '@/store/navigationSlice';
import { linkHrefApplicantAccount, linkHrefEmployerAccount } from '@/Links';
import DeleteAccountFlow from '@/components/modals/ModalDeleteAccount/DeleteAccountFlow';
import { cleanAccountUser } from '@/store/API/accountUserSlice';
import { useRemoveAllCookies } from '@/hooks/useRemoveAllCookie';

const AsideSteps = ({ onOptionClick, setCurrentStepTitle }) => {
    const dispatch = useDispatch();
    const currentPage = useSelector((state) => state.pageSave);
    const mode = useSelector((state) => state.mode);
    const isAuthorized = useSelector((state) => state.authorization);
    const router = useRouter();
    const [isClient, setIsClient] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [isCompleteModalOpen, setCompleteModalOpen] = useState(false);
    const [isGoodbyeModalOpen, setGoodbyeModalOpen] = useState(false);
    const [isSmallScreen, setIsSmallScreen] = useState(false);
    const [showDeleteFlow, setShowDeleteFlow] = useState(false);

    useEffect(() => {
        const checkScreenSize = () => {
            setIsSmallScreen(window.innerWidth <= 580);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    useEffect(() => {
        setIsClient(true);
    });

    const steps = mode
        ? [
              {
                  title: 'О себе',
                  subtitle: 'Личная информация, контакты',
                  pageIndex: 0,
              },
              {
                  title: 'Мои Резюме',
                  subtitle: 'Резюме и редактирование',
                  pageIndex: 1,
              },
              { title: 'Безопасность', subtitle: 'Смена пароля', pageIndex: 2 },
              {
                  title: 'Поддержка',
                  subtitle: 'Вопрос или предложение',
                  pageIndex: 3,
              },
          ]
        : [
              {
                  title: 'О компании',
                  subtitle: 'Общая информация, логотип',
                  pageIndex: 0,
              },
              {
                  title: 'Вакансии компании',
                  subtitle: 'Активные, архивные, на модерации',
                  pageIndex: 1,
              },
              { title: 'Безопасность', subtitle: 'Смена пароля', pageIndex: 3 },
              {
                  title: 'Поддержка',
                  subtitle: 'Вопрос или предложение',
                  pageIndex: 4,
              },
          ];

    const handleLogout = () => {
        Cookies.remove('access_token');
        Cookies.remove('refresh_token');
        Cookies.remove('user_mode');
        dispatch(cleanAccountUser());
        dispatch(disableAutorization());
        useRemoveAllCookies();
        router.push('/');
    };

    const goToSupport = () => {
        const supportStep = steps.find((step) => step.title === 'Поддержка');
        if (supportStep) {
            dispatch(setPage(supportStep.pageIndex));
            router.push(window.location.pathname);
        } else {
            console.error("Не найден шаг 'Поддержка' в массиве steps");
        }
    };

    return (
        <>
            {isClient ? (
                <div className={styles.container}>
                    {isSmallScreen && showDeleteFlow ? (
                        <DeleteAccountFlow
                            goToSupport={goToSupport}
                            onCancel={() => setShowDeleteFlow(false)}
                        />
                    ) : (
                        <>
                            <div className={styles.stepsList}>
                                {steps.map((step, index) => (
                                    <div
                                        key={index}
                                        className={`${styles.step} ${
                                            currentPage === step.pageIndex ? styles.active : ''
                                        }`}
                                        onClick={() => {
                                            step.title === 'Вакансии компании'
                                                ? setCurrentStepTitle('Вакансии')
                                                : setCurrentStepTitle(step.title);
                                            dispatch(setPage(step.pageIndex));
                                            if (onOptionClick) onOptionClick();
                                            dispatch(
                                                updateNavToBackPage({
                                                    key: 'backPage',
                                                    data: {
                                                        link: mode
                                                            ? linkHrefApplicantAccount
                                                            : linkHrefEmployerAccount,
                                                        title: 'Аккаунт',
                                                        currentPageTitle:
                                                            step.title === 'Вакансии компании'
                                                                ? 'Вакансии'
                                                                : step.title,
                                                    },
                                                })
                                            );
                                        }}
                                    >
                                        <h3 className={styles.stepTitle}>{step.title}</h3>
                                        <p className={styles.stepSubtitle}>{step.subtitle}</p>
                                    </div>
                                ))}
                            </div>

                            {isAuthorized && (
                                <>
                                    <button className={styles.goOut} onClick={handleLogout}>
                                        Выйти
                                    </button>
                                    <button
                                        className={styles.deleteAccount}
                                        onClick={() => {
                                            if (isSmallScreen) {
                                                setShowDeleteFlow(true);
                                            } else {
                                                setDeleteModalOpen(true);
                                            }
                                        }}
                                    >
                                        Удалить аккаунт
                                    </button>
                                </>
                            )}
                        </>
                    )}

                    {/* Модальные окна удаления аккаунта (для больших экранов) */}
                    {!isSmallScreen && (
                        <>
                            <ModalDeleteAccount
                                open={isDeleteModalOpen}
                                handleClose={() => setDeleteModalOpen(false)}
                                handleNext={() => {
                                    setDeleteModalOpen(false);
                                    setCompleteModalOpen(true);
                                }}
                                mode={mode}
                                goToSupport={goToSupport}
                            />

                            <ModalDeleteComplete
                                open={isCompleteModalOpen}
                                handleClose={() => setCompleteModalOpen(false)}
                                handleNext={() => {
                                    setCompleteModalOpen(false);
                                    setGoodbyeModalOpen(true);
                                }}
                                handleSkip={() => setGoodbyeModalOpen(true)}
                            />

                            <ModalGoodbye
                                open={isGoodbyeModalOpen}
                                handleClose={() => setGoodbyeModalOpen(false)}
                            />
                        </>
                    )}
                </div>
            ) : null}
        </>
    );
};

export default AsideSteps;
