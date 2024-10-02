'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './VacancyCard.module.scss';
import { setModeStep } from '@/store/CompanyVacanciesSlice';

const VacancyCard = (props) => {
  const dispatch = useDispatch();
  const modeStep = useSelector(state => state.vacancies.modeStep);
  // console.log(modeStep);
  const item = props.item;
  const isPublish = item.isPublish;

  return (
    <div 
    className={styles.card}
    // className={`${styles.card} ${isPublish != true? styles.card__archive : ''}`}
    >
      <h2 className={`${styles.card__title} ${isPublish != true? styles.card__archive : ''}`}
      >{item.title}</h2>
      <div className={styles.card__content}>
        <div className={styles.data}>
          <img 
            className={styles.data__img}
            src='/images/card/location.svg'
            alt="location" />
          <p className={styles.data__title}>{item.location}, {item.mode}</p>
        </div>
        <div className={styles.data}>
        <img 
            className={styles.data__img}
            src='/images/card/experience.svg'
            alt="experience" />
          <p className={styles.data__title}>{item.experience}</p>
        </div>
      </div>
      <p className={`${styles.card__salary} ${isPublish != true? styles.card__archive : ''}`}>{item.salary}</p>
      {isPublish ? 
      (<div className={styles.card__options}>
         <p className={styles.card__options__days}>осталось 30 дней</p>
         <div className={styles.card__options__icons}>
            <img src='/images/card/archive.svg' alt='archive' className={styles.card__options__icons__img} />
            <img src='/images/card/redact.svg' alt='redact' className={styles.card__options__icons__img} />
         </div>
        </div>) :
      (<div className={styles.card__options}>
          <p className={`${styles.card__options__days} ${styles.card__options__archive}`}>вакансия в архиве</p>
          <div className={styles.card__options__icons}>
            <img src='/images/card/restore_trash.svg' alt='archive' className={styles.card__options__icons__img} />
            <img src='/images/card/trash.svg' alt='redact' className={styles.card__options__icons__img} />
          </div>
       </div>)}
    </div>
  )
  }

  export default VacancyCard;