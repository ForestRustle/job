'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './CompanyVacancies.module.scss';
import { setModeStep } from '@/store/CompanyVacanciesSlice';
import { vacanciesData } from './MockData';

const CompanyVacancies = () => {
  const dispatch = useDispatch();//state.companyVacancies.modeStep
  const modeStep = useSelector(state => state.vacancies.modeStep);
  // console.log(modeStep);
  const buttonsList = [
    "Все вакансии",
    "Активные",
    "Архивные",
    "На модерации"
  ];

  const handleChangeMode = (mode) => {
    dispatch(setModeStep(mode));
  }
  const handleViewVacancy = () => {
    console.log("Click!");
  }

  return <div className={styles.container}>
    <div className={styles.container__buttons}>
      {buttonsList.map((button, index) => {
        return(
          <button key={index} 
            className={styles.container__buttons__button}
            onClick={() => handleChangeMode(button)}>
            {button}
          </button>
        )
      })}
    </div>
    <div className={styles.container__content}>
      <p className={styles.container__content__message}>Нет вакансий</p>
      {vacanciesData.map((item) => {
        return(
          <div key={item.id}
            className={styles.container__content__message}
            onClick={handleViewVacancy}>
            {item.title}
          </div>
        )
      })}
    </div>
  </div>;
};

export default CompanyVacancies;