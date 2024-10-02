'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './CompanyVacancies.module.scss';
import { setModeStep } from '@/store/CompanyVacanciesSlice';

const VacancyCard = (item) => {
  const dispatch = useDispatch();
  const modeStep = useSelector(state => state.vacancies.modeStep);
  // console.log(modeStep);

  return (
    <div className={styles.card}>
      
    </div>
  )
  }