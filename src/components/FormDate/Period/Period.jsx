'use client';
import React, { useState, useRef, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import styles from './Period.module.scss';

function Period({ disabled }) {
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
    'Ноябрь',
    'Декабрь',
  ];

  return (
    <div className={styles.container}>
      <div className={styles.wrap}>
        <select className={styles.date} disabled={disabled}>
          {months.map((month, index) => (
            <option
              key={index}
              index={index}
              value={month}
              className={styles.date__item}
            >
              {month}
            </option>
          ))}
        </select>
        <select className={styles.date} disabled={disabled}>
          {years.map((year, index) => (
            <option
              key={index}
              index={index}
              value={year}
              className={styles.date__item}
            >
              {year}
            </option>
          ))}
        </select>
      </div>
      <div> &#8212;</div>
      <div className={styles.wrap}>
        <select className={styles.date} disabled={disabled}>
          {months.map((month, index) => (
            <option
              key={index}
              index={index}
              value={month}
              className={styles.date__item}
            >
              {month}
            </option>
          ))}
        </select>
        <select className={styles.date} disabled={disabled}>
          {years.map((year, index) => (
            <option
              key={index}
              index={index}
              value={year}
              className={styles.date__item}
            >
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Period;
