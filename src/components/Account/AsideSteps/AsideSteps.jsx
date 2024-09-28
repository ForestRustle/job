'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setPage } from '@/store/pageSliceAccount'; // Проверьте правильность импорта
import styles from './AsideSteps.module.scss';

const AsideSteps = () => {
  const dispatch = useDispatch();
  const currentPage = useSelector((state) => state.pageSave); // Получаем текущую страницу

  const steps = [
    { title: 'О себе', subtitle: 'Личная информация, контакты', pageIndex: 0 },
    { title: 'Уведомления', subtitle: 'Настройки email', pageIndex: 1 },
    { title: 'Безопасность', subtitle: 'Смена пароля', pageIndex: 2 },
    { title: 'Поддержка', subtitle: 'Вопрос или предложение', pageIndex: 3 },
  ];

  const handleStepClick = (index) => {
    dispatch(setPage(index)); // Меняем страницу в Redux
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
      <button className={styles.deleteAccount}>Удалить аккаунт</button>
    </div>
  );
};

export default AsideSteps;



