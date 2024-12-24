import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateFilterState } from "@/store/filterSlice";
import { getVacanciesListForApplicant } from "@/store/API/vacanciesSlice";
import { getResumeList } from "@/store/API/resumeSlice";
import styles from "./FilterPage.module.scss";
import Link from "next/link";
import FilterSection from "@/components/FilterSection/FilterSection";

import FilterExperience from "../UI/Filter/FilterExperience/FilterExperience";
import FilterProfession from "../UI/Filter/FilterProfession/FilterProfession";
import FilterRegion from "../UI/Filter/FilterRegion/FilterRegion";
import FilterSchedule from "../UI/Filter/FilterSchedule/FilterSchedule";
import FormCheckbox from "../UI/Form/FormCheckbox/FormCheckbox";
import { regexCity, regexLetterNumberSymbol } from "@/regex";

const FilterPage = ({ forVacancy }) => {
  const dispatch = useDispatch();
  const filterData = useSelector((state) => state.filter.searchPage);

  const [filterDataForVacancy, setFilterDataForVacancy] = useState({
    profession: filterData.position || "",
    region: filterData.city || "",
    schedule: filterData.work_schedule || [],
    format: filterData.format || [],
    salary_from: filterData.salary_from || "",
  });

  const [filterDataForResume, setFilterDataForResume] = useState({
    profession: filterData.job_title || "",
    region: filterData.city || "",
    experience: {
      experience_from: filterData.experience.experience_from || "",
      experience_to: filterData.experience.experience_to || "",
      no_experience: filterData.experience.no_experience || false,
    },
    schedule: filterData.work_schedule || [],
    format: filterData.format || [],
    education: filterData.education || [],
    salary_from: filterData.salary_from || "",
  });

  const [activeFilter, setActiveFilter] = useState(null);

  const FORMAT_OPTIONS = [
    "Полная занятость",
    "Частичная занятость",
    "Стажировка",
    "Проектная работа",
  ];

  const EDUCATION_OPTIONS = [
    "Среднее",
    "Средне специальное",
    "Высшее",
    "Не требуется",
  ];

  const resetHandlers = {
    profession: () => {
      if (forVacancy) {
        setFilterDataForVacancy((prev) => ({ ...prev, profession: "" }));
      } else {
        setFilterDataForResume((prev) => ({ ...prev, profession: "" }));
      }
    },
    region: () => {
      if (forVacancy) {
        setFilterDataForVacancy((prev) => ({ ...prev, region: "" }));
      } else {
        setFilterDataForResume((prev) => ({ ...prev, region: "" }));
      }
    },
    salary: () => {
      if (forVacancy) {
        setFilterDataForVacancy((prev) => ({ ...prev, salary_from: "" }));
      } else {
        setFilterDataForResume((prev) => ({ ...prev, salary_from: "" }));
      }
    },
    format: () => {
      if (forVacancy) {
        setFilterDataForVacancy((prev) => ({ ...prev, format: [] }));
      } else {
        setFilterDataForResume((prev) => ({ ...prev, format: [] }));
      }
    },
    schedule: () => {
      if (forVacancy) {
        setFilterDataForVacancy((prev) => ({ ...prev, schedule: [] }));
      } else {
        setFilterDataForResume((prev) => ({ ...prev, schedule: [] }));
      }
    },
    experience: () => {
      setFilterDataForResume((prev) => ({
        ...prev,
        experience: {
          experience_from: "",
          experience_to: "",
          no_experience: false,
        },
      }));
    },
    education: () => {
      setFilterDataForResume((prev) => ({ ...prev, education: [] }));
    },
  };

  const hasValue = {
    profession: () =>
      forVacancy
        ? filterDataForVacancy.profession
        : filterDataForResume.profession,
    region: () =>
      forVacancy ? filterDataForVacancy.region : filterDataForResume.region,
    salary: () =>
      forVacancy
        ? filterDataForVacancy.salary_from
        : filterDataForResume.salary_from,
    format: () =>
      (forVacancy ? filterDataForVacancy.format : filterDataForResume.format)
        .length > 0,
    schedule: () =>
      (forVacancy
        ? filterDataForVacancy.schedule
        : filterDataForResume.schedule
      ).length > 0,
    experience: () => {
      const exp = filterDataForResume.experience;
      return exp.experience_from || exp.experience_to || exp.no_experience;
    },
    education: () => filterDataForResume.education.length > 0,
  };
  const handleInputChange = (e, nameField) => {
    const value = e.target.value.trim();
    const name = e.target.name;
    let newValue = value;

    if (e.target.type === "text" && value.length > 0) {
      newValue = value
        .replace(/\s{2,}/g, " ")
        .replace(/^(.)/, (c) => c.toUpperCase());
    }

    if (
      (name === "region" && !regexCity.test(newValue)) ||
      (name === "profession" && !regexLetterNumberSymbol.test(newValue))
    ) {
      newValue = newValue.slice(0, -1);
    }

    if (forVacancy) {
      setFilterDataForVacancy((prev) => ({ ...prev, [nameField]: newValue }));
    } else {
      setFilterDataForResume((prev) => ({ ...prev, [nameField]: newValue }));
    }
    setActiveFilter(nameField);
  };

  const handleProfessionSelect = (profession) => {
    if (forVacancy) {
      setFilterDataForVacancy((prev) => ({ ...prev, profession: profession }));
    } else {
      setFilterDataForResume((prev) => ({ ...prev, profession: profession }));
    }
    setActiveFilter(null);
  };

  const handleRegionSelect = (region) => {
    if (forVacancy) {
      setFilterDataForVacancy((prev) => ({ ...prev, region: region }));
    } else {
      setFilterDataForResume((prev) => ({ ...prev, region: region }));
    }
    setActiveFilter(null);
  };

  const handleScheduleSelect = (schedule) => {
    setFilterDataForVacancy((prev) => ({ ...prev, schedule: schedule }));
  };

  const handleExperienceSelect = (experience) => {
    setFilterDataForResume((prev) => ({ ...prev, experience: experience }));
  };

  const handleFormatSelect = (value) => {
    if (forVacancy) {
      setFilterDataForVacancy((prev) => ({
        ...prev,
        format: prev.format.includes(value)
          ? prev.format.filter((f) => f !== value)
          : [...prev.format, value],
      }));
    } else {
      setFilterDataForResume((prev) => ({
        ...prev,
        format: prev.format.includes(value)
          ? prev.format.filter((f) => f !== value)
          : [...prev.format, value],
      }));
    }
  };

  const handleEducationSelect = (value) => {
    setFilterDataForResume((prev) => ({
      ...prev,
      education: prev.education.includes(value)
        ? prev.education.filter((e) => e !== value)
        : [...prev.education, value],
    }));
  };

  useEffect(() => {
    dispatch(
      updateFilterState({
        page: "searchPage",
        key: "position",
        data: filterDataForVacancy.profession,
      })
    );
    dispatch(
      updateFilterState({
        page: "searchPage",
        key: "city",
        data: filterDataForVacancy.region,
      })
    );
    dispatch(
      updateFilterState({
        page: "searchPage",
        key: "work_schedule",
        data: filterDataForVacancy.schedule,
      })
    );
    dispatch(
      updateFilterState({
        page: "searchPage",
        key: "format",
        data: forVacancy
          ? filterDataForVacancy.format
          : filterDataForResume.format,
      })
    );
    if (!forVacancy) {
      dispatch(
        updateFilterState({
          page: "searchPage",
          key: "education",
          data: filterDataForResume.education,
        })
      );
      dispatch(
        updateFilterState({
          page: "searchPage",
          key: "salary_from",
          data: forVacancy
            ? filterDataForVacancy.salary_from
            : filterDataForResume.salary_from,
        })
      );
    }
  }, [filterDataForVacancy, forVacancy, filterDataForResume]);

  useEffect(() => {
    dispatch(
      updateFilterState({
        page: "searchPage",
        key: "job_title",
        data: filterDataForResume.profession,
      })
    );
    dispatch(
      updateFilterState({
        page: "searchPage",
        key: "city",
        data: filterDataForResume.region,
      })
    );
    dispatch(
      updateFilterState({
        page: "searchPage",
        key: "experience",
        data: {
          experience_from: filterDataForResume.experience.experience_from,
          experience_to: filterDataForResume.experience.experience_to,
          no_experience: filterDataForResume.experience.no_experience,
        },
      })
    );
    dispatch(
      updateFilterState({
        page: "searchPage",
        key: "work_schedule",
        data: filterDataForResume.schedule,
      })
    );
  }, [filterDataForResume]);

  const handleSubmit = () => {
    let vacancyParams = {};
    let resumeParams = {};
    if (filterData.city && filterData.city !== "Любой город") {
      vacancyParams.city = filterData.city;
      resumeParams.city = filterData.city;
    }

    if (filterData.position) {
      vacancyParams.position = filterData.position;
    }
    if (filterData.work_schedule) {
      vacancyParams.schedule = filterData.work_schedule;
    }

    if (filterData.job_title) {
      resumeParams.job_title = filterData.job_title;
    }
    if (filterData.experience_from) {
      resumeParams.experience_from = filterData.experience_from;
    }
    if (filterData.experience_to) {
      resumeParams.experience_to = filterData.experience_to;
    }
    if (filterData.experience_from) {
      resumeParams.no_experience = filterData.no_experience;
    }

    if (filterData.salary_from) {
      vacancyParams.salary_from = filterData.salary_from;
      resumeParams.salary_from = filterData.salary_from;
    }
    forVacancy
      ? dispatch(getVacanciesListForApplicant(vacancyParams))
      : dispatch(getResumeList(resumeParams));
  };

  return (
    <div className={styles.filterPage}>
      <div className={styles.filterHeader}>
        <span className={styles.filterTitle}>Фильтры</span>
        <Link
          href={forVacancy ? "/vacancies" : "/resumes"}
          className={styles.closeButton}
        >
          <img src="/images/header/filterX.svg" alt="Close" />
        </Link>
      </div>

      <div className={styles.filterContent}>
        <FilterSection
          label="Должность сотрудника"
          onReset={resetHandlers.profession}
          hasValue={hasValue.profession()}
        >
          <input
            type="text"
            name="profession"
            placeholder="Должность сотрудника"
            className={styles.filterInput}
            value={
              forVacancy
                ? filterDataForVacancy.profession
                : filterDataForResume.profession
            }
            onChange={(e) => handleInputChange(e, "profession")}
          />
          {activeFilter === "profession" && (
            <div className={styles.dropdownWrapper}>
              <FilterProfession
                currentProfession={
                  forVacancy
                    ? filterDataForVacancy.profession
                    : filterDataForResume.profession
                }
                onSelect={handleProfessionSelect}
              />
            </div>
          )}
        </FilterSection>

        <FilterSection
          label="Город"
          onReset={resetHandlers.region}
          hasValue={hasValue.region()}
        >
          <input
            type="text"
            name="region"
            placeholder="Город"
            className={styles.filterInput}
            value={
              forVacancy
                ? filterDataForVacancy.region
                : filterDataForResume.region
            }
            onChange={(e) => handleInputChange(e, "region")}
          />
          {activeFilter === "region" && (
            <div className={styles.dropdownWrapper}>
              <FilterRegion
                currentRegion={
                  forVacancy
                    ? filterDataForVacancy.region
                    : filterDataForResume.region
                }
                onSelect={handleRegionSelect}
              />
            </div>
          )}
        </FilterSection>

        <FilterSection
          label="Опыт работы"
          onReset={resetHandlers.experience}
          hasValue={hasValue.experience()}
        >
          <FilterExperience
            currentExperience={filterDataForResume.experience}
            onSelect={handleExperienceSelect}
          />
        </FilterSection>

        <FilterSection
          label="Зарплата"
          onReset={resetHandlers.salary}
          hasValue={hasValue.salary()}
        >
          <input
            type="number"
            name="salary_from"
            placeholder="От"
            className={styles.filterInput}
            value={
              forVacancy
                ? filterDataForVacancy.salary_from
                : filterDataForResume.salary_from
            }
            onChange={(e) => handleInputChange(e, "salary_from")}
          />
        </FilterSection>

        <FilterSection
          label="График работы"
          onReset={resetHandlers.schedule}
          hasValue={hasValue.schedule()}
        >
          <FilterSchedule
            currentSchedule={
              forVacancy
                ? filterDataForVacancy.schedule
                : filterDataForResume.schedule
            }
            onSelect={handleScheduleSelect}
          />
        </FilterSection>

        <FilterSection
          label="Формат работы"
          onReset={resetHandlers.format}
          hasValue={hasValue.format()}
        >
          <FormCheckbox
            id="format"
            array={FORMAT_OPTIONS}
            nameCheckbox="format"
            selectedValues={
              forVacancy
                ? filterDataForVacancy.format
                : filterDataForResume.format
            }
            onChange={(event) => handleFormatSelect(event.target.value)}
          />
        </FilterSection>

        {!forVacancy && (
          <FilterSection
            label="Образование"
            onReset={resetHandlers.education}
            hasValue={hasValue.education()}
          >
            <FormCheckbox
              id="education"
              array={EDUCATION_OPTIONS}
              nameCheckbox="education"
              selectedValues={filterDataForResume.education}
              onChange={(event) => handleEducationSelect(event.target.value)}
            />
          </FilterSection>
        )}

        <div className={styles.filterActions}>
          <button className={styles.applyButton} onClick={handleSubmit}>
            Искать
          </button>
          <button className={styles.applyButton}>Сбросить все фильтры</button>
        </div>
      </div>
    </div>
  );
};
export default FilterPage;
