'use client';
import styles from './Filter.module.scss';
import { useState } from 'react';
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
        newState.third = value.length > 0;
      return newState;
    });
    console.log(activeInput, filterDataForVacancy, filterDataForResume);
  };

  const handleProfessionSelect = (profession) => {
    if (forVacancy) {
      setFilterDataForVacancy((prev) => ({ ...prev, profession }));
    } else {
      setFilterDataForResume((prev) => ({ ...prev, profession }));
    }
    setActiveWindow((prev) => ({ ...prev, first: false }));
  };

  return isBig ? (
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

        {activeWindow.third.second ? (
          <div className={styles.second_window}>
            <FilterRegion />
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
  ) : (
    <div className={`${styles.filter}  ${activeForm && styles.active}`}>
      <form className={styles.filter__box}>
        <div className={styles.filter__item}>
          <input
            id="firstField"
            onChange={(e) => handleInputChange(e, 'profession')}
            type="text"
            className={styles.filter__input}
            value={
              forVacancy
                ? filterDataForVacancy.profession
                : filterDataForResume.profession
            }
            onBlur={() => {
              setActiveForm(false);
            }}
            onFocus={() => {
              setActiveForm(true);
            }}
          />
        </div>
        <div className={styles.filter__item}>
          <input
            id="secondField"
            onChange={(e) => handleInputChange(e, 'region')}
            type="text"
            className={styles.filter__input}
            value={
              forVacancy
                ? filterDataForVacancy.region
                : filterDataForResume.region
            }
            onBlur={() => {
              setActiveForm(false);
            }}
            onFocus={() => {
              setActiveForm(true);
            }}
          />
        </div>
        <div className={styles.filter__item}>
          <input
            id="thirdField"
            onChange={(e) =>
              handleInputChange(e, forVacancy ? 'schedule' : 'experience')
            }
            type="text"
            className={styles.filter__input}
            value={
              forVacancy
                ? filterDataForVacancy.schedule
                : filterDataForResume.experience
            }
            onBlur={() => {
              setActiveForm(false);
            }}
            onFocus={() => {
              setActiveForm(true);
            }}
          />
        </div>
      </form>
      <button className={styles.filter__search}>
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
