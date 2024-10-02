'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './VacancyCard.module.scss';
import { setModeStep } from '@/store/CompanyVacanciesSlice';

const VacancyCard = (item) => {
  const dispatch = useDispatch();
  const modeStep = useSelector(state => state.vacancies.modeStep);
  // console.log(modeStep);

  return (
    <div className={styles.card}>
      <p className={styles.card__title}>Мобильный </p>
      <div className={styles.card__content}>
        <div className={styles.data}>
          <img 
            className={styles.data__img}
            src='/images/card/location.svg'
            alt="location" />
          <p className={styles.data__title}>Москва, можно удаленно</p>
        </div>
        <div className={styles.data}>
        <img 
            className={styles.data__img}
            src='/images/card/experience.svg'
            alt="experience" />
          <p className={styles.data__title}>1-3 года</p>
        </div>
      </div>
      <p className={styles.card__salary}>140 000 ₽</p>
      <div className={styles.card__options}>
        <p className={styles.card__options__days}>осталось 30 дней</p>
        <div className={styles.card_options__icons}>
          <img src='/images/card/archive.svg' alt='' className={styles.data__img} />
          <img src='/images/card/redact.svg' alt='' className={styles.data__img} />
        </div>
      </div>
    </div>
  )
  }

  export default VacancyCard;