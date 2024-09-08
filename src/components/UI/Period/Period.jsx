'use client';
import { useState } from 'react';
import styles from './Period.module.scss';
import FormSelect from '@/components/UI/Form/FormSelect/FormSelect';

function Period({ disabled, disabledTime }) {
  const startYear = new Date(1970, 0, 1).getFullYear();
  const endYear = new Date().getFullYear();
  const years = [];
  for (let i = endYear; i !== startYear - 1; i--) {
    years.push(i);
  }

  const months = [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь',
  ];

  const [selectedStartMonth, setSelectedStartMonth] = useState('');
  const [selectedStartYear, setSelectedStartYear] = useState('');
  const [selectedEndMonth, setSelectedEndMonth] = useState('');
  const [selectedEndYear, setSelectedEndYear] = useState('');

  const handleStartMonthChange = (e) => setSelectedStartMonth(e.target.value);
  const handleStartYearChange = (e) => setSelectedStartYear(e.target.value);
  const handleEndMonthChange = (e) => setSelectedEndMonth(e.target.value);
  const handleEndYearChange = (e) => setSelectedEndYear(e.target.value);

  return (
    <div className={styles.container}>
      <div className={styles.wrap}>
        <select
          className={styles.date}
          disabled={disabled}
          value={selectedStartMonth}
          onChange={handleStartMonthChange}
        >
          <option className={styles.date_placeholder} value="" disabled hidden>
            Месяц
          </option>
          {months.map((month, index) => (
            <option key={index} value={month} className={styles.date__item}>
              {month}
            </option>
          ))}
        </select>
        <select
          className={styles.date}
          disabled={disabled}
          value={selectedStartYear}
          onChange={handleStartYearChange}
        >
          <option className={styles.date__placeholder} value="" disabled hidden>
            Год
          </option>
          {years.map((year, index) => (
            <option key={index} value={year} className={styles.date__item}>
              {year}
            </option>
          ))}
        </select>
      </div>
      <div> &#8212;</div>
      <div className={styles.wrap}>
        <select
          className={styles.date}
          disabled={disabled ? disabled : disabledTime}
          value={selectedEndMonth}
          onChange={handleEndMonthChange}
        >
          <option value="" disabled hidden>
            Месяц
          </option>
          {months.map((month, index) => (
            <option key={index} value={month} className={styles.date__item}>
              {month}
            </option>
          ))}
        </select>
        <select
          className={styles.date}
          disabled={disabled ? disabled : disabledTime}
          value={selectedEndYear}
          onChange={handleEndYearChange}
        >
          <option value="" disabled hidden>
            Год
          </option>
          {years.map((year, index) => (
            <option key={index} value={year} className={styles.date__item}>
              {year}
            </option>
          ))}
        </select>
      </div>
      <FormSelect
        label="Месяц"
        disabled={disabled}
        disabledTime={disabledTime}
        onChange
      />
    </div>
  );
}

export default Period;
