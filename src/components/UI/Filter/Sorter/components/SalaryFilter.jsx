import React from 'react';
import styles from '../Sorter.module.scss';
import { formatSalary } from '@/utils/sorterUtils';

const SalaryFilter = ({ 
  selectedFilters, 
  setSelectedFilters, 
  applyFilter 
}) => {
  const handleSalaryChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");

    if (value.length > 6) {
      value = value.slice(0, 6);
    }

    const formattedValue = formatSalary(value);

    setSelectedFilters((prev) => ({
      ...prev,
      salaryFrom: formattedValue,
    }));
  };

  return (
    <div className={styles.salaryFilter}>
      <label className={styles.inputContainer}>
        {selectedFilters.salaryFrom ? "от" : "от, ₽"}
        <input
          type='text'
          value={selectedFilters.salaryFrom || ""}
          onChange={handleSalaryChange}
          placeholder=''
        />
      </label>
      <button
        onClick={() => {
          applyFilter("Зарплата", selectedFilters.salaryFrom);
        }}
        className={styles.applyButtonSal}
      >
        Применить
      </button>
    </div>
  );
};

export default SalaryFilter; 