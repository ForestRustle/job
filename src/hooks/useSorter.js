import { useState, useEffect, useCallback } from 'react';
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
    city: filterData.city || '',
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

  // Обновление фильтров в Redux и загрузка данных
  useEffect(() => {
    // Пропускаем первый рендер, когда тип страницы еще не определен
    if (forVacancy === false && forResume === false) {
      return;
    }

    // Обновляем Redux
    dispatch(
      updateFilterState({
        page: "filterParams",
        key: "profession",
        data: selectedFilters.profession || "",
      })
    );

    dispatch(
      updateFilterState({
        page: "filterParams",
        key: "city",
        data: selectedFilters.city || "",
      })
    );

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

    // Формируем параметры для API из selectedFilters напрямую
    const params = buildFilterParamsFromSelected(selectedFilters, forVacancy);

    // Загружаем данные в зависимости от типа страницы
    if (forVacancy) {
      dispatch(getVacanciesListForApplicant(params));
    } else {
      dispatch(getResumeList(params));
    }
  }, [selectedFilters, forVacancy, forResume, dispatch]);

  // Функция для формирования параметров из selectedFilters
  const buildFilterParamsFromSelected = (selectedFilters, forVacancy) => {
    let params = {};

    if (selectedFilters.profession) {
      forVacancy
        ? (params.position = selectedFilters.profession)
        : (params.job_title = selectedFilters.profession);
    }
    if (selectedFilters.city && selectedFilters.city !== "Любой город") {
      params.city = selectedFilters.city;
    }
    if (selectedFilters.schedule && selectedFilters.schedule.length > 0) {
      const scheduleIds = selectedOptions(scheduleOptions, selectedFilters.schedule);
      forVacancy
        ? (params.work_schedule = scheduleIds)
        : (params.schedule = scheduleIds);
    }
    if (selectedFilters.experienceFrom) {
      params.experience_from = selectedFilters.experienceFrom;
    }
    if (selectedFilters.experienceTo) {
      params.experience_to = selectedFilters.experienceTo;
    }
    if (selectedFilters.salaryFrom) {
      const salaryValue = selectedFilters.salaryFrom.replace(/\s/g, "");
      forVacancy
        ? (params.salary_from = salaryValue)
        : (params.salary = salaryValue);
    }
    if (selectedFilters.format && selectedFilters.format.length > 0) {
      const formatIds = selectedOptions(formatOptions, selectedFilters.format);
      params.work_format = formatIds;
    }
    if (selectedFilters.education && selectedFilters.education.length > 0) {
      const educationIds = selectedOptions(educationOptions, selectedFilters.education);
      params.education = educationIds;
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