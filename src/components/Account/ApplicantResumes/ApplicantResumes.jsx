'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './ApplicantResumes.module.scss';
import Card from '@/components/UI/Card/Card';
import AddCardBlock from '@/components/UI/AddCardBlock/AddCardBlock';
import { getResumeDetailById } from '@/store/API/resumeSlice';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { adaptResumesToVacancies } from '@/utils/resumeAdapter';
import { setResumeList } from '@/store/API/resumeSlice';

const ApplicantResumes = () => {
  const dispatch = useDispatch();
  
  // Получаем список ID резюме из аккаунта соискателя
  const resumeIds = useSelector((state) => state.accountUser.applicant.resume_ids || []);
  
  const [loadedResumes, setLoadedResumes] = useState([]);
  // Локальное состояние для отслеживания загрузки всех резюме
  const [isLoadingResumes, setIsLoadingResumes] = useState(false);
  
  // Временно загружаем резюме по ID при монтировании компонента
  //TODO: заменить загрузку всех резюме через другой Эндпоинт
  useEffect(() => {
    if (resumeIds && resumeIds.length > 0) {
      setIsLoadingResumes(true);
      const loadResumes = async () => {
        const resumes = [];
        for (const id of resumeIds) {
          try {
            const result = await dispatch(getResumeDetailById(id)).unwrap();
            if (result) {
              resumes.push(result);
            }
          } catch (error) {
            console.error(`Ошибка загрузки резюме ${id}:`, error);
          }
        }
        setLoadedResumes(resumes);
        // dispatch(setResumeList(resumes));
        setIsLoadingResumes(false);
      };
      loadResumes();
    } else {
      setIsLoadingResumes(false);
    }
  }, [resumeIds, dispatch]);

  // Адаптируем данные резюме к формату VacancyCard
  const adaptedResumes = useMemo(() => {
    return adaptResumesToVacancies(loadedResumes);
  }, [loadedResumes]);

  if (isLoadingResumes && adaptedResumes.length === 0) {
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

        <AddCardBlock />
      </div>
    </div>
  );
};

export default ApplicantResumes;

