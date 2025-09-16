'use client';
import { useEffect } from 'react';
import Nav from '@/components/Nav/Nav';
import ProgressBarV from '@/components/VacancyForm/ProgressBar/ProgressBarV';
import { linkHrefAccountVacancy, linkHrefEmployerAccount } from '@/Links';
import VacancyForm from '@/components/VacancyForm/VacancyForm';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { getFormState } from "@/utils/formStateStorage";
import { setPage } from '@/store/pageSlice';
import { setStep } from '@/store/progressSlice';
import { getVacancyForEmployer } from '@/store/API/vacanciesSlice';
import ModalModerationWarning from '@/components/modals/ModalModerationWarning/ModalModerationWarning';
import ModalPublishVacancy from '@/components/modals/ModalPublish/ModalPublishVacancy';
import { useEditVacancy } from '@/contexts/EditVacancyContext';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';


import styles from '@/app/employer/account/vacancy/edit/page.module.scss';
import BackButton from '@/components/UI/BackButton/BackButton';
import LoadingSpinner from '@/components/UI/LoadingSpinner/LoadingSpinner';

const EditVacancyContent = () => {
  const dispatch = useDispatch();
  const openPublish = useSelector((state) => state.form.openPublish);
  const isLoading = useSelector((state) => state.vacancies.isLoading);
  const vacancyData = useSelector((state) => state.vacancies.vacancy);
  const { 
    openWarningModal, 
    setOpenWarningModal, 
    openPublishSuccessModal, 
    setOpenPublishSuccessModal, 
    additionalInfo,
  } = useEditVacancy();
  const { publishVacancy } = additionalInfo;
  
  // Получаем информацию о мобильной версии
  const { isMobile } = useResponsiveLayout();
  
  // Проверяем, открыто ли любое из модальных окон
  const isAnyModalOpen = openWarningModal || openPublishSuccessModal;
  
  	// Восстановление данных вакансии после перезагрузки страницы

	useEffect(() => {
		const vacancyId = localStorage.getItem('selectedVacancyId');
		const { page, step } = getFormState();

		if (page !== null && step !== null) {
			dispatch(setPage(page));
			dispatch(setStep(step));
		}

		// Если есть ID в localStorage и вакансия не загружена (или ID не совпадает)
		if (vacancyId && (vacancyData.id === null || vacancyData.id?.toString() !== vacancyId)) {
			dispatch(getVacancyForEmployer(vacancyId));
		}
		// Состояние isLoading управляется в отдельном useEffect
	}, [dispatch, vacancyData.id]);

  return (
    <main className={`${styles.main}`}>
      {/* Показываем контент только если НЕ открыто модальное окно ИЛИ это НЕ мобильная версия */}
      {(!isAnyModalOpen || !isMobile) && (
        <>
          <nav className={styles.nav}>
            <Nav page="Редактирование вакансии" isEditVacancy={true} />
            <Link className={styles.nav__btn} href={linkHrefAccountVacancy}>
              Отменить редактирование
            </Link>
          </nav>
          <div className={styles.container}>
            <div className={styles.back}>
              {!openPublish && !isAnyModalOpen && (
                <BackButton
                  nameLink={'Редактирование вакансии'}
                  linkToBack={linkHrefEmployerAccount}
                  isMobile={true}
                />
              )}
            </div>
            <aside>
              <div className={styles.sidebarContainer}>
                {!openPublish && !isAnyModalOpen && <ProgressBarV />}
              </div>
            </aside>
            {isLoading ? <LoadingSpinner /> : <VacancyForm />}
          </div>
        </>
      )}
     
       {/* Модальное окно предупреждения о модерации */}
       <ModalModerationWarning
        open={openWarningModal}
        handleClose={() => setOpenWarningModal(false)}
        handleConfirm={() => {
          setOpenWarningModal(false);
          publishVacancy(); // Вызываем функцию публикации вакансии
          setOpenPublishSuccessModal(true); // Открываем модальное окно успешной публикации
        }}
      />
      
      {/* Модальное окно успешной публикации вакансии */}
      <ModalPublishVacancy
        open={openPublishSuccessModal}
        handleClose={() => setOpenPublishSuccessModal(false)}
      />
    </main>
  );
};

export default EditVacancyContent;
