import React from 'react';
import styles from '../Sorter.module.scss';

const ExperienceFilter = ({ 
  selectedFilters, 
  setSelectedFilters, 
  applyFilter 
}) => {
  return (
    <div className={styles.experienceFilter}>
      <div className={styles.inputsContainer}>
        <label className={styles.labelContentExp}>
          <span className={styles.spanLabelExp}>
            {selectedFilters.experienceFrom ? "от" : "от, лет"}
          </span>
          <input
            type='text'
            placeholder=''
            value={selectedFilters.experienceFrom ?? ""}
            onChange={(e) => {
              const value = e.target.value;
              if (
                value === "" ||
                (/^\d{1,2}$/.test(value) &&
                  +value >= 0 &&
                  +value <= 99)
              ) {
                setSelectedFilters((prev) => ({
                  ...prev,
                  experienceFrom: value,
                }));
              }
            }}
            maxLength={2}
          />
        </label>
        <label className={styles.labelContentExp}>
          <span className={styles.spanLabelExp}>
            {selectedFilters.experienceTo ? "до" : "до, лет"}
          </span>
          <input
            type='text'
            placeholder=''
            value={selectedFilters.experienceTo ?? ""}
            onChange={(e) => {
              const value = e.target.value;
              if (
                value === "" ||
                (/^\d{1,2}$/.test(value) &&
                  +value >= 0 &&
                  +value <= 99)
              ) {
                setSelectedFilters((prev) => ({
                  ...prev,
                  experienceTo: value,
                }));
              }
            }}
            maxLength={2}
          />
        </label>
      </div>
      <button
        onClick={() => {
          applyFilter(
            "experienceFrom",
            selectedFilters.experienceFrom !== ""
              ? parseInt(selectedFilters.experienceFrom, 10)
              : null
          );
          applyFilter(
            "experienceTo",
            selectedFilters.experienceTo !== ""
              ? parseInt(selectedFilters.experienceTo, 10)
              : null
          );
        }}
        className={styles.applyButtonExp}
      >
        Применить
      </button>
    </div>
  );
};

export default ExperienceFilter; 