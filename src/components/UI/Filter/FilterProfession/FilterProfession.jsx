'use client';
import styles from './FilterProfession.module.scss';
import { useState } from 'react';

const FilterProfession = ({ onClick }) => {
  const professions = ['Дизайнер', 'Маркетолог', 'Юрист', 'Сапожник'];
  return (
    <div className={styles.menu__wrap}>
      {professions.map((item, index) => (
        <div key={index} className={styles.option} onClick={onClick}>
          {item}
        </div>
      ))}
    </div>
  );
};

export default FilterProfession;
