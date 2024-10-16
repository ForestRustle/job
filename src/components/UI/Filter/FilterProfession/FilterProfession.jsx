'use client';
import styles from './FilterProfession.module.scss';
import { useState } from 'react';

const FilterProfession = ({ currentProfession, onSelect }) => {
  const professions = [
    'Дизайнер',
    'Маркетолог',
    'Юрист',
    'Сапожник',
    'Авиадиспетчер',
    'Авиаконструктор',
    'Авиационный инженер',
    'Авиационный механик (авиамеханик)',
    'Авиационный техник (авиатехник)',
    'Автоэксперт',
    'Агент по недвижимости',
    'Агент по сбыту энергии',
    'Агент по таможенному оформлению',
    'Агент рекламный',
    ' Агент страховой',
    'Агроном',
  ];
  const filteredProfessions = professions.filter((profession) =>
    profession.toLowerCase().includes(currentProfession.toLowerCase())
  );

  return (
    <div className={styles.wrap}>
      <div className={styles.menu}>
        {filteredProfessions.map((item, index) => (
          <div
            key={index}
            className={`${styles.option} ${
              currentProfession === item && styles.option_active
            }`}
            onClick={(e) => {
              e.preventDefault();
              onSelect(item);
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterProfession;
