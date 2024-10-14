'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPage } from '@/store/pageSliceAccount';
import { useRouter } from 'next/navigation'; // Импортируем useRouter для навигации
import styles from './AsideSteps.module.scss';
import ModalDeleteAccount from '@/components/modals/ModalDeleteAccount/ModalDeleteAccount';

const AsideSteps = () => {
  const dispatch = useDispatch();
  const currentPage = useSelector((state) => state.pageSave); // Получаем текущую страницу
  const mode = useSelector((state) => state.mode); // Получаем тип пользователя (true для соискателя, false для работодателя)
  const router = useRouter(); // Инициализируем useRouter для навигации

  const [isModalOpen, setModalOpen] = useState(false); // Состояние для модального окна

  // Шаги для соискателя
  const applicantSteps = [
    { title: 'О себе', subtitle: 'Личная информация, контакты', pageIndex: 0 },
    { title: 'Уведомления', subtitle: 'Настройки email', pageIndex: 1 },
    { title: 'Безопасность', subtitle: 'Смена пароля', pageIndex: 2 },
    { title: 'Поддержка', subtitle: 'Вопрос или предложение', pageIndex: 3 },
  ];

  // Шаги для работодателя
  const employerSteps = [
    { title: 'О компании', subtitle: 'Информация о компании', pageIndex: 0 },
    { title: 'Вакансии компании', subtitle: 'Активные, архивные, на модерации', pageIndex: 1 },
    { title: 'Уведомления', subtitle: 'Настройки email', pageIndex: 2 },
    { title: 'Безопасность', subtitle: 'Смена пароля', pageIndex: 3 },
    { title: 'Поддержка', subtitle: 'Вопрос или предложение', pageIndex: 4 },
  ];

  // Выбор шагов на основе типа пользователя (mode === true - соискатель, mode === false - работодатель)
  const steps = mode ? applicantSteps : employerSteps;

  const handleStepClick = (index) => {
    dispatch(setPage(index)); // Меняем страницу в Redux
  };

  const handleDeleteAccountClick = () => {
    setModalOpen(true); // Открыть модальное окно
  };

  const handleCloseModal = () => {
    setModalOpen(false); // Закрыть модальное окно
  };

  const handleNext = () => {
    console.log('Next step after deletion');
    handleCloseModal(); // Закрыть модальное окно после обработки
  };

  const handleLogout = () => {
    // Логика выхода, пока нет бэкенда:
    localStorage.removeItem('token'); // Удаление токена или других данных авторизации
    dispatch({ type: 'LOGOUT' }); // Вызываем action для изменения состояния авторизации, если есть в Redux
    router.push('/'); // Перенаправление на главную страницу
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

      <button className={styles.goOut} onClick={handleLogout}>Выйти</button> {/* Добавляем onClick для выхода */}
      <button className={styles.deleteAccount} onClick={handleDeleteAccountClick}>
        Удалить аккаунт
      </button>

      {/* Модальное окно для удаления аккаунта */}
      <ModalDeleteAccount
        open={isModalOpen}
        handleClose={handleCloseModal}
        handleNext={handleNext}
      />
    </div>
  );
};

export default AsideSteps;
