'use client';

import React, { useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './ApplicantResumes.module.scss';
import Card from '@/components/UI/Card/Card';
import AddCardBlock from '@/components/UI/AddCardBlock/AddCardBlock';
import { adaptResumesToVacancies } from '@/utils/resumeAdapter';
import { getMyResumes } from '@/store/API/resumeSlice';

const ApplicantResumes = () => {
  const dispatch = useDispatch();
  
  // Получаем список ID резюме из аккаунта соискателя
  const myResumes = useSelector((state) => state.resume.myResumes);
  const isLoading = useSelector((state) => state.resume.isLoading);
  
  useEffect(() => {
    dispatch(getMyResumes());
  }, [dispatch]);
  
  // Адаптируем данные резюме к формату VacancyCard
  const adaptedResumes = useMemo(() => {
    const resumesArray = (Array.isArray(myResumes) ? myResumes : []);
    return adaptResumesToVacancies(resumesArray);
  }, [myResumes]);

  if (isLoading && adaptedResumes.length === 0) {
    return (
      <div className={styles.container}>
        <p className={styles.loading}>Загрузка резюме...</p>
      </div>
    );
  }

  if (adaptedResumes.length === 0) {
    return (
      <div className={styles.container}>
        <p className={styles.emptyMessage}>У вас пока нет резюме</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {adaptedResumes.map((adaptedResume) => (
          <Card
            key={adaptedResume.id}
            item={adaptedResume}
          />
        ))}

{/* TODO: Код видимости для соискателяне удалять. Раскомментировать после добавления функционала добавления резюме для соискателя. */}
        {/* <AddCardBlock /> */}
      </div>
    </div>
  );
};

export default ApplicantResumes;

