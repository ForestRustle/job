import React from 'react';
import styles from '../Sorter.module.scss';
import { selectedOptions } from '@/utils/sorterUtils';

const CheckboxFilter = ({ 
  options, 
  selectedFilters, 
  setSelectedFilters, 
  filterKey,
  optionsArray // для передачи массива опций (formatOptions, scheduleOptions, educationOptions)
}) => {
  const handleCheckboxChange = (option) => {
    const currentValues = selectedFilters[filterKey] || [];
    const newValues = currentValues.includes(option)
      ? currentValues.filter((opt) => opt !== option)
      : [...currentValues, option];

    setSelectedFilters((prev) => ({
      ...prev,
      [filterKey]: newValues,
    }));

    // Специальная обработка для образования
    if (filterKey === 'education' && optionsArray) {
      const selected = selectedOptions(optionsArray, newValues);
      // Диспатч будет обработан в хуке useSorter
    }
  };

  return (
    <div className={styles.checkboxFilter}>
      {options.map((option) => (
        <label key={option} className={styles.checkboxLabel}>
          <input
            type='checkbox'
            checked={
              selectedFilters[filterKey]?.includes(option) || false
            }
            onChange={() => handleCheckboxChange(option)}
          />
          <span className={styles.checkboxText}>
            {option}
          </span>
        </label>
      ))}
    </div>
  );
};

export default CheckboxFilter; 