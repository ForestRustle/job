import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeMobileFilter, updateFilterState } from '@/store/filterSlice';
import { getVacanciesListForApplicant } from '@/store/API/vacanciesSlice';
import { getResumeList } from '@/store/API/resumeSlice';
import styles from './FilterMobilePage.module.scss';
import Link from 'next/link';
import FilterSectionMobile from '@/components/UI/Filter/FilterSectionMobile/FilterSectionMobile';
import FilterExperience from '../FilterExperience/FilterExperience';
import FilterProfession from '../FilterProfession/FilterProfession';
import FilterRegion from '../FilterRegion/FilterRegion';
import FilterSchedule from '../FilterSchedule/FilterSchedule';
import FormCheckbox from '../../Form/FormCheckbox/FormCheckbox';
import { regexCity, regexLetterNumberSymbol } from '@/regex';

const FilterMobilePage = ({ forVacancy }) => {
  const dispatch = useDispatch();
  const filterData = useSelector((state) => state.filter.filterParams);
  const [anycity, setAnycity] = useState(['']);
  const [filterFormData, setFilterFormData] = useState({});
  const [filterDataForVacancy, setFilterDataForVacancy] = useState({
    profession: filterData.profession || '',
    region: filterData.city || '',
    schedule: filterData.schedule || [],
    experience: {
      experience_from: filterData.experience.experience_from || '',
      experience_to: filterData.experience.experience_to || '',
      no_experience: filterData.experience.no_experience || false,
    },
    salary_from: filterData.salary_from || '',
    work_format: filterData.work_format || [],
  });

  const [filterDataForResume, setFilterDataForResume] = useState({
    profession: filterData.profession || '',
    region: filterData.city || '',
    schedule: filterData.schedule || [],
    experience: {
      experience_from: filterData.experience.experience_from || '',
      experience_to: filterData.experience.experience_to || '',
      no_experience: filterData.experience.no_experience || false,
    },
    salary_from: filterData.salary_from || '',
    work_format: filterData.work_format || [],
    education: filterData.education || [],
  });

  const [activeFilter, setActiveFilter] = useState(null);

  const FORMAT_OPTIONS = [
    'Полная занятость',
    'Частичная занятость',
    'Стажировка',
    'Проектная работа',
  ];

  const EDUCATION_OPTIONS = [
    'Среднее',
    'Средне специальное',
    'Высшее',
    'Не требуется',
  ];

  const resetHandlers = {
    profession: () => {
      if (forVacancy) {
        setFilterDataForVacancy((prev) => ({ ...prev, profession: '' }));
      } else {
        setFilterDataForResume((prev) => ({ ...prev, profession: '' }));
      }
    },
    region: () => {
      if (forVacancy) {
        setFilterDataForVacancy((prev) => ({ ...prev, region: '' }));
      } else {
        setFilterDataForResume((prev) => ({ ...prev, region: '' }));
      }
    },
    salary: () => {
      if (forVacancy) {
        setFilterDataForVacancy((prev) => ({ ...prev, salary_from: '' }));
      } else {
        setFilterDataForResume((prev) => ({ ...prev, salary_from: '' }));
      }
    },
    work_format: () => {
      if (forVacancy) {
        setFilterDataForVacancy((prev) => ({ ...prev, work_format: [] }));
      } else {
        setFilterDataForResume((prev) => ({ ...prev, work_format: [] }));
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
      if (forVacancy) {
        setFilterDataForResume((prev) => ({
          ...prev,
          experience: {
            experience_from: '',
            experience_to: '',
            no_experience: false,
          },
        }));
      } else {
        setFilterDataForResume((prev) => ({
          ...prev,
          experience: {
            experience_from: '',
            experience_to: '',
            no_experience: false,
          },
        }));
      }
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
    work_format: () =>
      (forVacancy
        ? filterDataForVacancy.work_format
        : filterDataForResume.work_format
      ).length > 0,
    schedule: () =>
      (forVacancy
        ? filterDataForVacancy.schedule
        : filterDataForResume.schedule
      ).length > 0,
    experience: () => {
      const exp = forVacancy
        ? filterDataForVacancy.experience
        : filterDataForResume.experience;
      return exp.experience_from || exp.experience_to || exp.no_experience;
    },
    education: () => filterDataForResume.education.length > 0,
  };
  const handleInputChange = (e, nameField) => {
    const value = e.target.value.trim();
    const name = e.target.name;
    let newValue = value;

    if (e.target.type === 'text' && value.length > 0) {
      newValue = value
        .replace(/\s{2,}/g, ' ')
        .replace(/^(.)/, (c) => c.toUpperCase());
    }

    if (
      (name === 'region' && !regexCity.test(newValue)) ||
      (name === 'profession' && !regexLetterNumberSymbol.test(newValue))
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

  const handleScheduleSelect = (value) => {
    if (forVacancy) {
      setFilterDataForVacancy((prev) => ({
        ...prev,
        schedule: prev.schedule.includes(value)
          ? prev.schedule.filter((f) => f !== value)
          : [...prev.schedule, value],
      }));
    } else {
      setFilterDataForResume((prev) => ({
        ...prev,
        schedule: prev.schedule.includes(value)
          ? prev.schedule.filter((f) => f !== value)
          : [...prev.schedule, value],
      }));
    }
  };

  const handleExperienceSelect = (experience) => {
    setFilterDataForResume((prev) => ({ ...prev, experience: experience }));
  };

  const handleFormatSelect = (value) => {
    if (forVacancy) {
      setFilterDataForVacancy((prev) => ({
        ...prev,
        work_format: prev.work_format.includes(value)
          ? prev.work_format.filter((f) => f !== value)
          : [...prev.work_format, value],
      }));
    } else {
      setFilterDataForResume((prev) => ({
        ...prev,
        work_format: prev.work_format.includes(value)
          ? prev.work_format.filter((f) => f !== value)
          : [...prev.work_format, value],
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
        page: 'filterParams',
        key: 'profession',
        data: filterDataForVacancy.profession,
      })
    );
    dispatch(
      updateFilterState({
        page: 'filterParams',
        key: 'city',
        data: filterDataForVacancy.region,
      })
    );
    dispatch(
      updateFilterState({
        page: 'filterParams',
        key: 'schedule',
        data: filterDataForVacancy.schedule,
      })
    );
    dispatch(
      updateFilterState({
        page: 'filterParams',
        key: 'work_format',
        data: forVacancy
          ? filterDataForVacancy.work_format
          : filterDataForResume.work_format,
      })
    );
    if (!forVacancy) {
      dispatch(
        updateFilterState({
          page: 'filterParams',
          key: 'education',
          data: filterDataForResume.education,
        })
      );
      dispatch(
        updateFilterState({
          page: 'filterParams',
          key: 'salary_from',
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
        page: 'filterParams',
        key: 'profession',
        data: filterDataForResume.profession,
      })
    );
    dispatch(
      updateFilterState({
        page: 'filterParams',
        key: 'city',
        data: filterDataForResume.region,
      })
    );
    dispatch(
      updateFilterState({
        page: 'filterParams',
        key: 'experience',
        data: {
          experience_from: filterDataForResume.experience.experience_from,
          experience_to: filterDataForResume.experience.experience_to,
          no_experience: filterDataForResume.experience.no_experience,
        },
      })
    );
    dispatch(
      updateFilterState({
        page: 'filterParams',
        key: 'schedule',
        data: filterDataForResume.schedule,
      })
    );
  }, [filterDataForResume]);

  const handleSubmit = () => {
    let vacancyParams = {};
    let resumeParams = {};
    if (filterData.city && filterData.city !== 'Любой город') {
      vacancyParams.city = filterData.city;
      resumeParams.city = filterData.city;
    }

    if (filterData.profession) {
      vacancyParams.profession = filterData.profession;
    }
    if (filterData.schedule) {
      vacancyParams.schedule = filterData.schedule;
    }

    if (filterData.profession) {
      resumeParams.profession = filterData.profession;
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
        <h3 className={styles.filterTitle}>Фильтр</h3>
        <button
          onClick={(e) => {
            e.preventDefault();
            dispatch(closeMobileFilter());
          }}
          className={styles.closeButton}
        >
          <img src="/images/search/filterX.svg" alt="Close" />
        </button>
      </div>

      <div className={styles.filterContent}>
        <div className={styles.sectionWrap}>
          <FilterSectionMobile
            label={forVacancy ? 'Профессия' : 'Должность сотрудника'}
            onReset={resetHandlers.profession}
            hasValue={hasValue.profession()}
          >
            <input
              type="text"
              name="profession"
              className={styles.filterInput}
              value={
                forVacancy
                  ? filterDataForVacancy.profession
                  : filterDataForResume.profession
              }
              onChange={(e) => handleInputChange(e, 'profession')}
            />
            {activeFilter === 'profession' && (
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
          </FilterSectionMobile>
        </div>
        <div className={styles.sectionWrap}>
          <FilterSectionMobile
            label="Город"
            onReset={resetHandlers.region}
            hasValue={hasValue.region()}
          >
            <input
              type="text"
              name="region"
              className={styles.filterInput}
              disabled={anycity[0] === 'Любой город'}
              value={
                forVacancy
                  ? filterDataForVacancy.region
                  : filterDataForResume.region
              }
              onChange={(e) => handleInputChange(e, 'region')}
            />
            <FormCheckbox
              array={['Любой город']}
              nameCheckbox="city"
              id="city"
              onChange={(e) => {
                const isChecked = e.target.checked;
                resetHandlers.region();
                setAnycity(isChecked ? ['Любой город'] : ['']);
              }}
              selectedValues={anycity}
            />
            {activeFilter === 'region' && (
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
          </FilterSectionMobile>
        </div>
        <div className={styles.sectionWrap}>
          <FilterSectionMobile
            label="График работы"
            onReset={resetHandlers.schedule}
            hasValue={hasValue.schedule()}
          >
            <FormCheckbox
              id="schedule"
              array={[
                'Полный день',
                'Гибкий график',
                'Удалённая работа',
                'Сменный график',
                'Вахта',
              ]}
              nameCheckbox="schedule"
              selectedValues={
                forVacancy
                  ? filterDataForVacancy.schedule
                  : filterDataForResume.schedule
              }
              onChange={(event) => handleScheduleSelect(event.target.value)}
            />
          </FilterSectionMobile>
        </div>
        <div className={styles.sectionWrap}>
          <FilterSectionMobile
            label="Опыт работы"
            onReset={resetHandlers.experience}
            hasValue={hasValue.experience()}
          >
            <FilterExperience
              currentExperience={
                forVacancy
                  ? filterDataForVacancy.experience
                  : filterDataForResume.experience
              }
              onSelect={handleExperienceSelect}
              onReset={resetHandlers.experience}
            />
          </FilterSectionMobile>
        </div>
        <div className={styles.sectionWrap}>
          <FilterSectionMobile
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
              onChange={(e) => handleInputChange(e, 'salary_from')}
            />
          </FilterSectionMobile>
        </div>
        <div className={styles.sectionWrap}>
          <FilterSectionMobile
            label="Формат работы"
            onReset={resetHandlers.work_format}
            hasValue={hasValue.work_format()}
          >
            <FormCheckbox
              id="work_format"
              array={FORMAT_OPTIONS}
              nameCheckbox="work_format"
              selectedValues={
                forVacancy
                  ? filterDataForVacancy.work_format
                  : filterDataForResume.work_format
              }
              onChange={(event) => handleFormatSelect(event.target.value)}
            />
          </FilterSectionMobile>
        </div>
        {!forVacancy && (
          <div className={styles.sectionWrap}>
            <FilterSectionMobile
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
            </FilterSectionMobile>
          </div>
        )}
        <div className={styles.filterActions}>
          <button className={styles.applyButton} onClick={handleSubmit}>
            Искать
          </button>
          <button
            className={styles.resetButton}
            onClick={(e) => {
              e.preventDefault();
              Object.values(resetHandlers).forEach((handler) => handler());
            }}
          >
            Сбросить все фильтры
          </button>
        </div>
      </div>
    </div>
  );
};
export default FilterMobilePage;
