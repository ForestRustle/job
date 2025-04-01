'use client';
import styles from './SorterForMobile.module.scss';
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { updateFilterState } from '@/store/filterSlice';
import { usePathname } from 'next/navigation';

const SorterForMobile = () => {
  const { isMobile } = useResponsiveLayout();
  const filterData = useSelector((state) => state.filter.filterParams);
  const vacancies = useSelector((state) => state.vacancies.vacanciesList);
  const resumes = useSelector((state) => state.resume.resumeList.results);
  const pathname = usePathname();
  const dispatch = useDispatch();
  
  const [forVacancy, setForVacancy] = useState(false);
  const [forResume, setForResume] = useState(false);
  const [count, setCount] = useState(0);

  // Определение типа страницы (вакансии или резюме)
  useEffect(() => {
    const isVacancyPage = pathname.includes('vacancies');
    const isResumePage = pathname.includes('resumes');
    setForVacancy(isVacancyPage);
    setForResume(isResumePage);
  }, [pathname]);

  // Обновление счетчика при изменении данных
  useEffect(() => {
    if (forVacancy) {
      setCount(vacancies?.length || 0);
    } else if (forResume) {
      setCount(resumes?.length || 0);
    }
  }, [vacancies, resumes, forVacancy, forResume]);

  // Функция для удаления фильтра
  const removeFilter = (filterType, value) => {
    switch(filterType) {
      case 'profession':
        dispatch(updateFilterState({ page: 'filterParams', key: 'profession', data: '' }));
        break;
      case 'city':
        dispatch(updateFilterState({ page: 'filterParams', key: 'city', data: '' }));
        break;
      case 'schedule':
        dispatch(updateFilterState({ 
          page: 'filterParams', 
          key: 'schedule', 
          data: filterData.schedule.filter(item => item !== value) 
        }));
        break;
      case 'experience':
        dispatch(updateFilterState({ 
          page: 'filterParams', 
          key: 'experience.experience_from', 
          data: '' 
        }));
        dispatch(updateFilterState({ 
          page: 'filterParams', 
          key: 'experience.experience_to', 
          data: '' 
        }));
        dispatch(updateFilterState({ 
          page: 'filterParams', 
          key: 'experience.no_experience', 
          data: false 
        }));
        break;
      case 'salary':
        dispatch(updateFilterState({ page: 'filterParams', key: 'salary_from', data: '' }));
        break;
      case 'work_format':
        dispatch(updateFilterState({ 
          page: 'filterParams', 
          key: 'work_format', 
          data: filterData.work_format.filter(item => item !== value) 
        }));
        break;
      case 'education':
        dispatch(updateFilterState({ page: 'filterParams', key: 'education', data: '' }));
        break;
    }
  };

  const getDeclension = (count, isVacancy) => {
    if (isVacancy) {
      if (count % 10 === 1 && count % 100 !== 11) return `${count} вакансия`;
      if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100))
        return `${count} вакансии`;
      return `${count} вакансий`;
    } else {
      return `${count} резюме`;
    }
  };

  const showExperience = (from, to, no_experience = false) => {
    if (no_experience) return 'Без опыта';
    if (!from && !to && !no_experience) return '';
    if (to && !from && Number(to) === 1) return `До ${to} года`;
    if (to && !from && Number(to) > 1) return `До ${to} лет`;
    if (!to && from && Number(from) === 1) return `От ${from} года`;
    if (!to && from && Number(from) > 1) return `От ${from} лет`;
    if (to && from) return `От ${from} до ${to} лет`;
    return '';
  };

  const scheduleOptions = [
    'Полный день',
    'Гибкий график',
    'Удаленная работа',
    'Сменный график',
    'Вахта',
  ];

  const formatOptions = [
    'Полная занятость',
    'Частичная занятость',
    'Стажировка',
    'Проектная работа',
  ];

  const educationOptions = [
    'Среднее', 
    'Средне специальное', 
    'Высшее', 
    'Не требуется',
  ];

  // Формирование списка тегов
  const getFilterTags = () => {
    const tags = [];
    
    if (filterData.profession) {
      tags.push({ 
        label: `${filterData.profession}`,
        type: 'profession'
      });
    }
    
    if (filterData.city && filterData.city !== 'Любой город') {
      tags.push({ 
        label: `${filterData.city}`,
        type: 'city'
      });
    }
    
    if (filterData.schedule?.length > 0) {
      filterData.schedule.forEach((index) => {
        const scheduleLabel = scheduleOptions[index - 1];
        if (scheduleLabel) {
          tags.push({ 
            label: `${scheduleLabel}`,
            type: 'schedule',
            value: index
          });
        }
      });
    }
    
    const experienceLabel = showExperience(
      filterData.experience?.experience_from,
      filterData.experience?.experience_to,
      filterData.experience?.no_experience
    );
    if (experienceLabel) {
      tags.push({
        label: `Опыт: ${experienceLabel}`,
        type: 'experience'
      });
    }
    
    if (filterData.salary_from) {
      tags.push({ 
        label: `от ${filterData.salary_from} ₽`,
        type: 'salary'
      });
    }
    
    if (filterData.work_format?.length > 0) {
      filterData.work_format.forEach((index) => {
        const formatLabel = formatOptions[index - 1];
        if (formatLabel) {
          tags.push({ 
            label: `${formatLabel}`,
            type: 'work_format',
            value: index
          });
        }
      });
    }
    
    if (filterData.education) {
      const educationIndex = typeof filterData.education === 'string' || typeof filterData.education === 'number'
        ? parseInt(filterData.education, 10)
        : filterData.education;
    
      if (educationIndex >= 1 && educationIndex <= educationOptions.length) {
        const educationLabel = educationOptions[educationIndex - 1];
        if (educationLabel) {
          tags.push({ 
            label: `Образование: ${educationLabel}`,
            type: 'education'
          });
        }
      }
    }

    return tags;
  };

  const tags = getFilterTags();

  const handleScroll = (event) => {
    const container = event.target; 
  };

  return isMobile ? (
    <div className={styles.sorterForMobile}>
      <div className={styles.resultsHeader}>
        <div className={styles.resultsCount}>
          <div>
          <span className={styles.count}>{getDeclension(count, forVacancy)}</span>
          </div>
        </div>
        <div className={styles.sortControl}>
            <img src="/images/sorter/swap_vert.png" alt="" />
          </div>
      </div>
      <div className={styles.tagScrollContainer} onScroll={handleScroll}>
        {tags.map((tag, index) => (
          <button
            key={index}
            className={styles.tagButton}
            onClick={(e) => e.stopPropagation()}
          >
            <span>{tag.label}</span>
            <img
              src="/images/sorter/del.png"
              alt="Удалить"
              className={styles.closeIcon}
              onClick={(e) => {
                e.stopPropagation();
                removeFilter(tag.type, tag.value);
              }}
            />
          </button>
        ))}
      </div>
    </div>
  ) : null;
};

export default SorterForMobile;