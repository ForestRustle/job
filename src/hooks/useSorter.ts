import { useState, useEffect, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { usePathname } from 'next/navigation';
import { commitSorter } from '@/store/filterSlice';
import { clearFilterData } from '@/store/filterSlice';
import { updateSortCriteria, setSortedVacancies, setSortedResumes } from '@/store/sortSlice';
import { sortData } from '@/utils/sorterUtils';
import { applyFiltersAndSearch } from '@/store/filterSlice';
import { useRouter } from 'next/navigation';
import { linkHrefVacanciesFilter, linkHrefResumesFilter } from '@/Links';
import { scheduleOptions, formatOptions, educationOptions } from '@/constants/sorterConstants';

export const useSorter = () => {
    const pathname = usePathname();
    const dispatch = useDispatch();

    // Определение типа страницы
    const [forVacancy, setForVacancy] = useState(false);
    const [forResume, setForResume] = useState(false);
    const router = useRouter();

    // Redux selectors
    const filterData = useSelector((state) => state.filter.filterParams);
    const vacancies = useSelector((state) => state.vacancies.vacanciesList);
    const resumes = useSelector((state) => state.resume.resumeList.results);
    const sortOption = useSelector((state) => state.sort.sortCriteria);

    // Состояние фильтров
    const [selectedFilters, setSelectedFilters] = useState({
        profession: filterData.profession || '',
        salary_from: filterData.salary_from || '',
        experienceFrom: filterData.experience?.experience_from || '',
        experienceTo: filterData.experience?.experience_to || '',
        noExperience: filterData.experience?.no_experience ?? false,
        format: filterData.work_format
            ? filterData.work_format.map((id) => formatOptions[parseInt(id) - 1]).filter(Boolean)
            : [],
        schedule: filterData.schedule
            ? filterData.schedule.map((id) => scheduleOptions[parseInt(id) - 1]).filter(Boolean)
            : [],
        education: filterData.education
            ? Array.isArray(filterData.education)
                ? filterData.education
                      .map((id) => educationOptions[parseInt(id) - 1])
                      .filter(Boolean)
                : [educationOptions[parseInt(filterData.education) - 1]].filter(Boolean)
            : [],
    });

    // Состояние UI
    const [showFilter, setShowFilter] = useState(null);
    const [showSortMenu, setShowSortMenu] = useState(false);
    const lastRequestKeyRef = useRef('');

    // Применение фильтра
    const applyFilter = useCallback(
        (filter, value) => {
            setSelectedFilters((prev) => {
                const newState = { ...prev, [filter]: value };
                return newState;
            });
            setShowFilter(null);
        },
        [setSelectedFilters, setShowFilter]
    );

    // Определение типа страницы (вакансии или резюме)
    useEffect(() => {
        pathname.includes('vacancies') ? setForVacancy(true) : setForVacancy(false);
        pathname.includes('resumes') ? setForResume(true) : setForResume(false);
    }, [pathname]);

    // Применение сортировки при изменении критерия
    useEffect(() => {
        const sortedResumes = sortData(resumes, sortOption);
        if (Array.isArray(sortedResumes)) dispatch(setSortedResumes(sortedResumes));

        const sortedVacancies = sortData(vacancies, sortOption);
        if (Array.isArray(sortedVacancies)) dispatch(setSortedVacancies(sortedVacancies));
    }, [sortOption, resumes, vacancies, dispatch]);

    // Диспатч данных в стор после обновления selectedFilters
    useEffect(() => {
        // Пропускаем первый рендер, когда тип страницы еще не определен
        if (forVacancy === false && forResume === false) {
            return;
        }

        dispatch(commitSorter({ formData: selectedFilters, forVacancy }));

        dispatch(
            applyFiltersAndSearch({
                forVacancy,
                router,
                linkHrefVacanciesFilter,
                linkHrefResumesFilter,
            })
        );
    }, [selectedFilters, forVacancy, forResume, dispatch]);

    // Обработчики
    const handleSort = (value) => {
        dispatch(updateSortCriteria(value));
    };

    const toggleFilter = (filter) => {
        setShowFilter(showFilter === filter ? null : filter);
    };

    const toggleSortMenu = () => {
        setShowSortMenu(!showSortMenu);
    };

    const clearFilters = () => {
        setSelectedFilters({
            profession: '',
            city: '',
            salary_from: '',
            experienceFrom: '',
            experienceTo: '',
            format: [],
            schedule: [],
            education: [],
        });
        dispatch(updateSortCriteria('date'));
        dispatch(clearFilterData());
    };

    return {
        // Состояние
        forVacancy,
        forResume,
        filterData,
        vacancies,
        resumes,
        sortOption,
        selectedFilters,
        setSelectedFilters,
        showFilter,
        setShowFilter,
        showSortMenu,
        setShowSortMenu,

        // Обработчики
        handleSort,
        toggleFilter,
        toggleSortMenu,
        applyFilter,
        clearFilters,
    };
};
