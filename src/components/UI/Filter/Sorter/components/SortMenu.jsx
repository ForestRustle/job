import React from 'react';
import styles from '../Sorter.module.scss';
import { vacancySortingOptions, resumeSortingOptions } from '@/constants/sorterConstants';

const SortMenu = ({ 
  forResume, 
  sortOption, 
  handleSort, 
  showSortMenu, 
  toggleSortMenu, 
  getSortLabel, 
  sortMenuRef 
}) => {
  const sortingOptions = forResume ? resumeSortingOptions : vacancySortingOptions;

  return (
    <div className={styles.rightSection} ref={sortMenuRef}>
      <div className={styles.sortButtonContainer}>
        <button onClick={toggleSortMenu} className={styles.sortButton}>
          {getSortLabel()}
          <img
            src='/images/sorter/swap_vert.png'
            alt='Sort Icon'
            className={styles.sortIcon}
          />
        </button>

        {showSortMenu && (
          <div className={styles.sortMenu}>
            {sortingOptions.map((option) => (
              <label className={styles.sortOption} key={option.value}>
                <input
                  type='radio'
                  value={option.value}
                  checked={sortOption === option.value}
                  onChange={() => handleSort(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SortMenu; 