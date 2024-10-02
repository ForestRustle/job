'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './CompanyVacancies.module.scss';
import { setModeStep } from '@/store/CompanyVacanciesSlice';
import { vacanciesData } from './MockData';
import Link from 'next/link';
import VacancyCard from '@/components/UI/VacancyCard/VacancyCard';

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
      {/* <p className={styles.container__content__message}>Нет вакансий</p> */}
       <div className={styles.container__content__addBlock}>
        <p className={styles.addBlock__title}>Добавить новую вакансию</p>
        <Link className={styles.addBlock__button} href="/employer/createVacancy">
          <img src='/images/card/plus.png' alt='add vacancy' className={styles.addBlock__button}/>
        </Link>
       </div>
       <VacancyCard />
      {/* {vacanciesData.map((item) => {
        return(
          <div key={item.id}
            className={styles.container__content__card}
            onClick={handleViewVacancy}>
            {item.title}
          </div>
        )
      })} */}
    </div>
  </div>;
};

export default CompanyVacancies;