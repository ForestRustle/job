'use client';
import React, { useState, useEffect, useRef } from 'react';
import styles from './Sorter.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateFilterState,
  updateFilterExperienceState,
} from '@/store/filterSlice';
import { getVacanciesListForApplicant } from '@/store/API/vacanciesSlice';
import { getResumeList } from '@/store/API/resumeSlice';
import { usePathname } from 'next/navigation';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import SorterForMobile from '@/components/UI/Filter/SorterForMobile/SorterForMobile';
import {
  updateSortCriteria,
  setSortedVacancies,
  setSortedResumes,
} from '@/store/sortSlice';



// Функция для склонения слова "вакансия" по числам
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

// Форматирование отображения опыта работы
const showExperience = (from, to, no_experience = false) => {
  no_experience ? 'Без опыта' : '';
  if (!from && !to && !no_experience) {
    return '';
  }
  // до ...
  if (to && !from && Number(to) === 1) {
    return `До ${to} года`;
  }
  if (to && !from && Number(to) > 1) {
    return `До ${to} лет`;
  }
  // от ....
  if (!to && from && Number(from) === 1) {
    return `От ${from} года`;
  }
  if (!to && from && Number(from) > 1) {
    return `От ${from} лет`;
  }
  // от ... до ...
  if (to && from) {
    return `От ${from} до ${to} лет`;
  }
  if (no_experience) {
    return 'Без опыта';
  }
  return '';
};

// Преобразование выбранных опций в массив ID
const selectedOptions = (array, formSelected) => {
  return array
    .map((option, index) => {
      return formSelected.includes(option) ? String(index + 1) : null;
    })
    .filter(Boolean);
};

const Sorter = (props) => {
  const pathname = usePathname();
  const [forVacancy, setForVacancy] = useState(false);
  const [forResume, setForResume] = useState(false);

  // Определение типа страницы (вакансии или резюме)
  useEffect(() => {
    pathname.includes('vacancies') ? setForVacancy(true) : setForVacancy(false);
    pathname.includes('resumes') ? setForResume(true) : setForResume(false);
  }, [pathname]);

  const filterData = useSelector((state) => state.filter.filterParams);
  const vacancies = useSelector((state) => state.vacancies.vacanciesList);
  const resumes = useSelector((state) => state.resume.resumeList.results);
  const sortOption = useSelector((state) => state.sort.sortCriteria);

  const dispatch = useDispatch();
  const [count, setCount] = useState(
    forVacancy ? vacancies.length : resumes.length
  );

  // Обновление счетчика при изменении данных
  useEffect(() => {
    if (forVacancy) {
      setCount(vacancies.length);
    }
    if (forResume) {
      setCount(resumes.length);
    }
  }, [vacancies, resumes, forVacancy, forResume]); // [vacancies, resumes, dispatch])

  // Настройки фильтров в зависимости от типа страницы
  const filters = forResume
    ? ['Зарплата', 'График', 'Формат', 'Образование']
    : ['Зарплата', 'Опыт', 'Формат'];

  // Варианты сортировки для разных страниц
  const sortingOptions = forResume
    ? [
        { label: 'По дате', value: 'date' },
        { label: 'По убыванию зарплаты', value: 'salaryDesc' },
        { label: 'По возрастанию зарплаты', value: 'salaryAsc' },
        { label: 'По убыванию опыта', value: 'experienceDesc' },
        { label: 'По возрастанию опыта', value: 'experienceAsc' },
      ]
    : [
        { label: 'По дате', value: 'date' },
        { label: 'По убыванию зарплаты', value: 'salaryDesc' },
        { label: 'По возрастанию зарплаты', value: 'salaryAsc' },
      ];

  // Опции для фильтров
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

  // Состояние компонента
  const [selectedFilters, setSelectedFilters] = useState({
    salaryFrom: filterData.salary_from || '',
    experienceFrom: filterData.experience?.experience_from || '',
    experienceTo: filterData.experience?.experience_to || '',
    format: filterData.work_format
      ? filterData.work_format
          .map((id) => formatOptions[parseInt(id) - 1])
          .filter(Boolean)
      : [],
    schedule: filterData.schedule
      ? filterData.schedule
          .map((id) => scheduleOptions[parseInt(id) - 1])
          .filter(Boolean)
      : [],
    education: filterData.education ? [filterData.education] : [],
  });





  const [showFilter, setShowFilter] = useState(null);
  const [showSortMenu, setShowSortMenu] = useState(false);

  const filterRefs = useRef(filters.map(() => React.createRef()));
  const sortMenuRef = useRef(null);

  // Получение подписи для фильтра
  
  const getFilterLabel = (filter) => {
    switch (filter) {
      case 'Зарплата':
        return selectedFilters.salaryFrom
          ? `от ${selectedFilters.salaryFrom}`
          : filter;
      case 'Опыт':
        if (selectedFilters.experienceFrom || selectedFilters.experienceTo) {
          return showExperience(
            selectedFilters.experienceFrom,
            selectedFilters.experienceTo,
            false
          );
        }
        return filter;
      case 'Формат':
      case 'График':
      case 'Образование':
        return filter;
      default:
        return filter;
    }
  };

  // Проверка активности фильтра
  const isFilterActive = (filter) => {
    switch (filter) {
      case 'Зарплата':
        return !!selectedFilters.salaryFrom;
      case 'Опыт':
        return (
          !!selectedFilters.experienceFrom || !!selectedFilters.experienceTo
        );
      case 'Формат':
        return (
          Array.isArray(selectedFilters.format) &&
          selectedFilters.format.length > 0
        );
      case 'График':
        return (
          Array.isArray(selectedFilters.schedule) &&
          selectedFilters.schedule.length > 0
        );
      case 'Образование':
        return (
          Array.isArray(selectedFilters.education) &&
          selectedFilters.education.length > 0
        );
      default:
        return false;
    }
  };

  // Форматирование зарплаты
  const formatSalary = (value) => {
    const rawValue = value.replace(/\D/g, '');
    return rawValue.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  // Обработчики изменений
  const handleSalaryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length > 6) {
      value = value.slice(0, 6);
    }

    const formattedValue = formatSalary(value);

    setSelectedFilters((prev) => ({
      ...prev,
      salaryFrom: formattedValue,
    }));
  };

  const toggleFilter = (filter) => {
    setShowFilter(showFilter === filter ? null : filter);
  };

  const toggleSortMenu = () => {
    setShowSortMenu(!showSortMenu);
  };

  // Парсинг опыта работы
  const parseExperience = (experience) => {
    if (
      !experience ||
      experience.toLowerCase() === 'нет опыта' ||
      experience === null
    ) {
      return 0;
    }

    const years = experience.match(/(\d+)\s*(года|лет?)/)?.[1] || 0;
    const months = experience.match(/(\d+)\s*месяц/)?.[1] || 0;

    return Number(years) + Number(months) / 12;
  };

  // Парсинг зарплаты
  const parseSalary = (item) => {
    if ('salary' in item) return item.salary ? Number(item.salary) : 0;
    if ('salary_from' in item && 'salary_to' in item) {
      return (
        (Number(item.salary_from) + Number(item.salary_to)) / 2 ||
        Number(item.salary_from) ||
        Number(item.salary_to) ||
        0
      );
    }
    return 0;
  };

  // Функция сортировки данных
  const sortData = (data, value) => {
    if (!Array.isArray(data)) {
      console.error('Expected data to be an array, but got:', data);
      return [];
    }

    let newData = [...data];
    switch (value) {
      case 'date':
        return newData.sort((a, b) => new Date(b.date) - new Date(a.date));
      case 'salaryDesc':
        return newData.sort((a, b) => parseSalary(b) - parseSalary(a));
      case 'salaryAsc':
        return newData.sort((a, b) => parseSalary(a) - parseSalary(b));
      case 'experienceDesc':
        return newData.sort(
          (a, b) => parseExperience(b.total_exp) - parseExperience(a.total_exp)
        );
      case 'experienceAsc':
        return newData.sort(
          (a, b) => parseExperience(a.total_exp) - parseExperience(b.total_exp)
        );
      default:
        return newData;
    }
  };

  // Применение сортировки при изменении критерия
  useEffect(() => {
    const sortedResumes = sortData(resumes, sortOption);
    if (Array.isArray(sortedResumes)) dispatch(setSortedResumes(sortedResumes));

    const sortedVacancies = sortData(vacancies, sortOption);
    if (Array.isArray(sortedVacancies))
      dispatch(setSortedVacancies(sortedVacancies));
  }, [sortOption, resumes, vacancies, dispatch]);

  // Обработчик изменения сортировки
  const handleSort = (value) => {
    dispatch(updateSortCriteria(value));
  };

  const getSortLabel = () => {
    return 'Сортировка';
  };

  // Применение фильтра
  const applyFilter = (filter, value) => {
    setSelectedFilters((prev) => ({ ...prev, [filter]: value }));
    setShowFilter(null);
  };

  // Сброс фильтров
  const clearFilters = () => {
    setSelectedFilters({
      salaryFrom: '',
      experienceFrom: '',
      experienceTo: '',
      format: [],
      schedule: [],
      education: [],
    });
    dispatch(updateSortCriteria('date'));
    dispatch(
      updateFilterState({
        page: 'filterParams',
        key: 'work_format',
        data: [],
      })
    );
    dispatch(
      updateFilterState({
        page: 'filterParams',
        key: 'salary_from',
        data: '',
      })
    );
    if (forVacancy) {
      dispatch(
        updateFilterExperienceState({
          key: 'experience_to',
          data: '',
        })
      );
      dispatch(
        updateFilterExperienceState({
          key: 'experience_from',
          data: '',
        })
      );
    } else {
      dispatch(
        updateFilterState({
          page: 'filterParams',
          key: 'education',
          data: '',
        })
      );
      dispatch(
        updateFilterState({
          page: 'filterParams',
          key: 'schedule',
          data: [],
        })
      );
    }
  };

  
  
  // const clearFilters = () => {
  //   setSelectedFilters({});
  //   setSortOption('date');
  //   dispatch(
  //     updateFilterState({
  //       page: 'filterParams',
  //       key: 'work_format',
  //       data: [],
  //     })
  //   );
  //   dispatch(
  //     updateFilterState({
  //       page: 'filterParams',
  //       key: 'salary_from',
  //       data: '',
  //     })
  //   );
  //   if (forVacancy) {
  //     dispatch(
  //       updateFilterExperienceState({
  //         key: 'experience_to',
  //         data: '',
  //       })
  //     );
  //     dispatch(
  //       updateFilterExperienceState({
  //         key: 'experience_from',
  //         data: '',
  //       })
  //     );
  //   } else {
  //     dispatch(
  //       updateFilterState({
  //         page: 'filterParams',
  //         key: 'education',
  //         data: '',
  //       })
  //     );
  //     dispatch(
  //       updateFilterState({
  //         page: 'filterParams',
  //         key: 'schedule',
  //         data: [],
  //       })
  //     );
  //   }
  // };

  


  // Закрытие фильтров при клике вне
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        event.target.closest('input[type="checkbox"]') ||
        event.target.closest('label')
      ) {
        return;
      }

      if (
        !sortMenuRef.current?.contains(event.target) &&
        !filterRefs.current.some((ref) => ref.current?.contains(event.target))
      ) {
        setShowFilter(null);
        setShowSortMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Обновление фильтров в Redux
  // useEffect(() => {
  //   if (selectedFilters.format) {
  //     const selected = selectedOptions(formatOptions, selectedFilters.format);
  //     selected.length > 0
  //       ? dispatch(
  //           updateFilterState({
  //             page: 'filterParams',
  //             key: 'work_format',
  //             data: selected,
  //           })
  //         )
  //       : dispatch(
  //           updateFilterState({
  //             page: 'filterParams',
  //             key: 'work_format',
  //             data: [],
  //           })
  //         );
  //   }
  //   if (selectedFilters.schedule) {
  //     const selected = selectedOptions(
  //       scheduleOptions,
  //       selectedFilters.schedule
  //     );
  //     selected.length > 0
  //       ? dispatch(
  //           updateFilterState({
  //             page: 'filterParams',
  //             key: 'schedule',
  //             data: selected,
  //           })
  //         )
  //       : dispatch(
  //           updateFilterState({
  //             page: 'filterParams',
  //             key: 'schedule',
  //             data: [], // ''
  //           })
  //         );
  //   }
  //   if (selectedFilters.salaryFrom) {
  //     dispatch(
  //       updateFilterState({
  //         page: 'filterParams',
  //         key: 'salary_from',
  //         data: selectedFilters.salaryFrom.replace(/\s/g, ''),
  //       })
  //     );
  //   }
  //   if (selectedFilters.experienceFrom || selectedFilters.experienceTo) {
  //     dispatch(
  //       updateFilterExperienceState({
  //         key: 'experience_from',
  //         data: selectedFilters.experienceFrom,
  //       })
  //     );
  //     dispatch(
  //       updateFilterExperienceState({
  //         key: 'experience_to',
  //         data: selectedFilters.experienceTo,
  //       })
  //     );
  //   }
  //   if (selectedFilters.education && selectedFilters.education.length > 0) {
  //     dispatch(
  //       updateFilterState({
  //         page: 'filterParams',
  //         key: 'education',
  //         data: selectedFilters.education[0],
  //       })
  //     );
  //   }
  // }, [selectedFilters]);



  useEffect(() => {
        if (selectedFilters.format) {
          const selected = selectedOptions(formatOptions, selectedFilters.format);
          selected.length > 0
            ? dispatch(
                updateFilterState({
                  page: 'filterParams',
                  key: 'work_format',
                  data: selected,
                })
              )
            : dispatch(
                updateFilterState({
                  page: 'filterParams',
                  key: 'work_format',
                  data: '',
                })
              );
        }
        if (selectedFilters.schedule) {
          const selected = selectedOptions(
            scheduleOptions,
            selectedFilters.schedule
          );
          selected.length > 0
            ? dispatch(
                updateFilterState({
                  page: 'filterParams',
                  key: 'schedule',
                  data: selected,
                })
              )
            : dispatch(
                updateFilterState({
                  page: 'filterParams',
                  key: 'schedule',
                  data: '',
                })
              );
        }
        if (selectedFilters.education) {
          const selected = selectedOptions(
            educationOptions,
            selectedFilters.education
          );
          selected.length > 0
            ? dispatch(
                updateFilterState({
                  page: 'filterParams',
                  key: 'education',
                  data: selected,
                })
              )
            : dispatch(
                updateFilterState({
                  page: 'filterParams',
                  key: 'education',
                  data: '',
                })
              );
        }
      }, [selectedFilters]);

  // Загрузка данных при изменении фильтров для вакансий
  useEffect(() => {
    let params = {};

    if (filterData.profession) {
      forVacancy
        ? (params.position = filterData.profession)
        : (params.job_title = filterData.profession);
    }
    if (filterData.city && filterData.city !== 'Любой город') {
      params.city = filterData.city;
    }
    if (filterData.schedule && filterData.schedule.length > 0) {
      forVacancy
        ? (params.work_schedule = filterData.schedule)
        : (params.schedule = filterData.schedule);
    }
    if (filterData.experience?.experience_from) {
      params.experience_from = filterData.experience.experience_from;
    }
    if (filterData.experience?.experience_to) {
      params.experience_to = filterData.experience.experience_to;
    }
    if (filterData.experience?.no_experience === true) {
      params.no_experience = filterData.experience.no_experience;
    }
    if (filterData.salary_from) {
      forVacancy
        ? (params.salary_from = filterData.salary_from)
        : (params.salary = filterData.salary_from);
    }
    if (filterData.work_format && filterData.work_format.length > 0) {
      params.work_format = filterData.work_format;
    }
    if (filterData.education) {
      params.education = filterData.education;
    }

    if (forVacancy) {
      dispatch(getVacanciesListForApplicant(params));
    }
  }, [
    filterData.salary_from,
    filterData.experience?.experience_from,
    filterData.experience?.experience_to,
    filterData.work_format,
    forVacancy,
    dispatch,
  ]);

  // Загрузка данных при изменении фильтров для резюме
  useEffect(() => {
    let params = {};

    if (filterData.profession) {
      forVacancy
        ? (params.position = filterData.profession)
        : (params.job_title = filterData.profession);
    }
    if (filterData.city && filterData.city !== 'Любой город') {
      params.city = filterData.city;
    }
    if (filterData.schedule && filterData.schedule.length > 0) {
      forVacancy
        ? (params.work_schedule = filterData.schedule)
        : (params.schedule = filterData.schedule);
    }
    if (filterData.experience?.experience_from) {
      params.experience_from = filterData.experience.experience_from;
    }
    if (filterData.experience?.experience_to) {
      params.experience_to = filterData.experience.experience_to;
    }
    if (filterData.experience?.no_experience === true) {
      params.no_experience = filterData.experience.no_experience;
    }
    if (filterData.salary_from) {
      forVacancy
        ? (params.salary_from = filterData.salary_from)
        : (params.salary = filterData.salary_from);
    }
    if (filterData.work_format && filterData.work_format.length > 0) {
      params.work_format = filterData.work_format;
    }
    if (filterData.education) {
      params.education = filterData.education;
    }

    if (!forVacancy) {
      dispatch(getResumeList(params));
    }
  }, [
    filterData.work_format,
    filterData.schedule,
    filterData.education,
    filterData.salary_from,
    forVacancy,
    dispatch,
  ]);

  const { isMobile } = useResponsiveLayout();

  // Рендер мобильной версии
  if (isMobile) {
    return (
      <SorterForMobile
        {...props}
        count={count}
        sortOption={sortOption}
        handleSort={handleSort}
      />
    );
  }

  // Рендер десктопной версии
  return (
    <div className={styles.sorter}>
      <div className={styles.sorterContent}>
        <div className={styles.leftSection}>
          <div className={styles.count}>
            Найдено {getDeclension(count, forVacancy)}
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.centerSection}>
          <div className={styles.filterOptions}>
            {filters.map((filter, index) => (
              <div
                key={filter}
                className={styles.filterItem}
                ref={filterRefs.current[index]}
              >
                <button
                  onClick={() => toggleFilter(filter)}
                  className={`${styles.filterButton} ${
                    isFilterActive(filter) ? styles.active : ''
                  }`}
                >
                  {getFilterLabel(filter)}
                </button>
                {showFilter === filter && (
                  <>
                    <div
                      className={styles.dropdown}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {filter === 'Зарплата' && (
                        <div className={styles.salaryFilter}>
                          <label className={styles.inputContainer}>
                            {selectedFilters.salaryFrom ? 'от' : 'от, ₽'}
                            <input
                              type="text"
                              value={selectedFilters.salaryFrom || ''}
                              onChange={handleSalaryChange}
                              placeholder=""
                            />
                          </label>
                          <button
                            onClick={() => {
                              applyFilter(
                                'Зарплата',
                                selectedFilters.salaryFrom
                              );
                              const salary = selectedFilters.salaryFrom.replace(
                                /\s/g,
                                ''
                              );
                              dispatch(
                                updateFilterState({
                                  page: 'filterParams',
                                  key: 'salary_from',
                                  data: salary || '',
                                })
                              );
                            }}
                            className={styles.applyButtonSal}
                          >
                            Применить
                          </button>
                        </div>
                      )}
                      {filter === 'Опыт' && (
                        <div className={styles.experienceFilter}>
                          <div className={styles.inputsContainer}>
                            <label className={styles.labelContentExp}>
                              <span className={styles.spanLabelExp}>
                                {selectedFilters.experienceFrom
                                  ? 'от'
                                  : 'от, лет'}
                              </span>
                              <input
                                type="number"
                                placeholder=""
                                value={selectedFilters.experienceFrom || ''}
                                onChange={(e) => {
                                  const value = parseInt(e.target.value, 10);
                                  if (value >= 0 && value <= 99) {
                                    setSelectedFilters((prev) => ({
                                      ...prev,
                                      experienceFrom: value,
                                    }));
                                  }
                                }}
                                min="0"
                                max="99"
                              />
                            </label>
                            <label className={styles.labelContentExp}>
                              <span className={styles.spanLabelExp}>
                                {selectedFilters.experienceTo
                                  ? 'до'
                                  : 'до, лет'}
                              </span>
                              <input
                                type="number"
                                placeholder=""
                                value={selectedFilters.experienceTo || ''}
                                onChange={(e) => {
                                  const value = parseInt(e.target.value, 10);
                                  if (value >= 0 && value <= 99) {
                                    setSelectedFilters((prev) => ({
                                      ...prev,
                                      experienceTo: value,
                                    }));
                                  }
                                }}
                                min="0"
                                max="99"
                              />
                            </label>
                          </div>
                          <button
                            onClick={() => {
                              applyFilter('experience', {
                                from: selectedFilters.experienceFrom,
                                to: selectedFilters.experienceTo,
                              });
                              dispatch(
                                updateFilterExperienceState({
                                  key: 'experience_from',
                                  data: selectedFilters.experienceFrom || '',
                                })
                              );
                              dispatch(
                                updateFilterExperienceState({
                                  key: 'experience_to',
                                  data: selectedFilters.experienceTo || '',
                                })
                              );
                            }}
                            className={styles.applyButtonExp}
                          >
                            Применить
                          </button>
                        </div>
                      )}
                    </div>
                    <div
                      className={styles.dropdown + ' ' + styles.dropdownSelect}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {filter === 'Формат' && (
                        <div className={styles.checkboxFilter}>
                          {formatOptions.map((option) => (
                            <label
                              key={option}
                              className={styles.checkboxLabel}
                            >
                              <input
                                type="checkbox"
                                checked={
                                  selectedFilters.format?.includes(option) ||
                                  false
                                }
                                onChange={() => {
                                  setSelectedFilters((prev) => ({
                                    ...prev,
                                    format: prev.format?.includes(option)
                                      ? prev.format.filter(
                                          (opt) => opt !== option
                                        )
                                      : [...(prev.format || []), option],
                                  }));
                                }}
                              />
                              <span className={styles.checkboxText}>
                                {option}
                              </span>
                            </label>
                          ))}
                        </div>
                      )}
                      {filter === 'График' && (
                        <div className={styles.checkboxFilter}>
                          {scheduleOptions.map((option) => (
                            <label
                              key={option}
                              className={styles.checkboxLabel}
                            >
                              <input
                                type="checkbox"
                                checked={
                                  selectedFilters.schedule?.includes(option) ||
                                  false
                                }
                                onChange={() => {
                                  setSelectedFilters((prev) => ({
                                    ...prev,
                                    schedule: prev.schedule?.includes(option)
                                      ? prev.schedule.filter(
                                          (opt) => opt !== option
                                        )
                                      : [...(prev.schedule || []), option],
                                  }));
                                }}
                              />
                              <span className={styles.checkboxText}>
                                {option}
                              </span>
                            </label>
                          ))}
                        </div>
                      )}
                      {filter === 'Образование' && (
                        <div className={styles.checkboxFilter}>
                          {educationOptions.map((option) => (
                              <label key={option} className={styles.checkboxLabel}>
                                <input
                                    type="checkbox"
                                    checked={
                                        selectedFilters.education?.includes(option) ||
                                        false
                                    }
                                    onChange={() => {
                                      setSelectedFilters((prev) => ({
                                        ...prev,
                                        education: prev.education?.includes(option)
                                            ? prev.education.filter(
                                                (opt) => opt !== option
                                            )
                                            : [...(prev.education || []), option],
                                      }));
                                    }}
                                />
                                <span className={styles.checkboxText}>
                          {option}
                        </span>
                              </label>
                          ))}
                        </div>
                      )}



                    </div>
                  </>
                )}
              </div>
            ))}

            {Object.keys(selectedFilters).some((key) =>
              Array.isArray(selectedFilters[key])
                ? selectedFilters[key].length > 0
                : !!selectedFilters[key]
            ) && (
              <button onClick={clearFilters} className={styles.clearFilters}>
                Сбросить фильтры
              </button>
            )}
          </div>
        </div>

        <div className={styles.rightSection} ref={sortMenuRef}>
          <div className={styles.sortButtonContainer}>
            <button onClick={toggleSortMenu} className={styles.sortButton}>
              {getSortLabel()}
              <img
                src="/images/sorter/swap_vert.png"
                alt="Sort Icon"
                className={styles.sortIcon}
              />
            </button>

            {showSortMenu && (
              <div onCha className={styles.sortMenu}>
                {sortingOptions.map((option) => (
                  <label className={styles.sortOption} key={option.value}>
                    <input
                      type="radio"
                      value={option.value}
                      checked={sortOption === option.value}
                      onChange={() => handleSort(option.value)}
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sorter;
