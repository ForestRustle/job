'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './CompanyVacancies.module.scss';

const CompanyVacancies = () => {
  const dispatch = useDispatch();
  const buttonsList = [
    "Все вакансии",
    "Активные",
    "Архивные",
    "На модерации"
  ];

  return <div className={styles.container}>
    <div className={styles.container__buttons}>
      {buttonsList.map((button, index) => {
        return(
          <button key={index} className={styles.container__buttons__button}>{button}</button>
        )
      })}
    </div>
    <div className={styles.container__content}></div>
  </div>;
};

export default CompanyVacancies;