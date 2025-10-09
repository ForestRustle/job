import { useState, useEffect, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { usePathname } from 'next/navigation';
import {
  updateFilterState,
  updateFilterExperienceState,
} from '@/store/filterSlice';
import { getVacanciesListForApplicant } from '@/store/API/vacanciesSlice';
import { getResumeList } from '@/store/API/resumeSlice';
import {
  updateSortCriteria,
  setSortedVacancies,
  setSortedResumes,
} from '@/store/sortSlice';
import { sortData } from '@/utils/sorterUtils';
import { selectedOptions } from '@/utils/sorterUtils';
import {
  scheduleOptions,
  formatOptions,
  educationOptions,
} from '@/constants/sorterConstants';


export const useSorter = () => {
  const pathname = usePathname();
  const dispatch = useDispatch();
  
  // Определение типа страницы
  const [forVacancy, setForVacancy] = useState(false);
  const [forResume, setForResume] = useState(false);

  // Redux selectors
  const filterData = useSelector((state) => state.filter.filterParams);
  const vacancies = useSelector((state) => state.vacancies.vacanciesList);
  const resumes = useSelector((state) => state.resume.resumeList.results);
  const sortOption = useSelector((state) => state.sort.sortCriteria);

  // Состояние фильтров
  const [selectedFilters, setSelectedFilters] = useState({
    profession: filterData.profession || '',
    salaryFrom: filterData.salary_from || '',
    experienceFrom: filterData.experience?.experience_from || '',
    experienceTo: filterData.experience?.experience_to || '',
    noExperience: filterData.experience?.no_experience || false,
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
  const lastRequestKeyRef = useRef("");
  
    // Применение фильтра
    const applyFilter = useCallback((filter, value) => {
      setSelectedFilters((prev) => {
        const newState = { ...prev, [filter]: value };
        return newState;
      });
      setShowFilter(null);
    }, [setSelectedFilters, setShowFilter]);

  // Определение типа страницы (вакансии или резюме)
  useEffect(() => {
    pathname.includes("vacancies") ? setForVacancy(true) : setForVacancy(false);
    pathname.includes("resumes") ? setForResume(true) : setForResume(false);
  }, [pathname]);

  // Применение сортировки при изменении критерия
  useEffect(() => {
    const sortedResumes = sortData(resumes, sortOption);
    if (Array.isArray(sortedResumes)) dispatch(setSortedResumes(sortedResumes));

    const sortedVacancies = sortData(vacancies, sortOption);
    if (Array.isArray(sortedVacancies))
      dispatch(setSortedVacancies(sortedVacancies));
  }, [sortOption, resumes, vacancies, dispatch]);

  // Обновление фильтров в Redux
  useEffect(() => {
    // Пропускаем первый рендер, когда тип страницы еще не определен
    if (forVacancy === false && forResume === false) {
      return;
    }

    // Обновляем Redux

    const selectedFormat =
      selectedFilters.format?.length > 0
        ? selectedOptions(formatOptions, selectedFilters.format)
        : [];
    dispatch(
      updateFilterState({
        page: "filterParams",
        key: "work_format",
        data: selectedFormat,
      })
    );

    const selectedSchedule =
      selectedFilters.schedule?.length > 0
        ? selectedOptions(scheduleOptions, selectedFilters.schedule)
        : [];
    dispatch(
      updateFilterState({
        page: "filterParams",
        key: "schedule",
        data: selectedSchedule,
      })
    );

    dispatch(
      updateFilterState({
        page: "filterParams",
        key: "salary_from",
        data: selectedFilters.salaryFrom
          ? selectedFilters.salaryFrom.replace(/\s/g, "")
          : "",
      })
    );

    if (forVacancy) {
    dispatch(
      updateFilterExperienceState({
        key: "experience_from",
        data: selectedFilters.experienceFrom || "",
      })
    );
    dispatch(
      updateFilterExperienceState({
        key: "experience_to",
        data: selectedFilters.experienceTo || "",
      })
    );

    dispatch(
      updateFilterExperienceState({
        key: "no_experience",
        data: selectedFilters.noExperience || false,
      })
    );
    }

    const selectedEducation =
      selectedFilters.education?.length > 0
        ? selectedOptions(educationOptions, selectedFilters.education)
        : [];
    dispatch(
      updateFilterState({
        page: "filterParams",
        key: "education",
        data: selectedEducation,
      })
    );
  }, [selectedFilters, forVacancy, forResume, dispatch]);

  // Загрузка данных после обновления Redux
  useEffect(() => {
    // Пропускаем первый рендер, когда тип страницы еще не определен
    if (forVacancy === false && forResume === false) {
      return;
    }
    const params = buildFilterParamsFromRedux(filterData, forVacancy);

    // Загружаем данные в зависимости от типа страницы
    if (forResume) {
      dispatch(getResumeList(params));
    }
  }, [filterData.salary_from, filterData.work_format, filterData.education, filterData.schedule, forVacancy, forResume, dispatch]);


  // Функция для формирования параметров из Redux store (filterData)
  const buildFilterParamsFromRedux = (filterData, forVacancy) => {
    let params = {};

    // Используем данные напрямую из Redux store
    if (filterData.profession) {
      forVacancy
        ? (params.position = filterData.profession)
        : (params.job_title = filterData.profession);
    }
    if (filterData.city && filterData.city !== "Любой город") {
      params.city = filterData.city;
    }
    if (filterData.schedule && filterData.schedule.length > 0) {
      forVacancy
        ? (params.work_schedule = filterData.schedule)
        : (params.schedule = filterData.schedule);
    }
    if (filterData.experience_from) {
      params.experience_from = filterData.experience_from;
    }
    if (filterData.experience_to) {
      params.experience_to = filterData.experience_to;
    }
    if (filterData.no_experience !== undefined) {
      params.no_experience = filterData.no_experience;
    }
    if (filterData.salary_from) {
      forVacancy
        ? (params.salary_from = filterData.salary_from)
        : (params.salary = filterData.salary_from);
    }
    if (filterData.work_format && filterData.work_format.length > 0) {
      params.work_format = filterData.work_format;
    }
    if (filterData.education && filterData.education.length > 0) {
      params.education = filterData.education;
    }
    
    return params;
  };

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
      profession: "",
      city: "",
      salaryFrom: "",
      experienceFrom: "",
      experienceTo: "",
      format: [],
      schedule: [],
      education: [],
    });
    dispatch(updateSortCriteria("date"));
    dispatch(
      updateFilterState({
        page: "filterParams",
        key: "profession",
        data: "",
      })
    );
    dispatch(
      updateFilterState({
        page: "filterParams",
        key: "city",
        data: "",
      })
    );
    dispatch(
      updateFilterState({
        page: "filterParams",
        key: "work_format",
        data: [],
      })
    );
    dispatch(
      updateFilterState({
        page: "filterParams",
        key: "salary_from",
        data: "",
      })
    );
    if (forVacancy) {
      dispatch(
        updateFilterExperienceState({
          key: "experience_to",
          data: "",
        })
      );
      dispatch(
        updateFilterExperienceState({
          key: "experience_from",
          data: "",
        })
      );
    } else {
      dispatch(
        updateFilterState({
          page: "filterParams",
          key: "education",
          data: "",
        })
      );
      dispatch(
        updateFilterState({
          page: "filterParams",
          key: "schedule",
          data: [],
        })
      );
    }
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