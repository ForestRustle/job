import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPage } from '@/store/pageSliceAccount';
import { toggleAuthorization, disableAutorization } from '@/store/authorizationSlice';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import styles from './AsideSteps.module.scss';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import SingleModal from '@/components/modals/ModalDeleteAccount/SingleModal'; 

import ModalDeleteAccount from '@/components/modals/ModalDeleteAccount/ModalDeleteAccount';
import ModalDeleteComplete from '@/components/modals/ModalDeleteAccount/ModalDeleteComplete';
import ModalGoodbye from '@/components/modals/ModalDeleteAccount/ModalGoodbye';

import { linkHrefApplicantAccount, linkHrefEmployerAccount } from '@/Links';
import { updateNavToBackPage } from '@/store/navigationSlice';

const AsideSteps = ({ onOptionClick, setCurrentStepTitle }) => {
  const dispatch = useDispatch();
  const { isMobile } = useResponsiveLayout();
  const currentPage = useSelector((state) => state.pageSave);
  const mode = useSelector((state) => state.mode);
  const isAuthorized = useSelector((state) => state.authorization);
  const router = useRouter();

  console.log('Authorization status:', isAuthorized);

  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isCompleteModalOpen, setCompleteModalOpen] = useState(false);
  const [isGoodbyeModalOpen, setGoodbyeModalOpen] = useState(false);
  const [singleModalState, setSingleModalState] = useState(null); 

  const steps = mode
    ? [
        { title: 'О себе', subtitle: 'Личная информация, контакты', pageIndex: 0 },
        { title: 'Безопасность', subtitle: 'Смена пароля', pageIndex: 2 },
        { title: 'Поддержка', subtitle: 'Вопрос или предложение', pageIndex: 3 },
      ]
    : [
        { title: 'О компании', subtitle: 'Общая информация, логотип', pageIndex: 0 },
        { title: 'Вакансии компании', subtitle: 'Активные, архивные, на модерации', pageIndex: 1 },
        { title: 'Безопасность', subtitle: 'Смена пароля', pageIndex: 3 },
        { title: 'Поддержка', subtitle: 'Вопрос или предложение', pageIndex: 4 },
      ];

  const handleDeleteAccountClick = () => {
    if (isMobile && window.innerWidth < 581) {
      setSingleModalState('delete'); 
    } else {
      setDeleteModalOpen(true);
    }
  };

  const handleDeleteModalSuccess = () => {
    if (isMobile && window.innerWidth < 581) {
      setSingleModalState('complete'); 
    } else {
      setDeleteModalOpen(false);
      setCompleteModalOpen(true);
    }
  };

  const handleCompleteModalClose = () => {
    if (isMobile && window.innerWidth < 581) {
      setSingleModalState('goodbye'); 
    } else {
      setCompleteModalOpen(false);
    }
  };

  const handleFinalStep = () => {
    if (isMobile && window.innerWidth < 581) {
      setSingleModalState('goodbye');
    } else {
      setCompleteModalOpen(false);
      setGoodbyeModalOpen(true);
    }
  };

  const handleSkip = () => {
    if (isMobile && window.innerWidth < 581) {
      setSingleModalState('goodbye');
    } else {
      setGoodbyeModalOpen(true);
    }
  };

  const handleLogout = () => {
    Cookies.remove('access_token');
    Cookies.remove('refresh_token');
    Cookies.remove('user_mode');
    dispatch(disableAutorization());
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
                    link: mode ? linkHrefApplicantAccount : linkHrefEmployerAccount,
                    title: 'Аккаунт',
                    currentPageTitle:
                      step.title === 'Вакансии компании' ? 'Вакансии' : step.title,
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
          <button className={styles.deleteAccount} onClick={handleDeleteAccountClick}>Удалить аккаунт</button>
          </>
      )}

      {/* Рендер старых модальных окон */}
      {!isMobile || window.innerWidth >= 581 ? (
        <>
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
            handleClose={() => setGoodbyeModalOpen(false)} />
        </>
      ) : (
          <SingleModal 
            state={singleModalState} 
            onClose={() => setSingleModalState(null)} />
      )}
    </div>
  );
};

export default AsideSteps;
