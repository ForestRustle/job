import React from 'react';
import styles from '../Sorter.module.scss';
import SalaryFilter from './SalaryFilter';
import ExperienceFilter from './ExperienceFilter';
import CheckboxFilter from './CheckboxFilter';
import { formatOptions, scheduleOptions, educationOptions } from '@/constants/sorterConstants';
import { showExperience } from '@/utils/sorterUtils';

const FilterItem = ({ 
  filter, 
  index, 
  filterRef, 
  selectedFilters, 
  setSelectedFilters, 
  showFilter, 
  toggleFilter, 
  applyFilter,
  isFilterActive,
  getFilterLabel
}) => {
  const renderFilterContent = () => {
    switch (filter) {
      case "Зарплата":
        return (
          <SalaryFilter
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            applyFilter={applyFilter}
          />
        );
      case "Опыт":
        return (
          <ExperienceFilter
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            applyFilter={applyFilter}
          />
        );
      case "Формат":
        return (
          <CheckboxFilter
            options={formatOptions}
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            filterKey="format"
          />
        );
      case "График":
        return (
          <CheckboxFilter
            options={scheduleOptions}
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            filterKey="schedule"
          />
        );
      case "Образование":
        return (
          <CheckboxFilter
            options={educationOptions}
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            filterKey="education"
            optionsArray={educationOptions}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={styles.filterItem}
      ref={filterRef}
    >
      <button
        onClick={() => toggleFilter(filter)}
        className={`${styles.filterButton} ${
          isFilterActive(filter) ? styles.active : ""
        }`}
      >
        {getFilterLabel(filter)}
      </button>
      {showFilter === filter && (
        <>
          <div
            className={styles.dropdown}
            onClick={(e) => e.stopPropagation()}
          >
            {(filter === "Зарплата" || filter === "Опыт") && renderFilterContent()}
          </div>
          <div
            className={styles.dropdown + " " + styles.dropdownSelect}
            onClick={(e) => e.stopPropagation()}
          >
            {(filter === "Формат" || filter === "График" || filter === "Образование") && renderFilterContent()}
          </div>
        </>
      )}
    </div>
  );
};

export default FilterItem; 