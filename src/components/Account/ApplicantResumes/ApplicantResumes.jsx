'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './ApplicantResumes.module.scss';
import VacancyCard from '@/components/UI/VacancyCard/VacancyCard';
import { getResumeDetailById } from '@/store/API/resumeSlice';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { adaptResumesToVacancies } from '@/utils/resumeAdapter';

const ApplicantResumes = () => {
  const dispatch = useDispatch();
  const { isMobile } = useResponsiveLayout();
  
  // Получаем список ID резюме из аккаунта соискателя
  const resumeIds = useSelector((state) => state.accountUser.applicant.resume_ids || []);
  
  // Состояние для хранения загруженных резюме
  const [loadedResumes, setLoadedResumes] = useState([]);
  // Локальное состояние для отслеживания загрузки всех резюме
  const [isLoadingResumes, setIsLoadingResumes] = useState(false);
  
  // Загружаем резюме по ID при монтировании компонента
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
          <VacancyCard
            key={adaptedResume.id}
            item={adaptedResume}
            isMobile={isMobile}
          />
        ))}
      </div>
    </div>
  );
};

export default ApplicantResumes;

