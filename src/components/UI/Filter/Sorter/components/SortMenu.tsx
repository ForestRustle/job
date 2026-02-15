import React, { useMemo, useCallback, memo } from 'react';
import styles from '../Sorter.module.scss';
import { vacancySortingOptions, resumeSortingOptions } from '@/constants/sorterConstants';

const SortMenu = memo(
    ({
        forResume,
        sortOption,
        handleSort,
        showSortMenu,
        toggleSortMenu,
        getSortLabel,
        sortMenuRef,
    }) => {
        const sortingOptions = useMemo(
            () => (forResume ? resumeSortingOptions : vacancySortingOptions),
            [forResume]
        );

        const handleSortChange = useCallback(
            (value) => {
                handleSort(value);
            },
            [handleSort]
        );

        const sortLabel = useMemo(() => getSortLabel(), [getSortLabel]);

        return (
            <div className={styles.rightSection} ref={sortMenuRef}>
                <div className={styles.sortButtonContainer}>
                    <button onClick={toggleSortMenu} className={styles.sortButton}>
                        {sortLabel}
                        <img
                            src="/images/sorter/swap_vert.png"
                            alt="Sort Icon"
                            className={styles.sortIcon}
                        />
                    </button>

                    {showSortMenu && (
                        <div className={styles.sortMenu}>
                            {sortingOptions.map((option) => (
                                <label className={styles.sortOption} key={option.value}>
                                    <input
                                        type="radio"
                                        value={option.value}
                                        checked={sortOption === option.value}
                                        onChange={() => handleSortChange(option.value)}
                                    />
                                    {option.label}
                                </label>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        );
    }
);

SortMenu.displayName = 'SortMenu';

export default SortMenu;
