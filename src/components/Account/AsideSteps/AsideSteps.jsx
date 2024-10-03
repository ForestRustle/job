'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPage } from '@/store/pageSliceAccount'; // Проверьте правильность импорта
import styles from './AsideSteps.module.scss';
import ModalDeleteAccount from '@/components/modals/ModalDeleteAccount/ModalDeleteAccount';

const AsideSteps = () => {
  const dispatch = useDispatch();
  const currentPage = useSelector((state) => state.pageSave); // Получаем текущую страницу

  const [isModalOpen, setModalOpen] = useState(false); // State for modal visibility

  const steps = [
    { title: 'О себе', subtitle: 'Личная информация, контакты', pageIndex: 0 },
    { title: 'Уведомления', subtitle: 'Настройки email', pageIndex: 1 },
    { title: 'Безопасность', subtitle: 'Смена пароля', pageIndex: 2 },
    { title: 'Поддержка', subtitle: 'Вопрос или предложение', pageIndex: 3 },
  ];

  const handleStepClick = (index) => {
    dispatch(setPage(index)); // Меняем страницу в Redux
  };

  const handleDeleteAccountClick = () => {
    setModalOpen(true); // Open modal on button click
  };

  const handleCloseModal = () => {
    setModalOpen(false); // Close modal
  };

  const handleNext = () => {
    // Define what happens when "Заполнить" is clicked in the modal
    console.log('Next step after deletion');
    handleCloseModal(); // Close the modal after handling the next step
  };

  return (
    <div className={styles.container}>
      <div className={styles.stepsList}>
        {steps.map((step, index) => (
          <div
            key={index}
            className={`${styles.step} ${currentPage === step.pageIndex ? styles.active : ''}`} // Добавляем класс для активного шага
            onClick={() => handleStepClick(step.pageIndex)}
          >
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepSubtitle}>{step.subtitle}</p>
          </div>
        ))}
      </div>

      <button className={styles.goOut}>Выйти</button>
      <button className={styles.deleteAccount} onClick={handleDeleteAccountClick}>
        Удалить аккаунт
      </button>

      {/* Modal for account deletion */}
      <ModalDeleteAccount
        open={isModalOpen}
        handleClose={handleCloseModal}
        handleNext={handleNext}
      />
    </div>
  );
};

export default AsideSteps;



