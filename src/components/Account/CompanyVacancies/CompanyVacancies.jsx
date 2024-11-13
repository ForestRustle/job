'use client';

import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './CompanyVacancies.module.scss';
// import { vacanciesData } from './MockData';
import Link from 'next/link';
import VacancyCard from '@/components/UI/VacancyCard/VacancyCard';
import {
  setActiveVacancies,
  setAllVacancies,
  setArchivedVacancies,
  setCurrentVacancies,
  setModeratedVacancies,
  setModeStep,
} from '@/store/CompanyVacanciesSlice';
import ModalDelVacancy from '@/components/modals/ModalDelVacancy/ModalDelVacancy';
// import Tooltip from '@/components/UI/Tooltip/Tooltip';
import { linkHrefCreateVacancy } from '@/Links';
import { getVacanciesList, getVacanciesListForEmployer } from '@/store/API/vacanciesSlice';

const CompanyVacancies = () => {
  const dispatch = useDispatch();
  
  const vacanciesList = useSelector(state => state.vacancies.vacanciesList); 

  const [isOpen, setIsOpen] = useState(false);
  // Стэйт для отображения скелетонов(не исп)
  const [isload, setIsLoad] = useState(true);
  // Получаем из store modeStep - название активной вкладки
  const modeStep = useSelector((state) => state.companyVacancies.modeStep);
  // console.log(modeStep);

  useEffect(() => {
    //Получаем массив вакансий из бэка и сохраняем в store
    dispatch(getVacanciesListForEmployer([]));
    dispatch(setAllVacancies(vacanciesList));
    //Фильтруем массив вакансий и сохраняем в store получившиеся массивы
    let activeVacancies = vacanciesList.filter((item) => item.is_active === true);
    dispatch(setActiveVacancies(activeVacancies));
    let archivedVacancies = vacanciesList.filter((item) => item.is_archived === true);
    dispatch(setArchivedVacancies(archivedVacancies));
    let moderatedVacancies = vacanciesList.filter((item) => item.is_moderated === true);
    dispatch(setModeratedVacancies(moderatedVacancies));
  }, []);

  //Получаем массив всех вакансий из моковых данных
  // const data = vacanciesData;
  // useEffect(() => {
  //   //Фильтруем массив вакансий и сохраняем в store получившиеся массивы
  //   dispatch(setAllVacancies(data));
  //   let activeVacancies = data.filter((item) => item.is_active === true);
  //   dispatch(setActiveVacancies(activeVacancies));
  //   let archivedVacancies = data.filter((item) => item.is_archived === true);
  //   dispatch(setArchivedVacancies(archivedVacancies));
  //   let moderatedVacancies = data.filter((item) => item.is_moderated === true);
  //   dispatch(setModeratedVacancies(moderatedVacancies));
  // }, []);
  
  //Получаем из store нужный массив вакансий
  const currentVacancies = useSelector(
    (state) => state.companyVacancies.currentVacancies
  );
  console.log(currentVacancies);

  const buttonsList = ['Все вакансии', 'Активные', 'Архивные', 'На модерации'];
  useEffect(() => {
    dispatch(setCurrentVacancies());
  }, [modeStep, dispatch]);

  const handleChangeMode = (mode) => {
    dispatch(setModeStep(mode));
  };
  const hendelDelete = () => {
    dispatch(setArchivedVacancies([]));
    dispatch(setCurrentVacancies());
    setIsOpen(false);
  };
  const hendleCloseModal = () => {
    setIsOpen(false);
  };

  return (
    <div className={styles.container}>
      {isOpen ? (
        <ModalDelVacancy
          open={isOpen}
          hendelDelete={hendelDelete}
          hendleCloseModal={hendleCloseModal}
        />
      ) : (
        ''
      )}
      <div className={styles.container__buttons}>
        {buttonsList.map((button, index) => {
          return (
            <div
              key={index}
              className={`${styles.container__buttons__button} ${
                modeStep === button ? styles.button__active : ''
              }`}
              onClick={() => handleChangeMode(button)}
            >
              {button}
            </div>
          );
        })}
      </div>
      {modeStep === 'Архивные' ? (
        <p
          className={`${styles.container__delBtn} ${
            currentVacancies.length === 0 ? styles.container__hidden : ''
          }`}
          onClick={() => setIsOpen(true)}
        >
          Удалить все архивные вакансии
        </p>
      ) : (
        ''
      )}
      <div className={styles.container__content}>
        {/* currentVacancies.length === 0 || */}
        { !currentVacancies ? (
          <p className={styles.container__content__message}>Нет вакансий</p>
        ) : (
          <>
            <div
              className={
                modeStep === 'Все вакансии' || modeStep === 'Активные'
                  ? styles.container__content__addBlock
                  : styles.container__hidden
              }
            >
              <p className={styles.addBlock__title}>Добавить новую вакансию</p>
              <Link
                className={styles.addBlock__button}
                href={linkHrefCreateVacancy}
              >
                <img
                  src="/images/card/plus.png"
                  alt="add vacancy"
                  className={styles.addBlock__button}
                />
              </Link>
            </div>
            {currentVacancies.map((item) => {
              return <VacancyCard key={item.id} item={item} />;
            })}
          </>
        )}
      </div>
    </div>
  );
};

export default CompanyVacancies;
