'use client';
import React from 'react';
import { useSelector } from 'react-redux';
import Additional from './Additional/Additional';
import GeneralInfo from './GeneralInfo/GeneralInfo';
import Vacancy from './Vacancy/Vacancy';
import styles from './VacancyForm.module.scss';

const VacancyForm = () => {
  const page = useSelector(({ page }) => page);

  return (
  //   <form className={styles.form}>
  //     {page === 0 ? <GeneralInfo /> : null}
  //     {page === 1 ? <Vacancy /> : null}
  //     {page === 2 ? <Additional /> : null}
  //   </form>
  <Additional />
  );
};

export default VacancyForm;
