'use client';
import styles from './Filter.module.scss';
import { useState, useEffect } from 'react';
import FilterProfession from './FilterProfession/FilterProfession';
import FilterRegion from './FilterRegion/FilterRegion';
import FilterSchedule from './FilterSchedule/FilterSchedule';
import FilterExperience from './FilterExperience/FilterExperience';
import { regexCity, regexLetterNumberSymbol } from '@/regex';

const Filter = ({ forResume, forVacancy, isBig }) => {
  const [activeForm, setActiveForm] = useState(false);
  const [activeInput, setActiveInput] = useState({
    first: false,
    second: false,
    third: false,
  });
  const [activeWindow, setActiveWindow] = useState({
    first: false,
    second: false,
    third: false,
  });
  const infoLabel = {
    labelFieldFirst: forVacancy
      ? 'Профессия'
      : forResume
      ? 'Должность сотрудника'
      : '',
    labelFieldSecond: 'Город или регион',
    labelFieldThird: forVacancy
      ? 'График работы'
      : forResume
      ? 'Опыт сотрудника'
      : '',
  };
  const [filterDataForVacancy, setFilterDataForVacancy] = useState({
    profession: '',
    region: '',
    schedule: '',
  });
  const [filterDataForResume, setFilterDataForResume] = useState({
    profession: '',
    region: '',
    experience: '',
  });

  const handleClickOutside = (e) => {
    if (activeWindow.first) {
      setActiveWindow((prev) => ({ ...prev, first: false }));
    }
    if (activeWindow.second) {
      setActiveWindow((prev) => ({ ...prev, second: false }));
    }
    if (activeWindow.third) {
      setActiveWindow((prev) => ({ ...prev, third: false }));
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [setActiveWindow]);

  const handleInputChange = (e, nameField) => {
    let value = e.target.value;
    const name = e.target.name;

    const trimmedValue = value.trim();
    if (trimmedValue === '') {
      value = trimmedValue;
    }

    const type = e.target.type;

    if (type === 'text') {
      if (value.length > 0) {
        value = value.replace(/\s{2,}/g, ' ');
        value = value[0].toUpperCase() + value.slice(1);
      }
    }

    if (name === 'region' && !regexCity.test(value)) {
      value = value.slice(0, -1);
    }

    if (name === 'profession' && !regexLetterNumberSymbol.test(value)) {
      value = value.slice(0, -1);
    }

    if (forVacancy) {
      setFilterDataForVacancy((prev) => ({ ...prev, [nameField]: value }));
    } else {
      setFilterDataForResume((prev) => ({ ...prev, [nameField]: value }));
    }
    setActiveWindow((prev) => {
      const newState = { ...prev };
      if (nameField === 'region') newState.second = value.length > 0;
      if (nameField === 'profession') newState.first = value.length > 0;
      if (nameField === 'experience' || nameField === 'schedule')
        newState.third = true;
      return newState;
    });
  };

  const handleProfessionSelect = (profession) => {
    if (forVacancy) {
      setFilterDataForVacancy((prev) => ({ ...prev, profession: profession }));
    } else {
      setFilterDataForResume((prev) => ({ ...prev, profession: profession }));
    }
    setActiveWindow((prev) => ({ ...prev, first: false }));
    console.log(activeWindow, filterDataForVacancy, filterDataForResume);
  };

  const handleRegionSelect = (region) => {
    if (forVacancy) {
      setFilterDataForVacancy((prev) => ({ ...prev, region: region }));
    } else {
      setFilterDataForResume((prev) => ({ ...prev, region: region }));
    }
    setActiveWindow((prev) => ({ ...prev, second: false }));
    console.log(activeWindow, filterDataForVacancy, filterDataForResume);
  };

  useEffect(() => {
    console.log(activeWindow, filterDataForVacancy, filterDataForResume);
  }, [activeWindow, filterDataForVacancy, filterDataForResume]);
  return (
    <div
      className={`${styles.filterSearch} ${activeForm && styles.form_active}`}
    >
      <form className={`${styles.filter__form}`}>
        {activeWindow.first ? (
          <div className={styles.first_window}>
            <FilterProfession
              currentProfession={
                forVacancy
                  ? filterDataForVacancy.profession
                  : filterDataForResume.profession
              }
              onSelect={handleProfessionSelect}
            />
          </div>
        ) : null}
        <div
          className={`${styles.filter__wrap} ${
            activeInput.first && styles.wrap_active
          }  `}
        >
          <label className={styles.filter__label} htmlFor="firstField">
            {infoLabel.labelFieldFirst}
          </label>
          <input
            id="firstField"
            name="profession"
            onChange={(e) => handleInputChange(e, 'profession')}
            type="text"
            className={styles.filter__input}
            maxLength={100}
            value={
              forVacancy
                ? filterDataForVacancy.profession
                : filterDataForResume.profession
            }
            placeholder="Введите название"
            onBlur={() => {
              setActiveForm(false);
              setActiveInput((prev) => ({ ...prev, first: false }));
            }}
            onFocus={() => {
              setActiveForm(true);
              setActiveInput((prev) => ({ ...prev, first: true }));
            }}
          />
        </div>
        <div className={styles.line}></div>

        {activeWindow.second ? (
          <div className={styles.second_window}>
            <FilterRegion
              currentRegion={
                forVacancy
                  ? filterDataForVacancy.region
                  : filterDataForResume.region
              }
              onSelect={handleRegionSelect}
            />
          </div>
        ) : null}
        <div
          className={`${styles.filter__wrap} ${
            activeInput.second && styles.wrap_active
          }  `}
        >
          <label className={styles.filter__label} htmlFor="secondField">
            {infoLabel.labelFieldSecond}
          </label>
          <input
            id="secondField"
            name="region"
            onChange={(e) => handleInputChange(e, 'region')}
            type="text"
            className={styles.filter__input}
            maxLength={50}
            value={
              forVacancy
                ? filterDataForVacancy.region
                : filterDataForResume.region
            }
            placeholder="Введите название"
            onBlur={() => {
              setActiveForm(false);
              setActiveInput((prev) => ({ ...prev, second: false }));
            }}
            onFocus={() => {
              setActiveForm(true);
              setActiveInput((prev) => ({ ...prev, second: true }));
              setActiveWindow((prev) => ({ ...prev, second: true }));
            }}
          />
        </div>
        <div className={styles.line}></div>

        {activeWindow.third ? (
          <div className={styles.third_window}>
            {forVacancy ? <FilterSchedule /> : <FilterExperience />}
          </div>
        ) : null}
        <div
          className={`${styles.filter__wrap} ${
            activeInput.third && styles.wrap_active
          }  `}
        >
          <label className={styles.filter__label} htmlFor="thirdField">
            {infoLabel.labelFieldThird}
          </label>
          <input
            id="thirdField"
            name={forVacancy ? 'schedule' : 'experience'}
            onChange={(e) =>
              handleInputChange(e, forVacancy ? 'schedule' : 'experience')
            }
            type="text"
            className={styles.filter__input}
            placeholder="Выберите"
            value={
              forVacancy
                ? filterDataForVacancy.schedule
                : filterDataForResume.experience
            }
            onBlur={() => {
              setActiveForm(false);
              setActiveInput((prev) => ({ ...prev, third: false }));
            }}
            onFocus={() => {
              setActiveForm(true);
              setActiveInput((prev) => ({ ...prev, third: true }));
              setActiveWindow((prev) => ({ ...prev, third: true }));
            }}
          />
        </div>
      </form>
      <button className={`${styles.filter__search}`} type="submit">
        <img
          className={styles.filter__img}
          src="/images/header/search.svg"
          alt="Search"
        />
      </button>
    </div>
  );
};

export default Filter;
