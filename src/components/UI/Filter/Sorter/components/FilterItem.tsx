import React, { useMemo, useCallback, memo } from 'react';
import styles from '../Sorter.module.scss';
import SalaryFilter from './SalaryFilter';
import ExperienceFilter from './ExperienceFilter';
import CheckboxFilter from './CheckboxFilter';
import { formatOptions, scheduleOptions, educationOptions } from '@/constants/sorterConstants';

const FilterItem = memo(
    ({
        filter,
        filterRef,
        selectedFilters,
        setSelectedFilters,
        showFilter,
        toggleFilter,
        applyFilter,
        isFilterActive,
        getFilterLabel,
    }) => {
        const handleToggleFilter = useCallback(() => {
            toggleFilter(filter);
        }, [toggleFilter, filter]);

        const isActive = useMemo(() => isFilterActive(filter), [isFilterActive, filter]);
        const label = useMemo(() => getFilterLabel(filter), [getFilterLabel, filter]);
        const isOpen = showFilter === filter;

        const renderFilterContent = useMemo(() => {
            switch (filter) {
                case 'Зарплата':
                    return (
                        <SalaryFilter selectedFilters={selectedFilters} applyFilter={applyFilter} />
                    );
                case 'Опыт':
                    return (
                        <ExperienceFilter
                            selectedFilters={selectedFilters}
                            setSelectedFilters={setSelectedFilters}
                            applyFilter={applyFilter}
                        />
                    );
                case 'Формат':
                    return (
                        <CheckboxFilter
                            options={formatOptions}
                            selectedFilters={selectedFilters}
                            setSelectedFilters={setSelectedFilters}
                            filterKey="format"
                        />
                    );
                case 'График':
                    return (
                        <CheckboxFilter
                            options={scheduleOptions}
                            selectedFilters={selectedFilters}
                            setSelectedFilters={setSelectedFilters}
                            filterKey="schedule"
                        />
                    );
                case 'Образование':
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
        }, [filter, selectedFilters, setSelectedFilters, applyFilter]);

        const isInputFilter = filter === 'Зарплата' || filter === 'Опыт';
        const isCheckboxFilter =
            filter === 'Формат' || filter === 'График' || filter === 'Образование';

        return (
            <div className={styles.filterItem} ref={filterRef}>
                <button
                    onClick={handleToggleFilter}
                    className={`${styles.filterButton} ${isActive ? styles.active : ''}`}
                >
                    {label}
                </button>
                {isOpen && (
                    <>
                        <div className={styles.dropdown} onClick={(e) => e.stopPropagation()}>
                            {isInputFilter && renderFilterContent}
                        </div>
                        <div
                            className={styles.dropdown + ' ' + styles.dropdownSelect}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {isCheckboxFilter && renderFilterContent}
                        </div>
                    </>
                )}
            </div>
        );
    }
);

FilterItem.displayName = 'FilterItem';

export default FilterItem;
