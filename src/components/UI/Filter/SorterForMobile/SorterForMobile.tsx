'use client';
import styles from './SorterForMobile.module.scss';
import { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { updateFilterState } from '@/store/filterSlice';
import { usePathname } from 'next/navigation';
import { updateSortCriteria, setSortedVacancies, setSortedResumes } from '@/store/sortSlice';
import { getVacanciesListForApplicant } from '@/store/API/vacanciesSlice';
import { getResumeList } from '@/store/API/resumeSlice';

const SorterForMobile = () => {
    const { isMobile } = useResponsiveLayout();
    const filterData = useSelector((state) => state.filter.filterParams);
    const vacancies = useSelector((state) => state.vacancies.vacanciesList);
    const resumes = useSelector((state) => state.resume.resumeList.results);
    const sortOption = useSelector((state) => state.sort.sortCriteria);
    const pathname = usePathname();
    const dispatch = useDispatch();

    const [forVacancy, setForVacancy] = useState(false);
    const [forResume, setForResume] = useState(false);
    const [count, setCount] = useState(forVacancy ? vacancies.length : resumes.length);
    const [showSortMenu, setShowSortMenu] = useState(false);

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

    const sortMenuRef = useRef(null);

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
            setCount(vacancies.length);
        }
        if (forResume) {
            setCount(resumes.length);
        }
    }, [vacancies, resumes, forVacancy, forResume]);

    // Парсинг опыта работы
    const parseExperience = (experience) => {
        if (!experience || experience.toLowerCase() === 'нет опыта' || experience === null) {
            return 0;
        }

        const years = experience.match(/(\d+)\s*(года|лет?)/)?.[1] || 0;
        const months = experience.match(/(\d+)\s*месяц/)?.[1] || 0;

        return Number(years) + Number(months) / 12;
    };

    // Парсинг зарплаты
    const parseSalary = (item) => {
        // Если есть прямое поле salary
        if (item.salary !== undefined) {
            return Number(item.salary) || 0;
        }

        // Если есть salary_from и/или salary_to
        if (item.salary_from !== undefined || item.salary_to !== undefined) {
            const from = Number(item.salary_from) || 0;
            const to = Number(item.salary_to) || 0;
            return (from + to) / 2 || from || to || 0;
        }

        // Если нет данных о зарплате
        return 0;
    };

    // Функция сортировки данных
    const sortData = (data, value) => {
        if (!Array.isArray(data)) return [];

        return [...data].sort((a, b) => {
            switch (value) {
                case 'date':
                    return new Date(b.date || 0) - new Date(a.date || 0);
                case 'salaryDesc':
                    return parseSalary(b) - parseSalary(a);
                case 'salaryAsc':
                    return parseSalary(a) - parseSalary(b);
                case 'experienceDesc':
                    return parseExperience(b.total_exp || '') - parseExperience(a.total_exp || '');
                case 'experienceAsc':
                    return parseExperience(a.total_exp || '') - parseExperience(b.total_exp || '');
                default:
                    return 0;
            }
        });
    };

    useEffect(() => {
        console.log('Applying sort:', sortOption);
        const sortedResumes = sortData(resumes, sortOption);
        console.log('Sorted resumes:', sortedResumes);
        dispatch(setSortedResumes(sortedResumes));

        const sortedVacancies = sortData(vacancies, sortOption);
        console.log('Sorted vacancies:', sortedVacancies);
        dispatch(setSortedVacancies(sortedVacancies));
    }, [sortOption]);

    // Обработчик изменения сортировки
    const handleSort = (value) => {
        dispatch(updateSortCriteria(value));
        setShowSortMenu(false);
    };

    // const getSortLabel = () => {
    //   const option = sortingOptions.find(opt => opt.value === sortOption);
    //   return option ? option.label : '';
    // };
    const toggleSortMenu = () => {
        setShowSortMenu(!showSortMenu);
    };

    // Функция для удаления фильтра
    const removeFilter = (filterType, value) => {
        switch (filterType) {
            case 'profession':
                dispatch(updateFilterState({ page: 'filterParams', key: 'profession', data: '' }));
                break;
            case 'city':
                dispatch(updateFilterState({ page: 'filterParams', key: 'city', data: '' }));
                break;
            case 'schedule':
                dispatch(
                    updateFilterState({
                        page: 'filterParams',
                        key: 'schedule',
                        data: filterData.schedule.filter((item) => item !== value),
                    })
                );
                break;
            case 'experience':
                dispatch(
                    updateFilterState({
                        page: 'filterParams',
                        key: 'experience.experience_from',
                        data: '',
                    })
                );
                dispatch(
                    updateFilterState({
                        page: 'filterParams',
                        key: 'experience.experience_to',
                        data: '',
                    })
                );
                dispatch(
                    updateFilterState({
                        page: 'filterParams',
                        key: 'experience.no_experience',
                        data: false,
                    })
                );
                break;
            case 'salary':
                dispatch(updateFilterState({ page: 'filterParams', key: 'salary_from', data: '' }));
                break;
            case 'work_format':
                dispatch(
                    updateFilterState({
                        page: 'filterParams',
                        key: 'work_format',
                        data: filterData.work_format.filter((item) => item !== value),
                    })
                );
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

    const formatSalary = (num) => {
        return num ? num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : num;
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

    const educationOptions = ['Среднее', 'Средне специальное', 'Высшее', 'Не требуется'];

    // Формирование списка тегов
    const getFilterTags = () => {
        const tags = [];

        if (filterData.profession) {
            tags.push({
                label: `${filterData.profession}`,
                type: 'profession',
            });
        }

        if (filterData.city && filterData.city !== 'Любой город') {
            tags.push({
                label: `${filterData.city}`,
                type: 'city',
            });
        }

        if (filterData.schedule?.length > 0) {
            filterData.schedule.forEach((index) => {
                const scheduleLabel = scheduleOptions[index - 1];
                if (scheduleLabel) {
                    tags.push({
                        label: `${scheduleLabel}`,
                        type: 'schedule',
                        value: index,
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
                type: 'experience',
            });
        }

        if (filterData.salary_from) {
            tags.push({
                label: `от ${formatSalary(filterData.salary_from)} ₽`,
                type: 'salary',
            });
        }

        if (filterData.work_format?.length > 0) {
            filterData.work_format.forEach((index) => {
                const formatLabel = formatOptions[index - 1];
                if (formatLabel) {
                    tags.push({
                        label: `${formatLabel}`,
                        type: 'work_format',
                        value: index,
                    });
                }
            });
        }

        if (filterData.education) {
            const educationIndex =
                typeof filterData.education === 'string' || typeof filterData.education === 'number'
                    ? parseInt(filterData.education, 10)
                    : filterData.education;

            if (educationIndex >= 1 && educationIndex <= educationOptions.length) {
                const educationLabel = educationOptions[educationIndex - 1];
                if (educationLabel) {
                    tags.push({
                        label: `Образование: ${educationLabel}`,
                        type: 'education',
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

    // // Загрузка данных при изменении фильтров для вакансий
    // useEffect(() => {
    //   if (!forVacancy) return;

    //   let params = {};

    //   if (filterData.profession) params.position = filterData.profession;
    //   if (filterData.city && filterData.city !== 'Любой город') params.city = filterData.city;
    //   if (filterData.schedule?.length > 0) params.work_schedule = filterData.schedule;
    //   if (filterData.experience?.experience_from) params.experience_from = filterData.experience.experience_from;
    //   if (filterData.experience?.experience_to) params.experience_to = filterData.experience.experience_to;
    //   if (filterData.experience?.no_experience) params.no_experience = filterData.experience.no_experience;
    //   if (filterData.salary_from) params.salary_from = filterData.salary_from;
    //   if (filterData.work_format?.length > 0) params.work_format = filterData.work_format;
    //   if (filterData.education) params.education = filterData.education;

    //   dispatch(getVacanciesListForApplicant(params));
    // }, [
    //   filterData.salary_from,
    //   filterData.experience?.experience_from,
    //   filterData.experience?.experience_to,
    //   filterData.work_format,
    //   forVacancy,
    //   dispatch,
    // ]);

    // // Загрузка данных при изменении фильтров для резюме
    // useEffect(() => {
    //   if (forVacancy) return;

    //   let params = {};

    //   if (filterData.profession) params.job_title = filterData.profession;
    //   if (filterData.city && filterData.city !== 'Любой город') params.city = filterData.city;
    //   if (filterData.schedule?.length > 0) params.schedule = filterData.schedule;
    //   if (filterData.experience?.experience_from) params.experience_from = filterData.experience.experience_from;
    //   if (filterData.experience?.experience_to) params.experience_to = filterData.experience.experience_to;
    //   if (filterData.experience?.no_experience) params.no_experience = filterData.experience.no_experience;
    //   if (filterData.salary_from) params.salary = filterData.salary_from;
    //   if (filterData.work_format?.length > 0) params.work_format = filterData.work_format;
    //   if (filterData.education) params.education = filterData.education;

    //   dispatch(getResumeList(params));
    // }, [
    //   filterData.work_format,
    //   filterData.schedule,
    //   filterData.education,
    //   filterData.salary_from,
    //   forVacancy,
    //   dispatch,
    // ]);

    return isMobile ? (
        <div className={styles.sorterForMobile} ref={sortMenuRef}>
            <div className={styles.resultsHeader}>
                <div className={styles.resultsCount}>
                    <span className={styles.count}>Найдено {getDeclension(count, forVacancy)}</span>
                </div>
                <div className={styles.sortControl}>
                    <button onClick={toggleSortMenu} className={styles.sortButton}>
                        <img src="/images/sorter/swap_vert.png" alt="Sort" />
                    </button>
                </div>
            </div>

            {showSortMenu && (
                <div className={styles.sortMenu}>
                    {sortingOptions.map((option) => (
                        <div key={option.value} className={styles.sortOption}>
                            <input
                                type="radio"
                                value={option.value}
                                checked={sortOption === option.value}
                                onChange={() => {}}
                                onClick={() => handleSort(option.value)}
                            />
                            <label onClick={() => handleSort(option.value)}>{option.label}</label>
                        </div>
                    ))}
                </div>
            )}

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
