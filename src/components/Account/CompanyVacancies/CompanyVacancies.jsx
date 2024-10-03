'use client';

import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './CompanyVacancies.module.scss';
import { vacanciesData } from './MockData';
import Link from 'next/link';
import VacancyCard from '@/components/UI/VacancyCard/VacancyCard';
import { setActiveVacancies, 
  setAllVacancies, 
  setArchivedVacancies, 
  setCurrentVacancies, 
  setModeratedVacancies, 
  setModeStep 
} from '@/store/CompanyVacanciesSlice';

const CompanyVacancies = () => {
  const dispatch = useDispatch();
  // Получаем из store modeStep - название активной вкладки
  const modeStep = useSelector(state => state.vacancies.modeStep);
  //Получаем массив всех вакансий
  const data = vacanciesData;
  useEffect(() => {
    //Фильтруем массив вакансий и сохраняем в store получившиеся массивы
    dispatch(setAllVacancies(data));
    let activeVacancies1 = data.filter((item) => item.isPublish === true);
    dispatch(setActiveVacancies(activeVacancies1));
    // console.log(activeVacancies);
    let archivedVacancies1 = data.filter((item) => item.isPublish === false);
    dispatch(setArchivedVacancies(archivedVacancies1));
    // console.log(archivedVacancies);
    let moderatedVacancies1 = data.filter((item) => item.isPublish === 'moderate');
    dispatch(setModeratedVacancies(moderatedVacancies1))
    // console.log(moderateVacancies);
  }, [])
  //Получаем из store массивы вакансий
  // const activeVacancies = useSelector(state => state.vacancies.activeVacancies);
  // const archiveVacancies = useSelector(state => state.vacancies.archiveVacancies);
  // const moderatedVacancies = useSelector(state => state.vacancies.moderatedVacancies);
  const currentVacancies = useSelector(state => state.vacancies.currentVacancies);
  // console.log(activeVacancies);
  // console.log(archiveVacancies);
  // console.log(moderateVacancies);
  // const currentData = [];
  // function appointCurrentData() {
  //   if(modeStep === "Все вакансии") 
  // }
  const buttonsList = [
    "Все вакансии",
    "Активные",
    "Архивные",
    "На модерации"
  ];
  useEffect(() => {
    dispatch(setCurrentVacancies());
  }, [modeStep])

  // const data = 

  // let formatDate = () => {
  //   let today = new Date();
  //   let y = today.getFullYear();
  //   let m = today.getMonth() + 1;
  //   let d = today.getDate();
  //   let date = d + "/" + m + "/" + y;
  //   console.log(today);
  //   console.log(date);
  //   return date
  // }
  // const date = formatDate();
  // const calculateRemainingDays = (creationDate) => {
  //   let today = new Date();
  //   let y = today.getFullYear();
  //   let m = today.getMonth() + 1;
  //   let d = today.getDate();
  //   // calculating the remaining days
  //   console.log(date);

  // }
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
          <div key={index} 
            className={`${styles.container__buttons__button} ${modeStep === button ? styles.button__active : ''}`}
            onClick={() => handleChangeMode(button)}>
            {button}
          </div>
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
      {currentVacancies.map((item) => {
        return <VacancyCard key={item.id} item={item} />
      })}
    </div>
  </div>;
};

export default CompanyVacancies;