'use client';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPage } from '@/store/pageSliceAccount';
import { useRouter } from 'next/navigation';
import { toggleAuthorization } from '@/store/authorizationSlice';
import styles from './AsideSteps.module.scss';
import ModalDeleteAccount from '@/components/modals/ModalDeleteAccount/ModalDeleteAccount';
import ModalDeleteComplete from '@/components/modals/ModalDeleteAccount/ModalDeleteComplete';
import ModalGoodbye from '@/components/modals/ModalDeleteAccount/ModalGoodbye';

const AsideSteps = () => {
  const dispatch = useDispatch();
  const currentPage = useSelector((state) => state.pageSave);
  const mode = useSelector((state) => state.mode);
  const router = useRouter();

  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isCompleteModalOpen, setCompleteModalOpen] = useState(false);
  const [isGoodbyeModalOpen, setGoodbyeModalOpen] = useState(false);

  const applicantSteps = [
    { title: 'О себе', subtitle: 'Личная информация, контакты', pageIndex: 0 },
    { title: 'Уведомления', subtitle: 'Настройки email', pageIndex: 1 },
    { title: 'Безопасность', subtitle: 'Смена пароля', pageIndex: 2 },
    { title: 'Поддержка', subtitle: 'Вопрос или предложение', pageIndex: 3 },
  ];

  const employerSteps = [
    { title: 'О компании', subtitle: 'Информация о компании', pageIndex: 0 },
    { title: 'Вакансии компании', subtitle: 'Активные, архивные, на модерации', pageIndex: 1 },
    { title: 'Уведомления', subtitle: 'Настройки email', pageIndex: 2 },
    { title: 'Безопасность', subtitle: 'Смена пароля', pageIndex: 3 },
    { title: 'Поддержка', subtitle: 'Вопрос или предложение', pageIndex: 4 },
  ];

  const steps = mode ? applicantSteps : employerSteps;

  const handleStepClick = (index) => {
    dispatch(setPage(index));
  };

  const handleDeleteAccountClick = () => {
    setDeleteModalOpen(true);
  };

  const handleDeleteModalSuccess = () => {
    setDeleteModalOpen(false);
    setCompleteModalOpen(true);
  };

  const handleCompleteModalClose = () => {
    setCompleteModalOpen(false);
  };

  const handleFinalStep = () => {
    setCompleteModalOpen(false);
    setGoodbyeModalOpen(true);
  };

  const handleSkip = () => {
    setGoodbyeModalOpen(true);
  };

  const handleLogout = () => {
    // Remove token from localStorage
    localStorage.removeItem('token');
    
    // Dispatch logout action to clear Redux state
    dispatch({ type: 'LOGOUT' });
    
    // Toggle authorization state
    dispatch(toggleAuthorization());
    
    // Redirect to home page
    router.push('/');
  };

  const goToSupport = () => {
    dispatch(setPage(mode ? 3 : 4));
  };

  return (
    <div className={styles.container}>
      <div className={styles.stepsList}>
        {steps.map((step, index) => (
          <div
            key={index}
            className={`${styles.step} ${currentPage === step.pageIndex ? styles.active : ''}`}
            onClick={() => handleStepClick(step.pageIndex)}
          >
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepSubtitle}>{step.subtitle}</p>
          </div>
        ))}
      </div>

      <button className={styles.goOut} onClick={handleLogout}>
        Выйти
      </button>
      <button className={styles.deleteAccount} onClick={handleDeleteAccountClick}>
        Удалить аккаунт
      </button>

      <ModalDeleteAccount
        open={isDeleteModalOpen}
        handleClose={() => setDeleteModalOpen(false)}
        handleNext={handleDeleteModalSuccess}
        mode={mode}
        goToSupport={goToSupport}
      />

      <ModalDeleteComplete
        open={isCompleteModalOpen}
        handleClose={handleCompleteModalClose}
        handleNext={handleFinalStep}
        handleSkip={handleSkip}
      />

      <ModalGoodbye
        open={isGoodbyeModalOpen}
        handleClose={() => setGoodbyeModalOpen(false)}
      />
    </div>
  );
};

export default AsideSteps;


