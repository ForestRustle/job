'use client';
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import styles from './Sorter.module.scss';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import SorterForMobile from '@/components/UI/Filter/SorterForMobile/SorterForMobile';

// Импорты из новых файлов
import { getDeclension, showExperience } from '@/utils/sorterUtils';

import { vacancyFilters, resumeFilters } from '@/constants/sorterConstants';

// Импорт хуков
import { useSorter } from '@/hooks/useSorter';
import { useFilterSync } from '@/hooks/useFilterSync';

// Импорт компонентов
import FilterItem from './components/FilterItem';
import SortMenu from './components/SortMenu';

const Sorter = (props) => {
    // Использование хука для основной логики
    const {
        forVacancy,
        forResume,
        vacancies,
        resumes,
        sortOption,
        selectedFilters,
        setSelectedFilters,
        showFilter,
        setShowFilter,
        showSortMenu,
        setShowSortMenu,
        handleSort,
        toggleFilter,
        toggleSortMenu,
        applyFilter,
        clearFilters,
    } = useSorter();

    // Использование хука для синхронизации UI
    const { filterRefs, sortMenuRef } = useFilterSync(
        showFilter,
        setShowFilter,
        showSortMenu,
        setShowSortMenu
    );

    const [count, setCount] = useState(forVacancy ? vacancies.length : resumes.length);

    // Обновление счетчика при изменении данных
    useEffect(() => {
        if (forVacancy) {
            setCount(vacancies.length);
        }
        if (forResume) {
            setCount(resumes.length);
        }
    }, [vacancies, resumes, forVacancy, forResume]);

    // Настройки фильтров в зависимости от типа страницы
    const filters = useMemo(() => (forResume ? resumeFilters : vacancyFilters), [forResume]);

    // Обновление списка фильтров в Ref при изменении количества фильтров
    useEffect(() => {
        if (filterRefs.current.length !== filters.length) {
            filterRefs.current = filters.map(() => React.createRef());
        }
    }, [filters, filterRefs]);

    // Получение подписи для фильтра
    const getFilterLabel = useCallback(
        (filter) => {
            switch (filter) {
                case 'Зарплата':
                    return selectedFilters.salary_from
                        ? `от ${selectedFilters.salary_from}`
                        : filter;
                case 'Опыт':
                    if (selectedFilters.experienceFrom || selectedFilters.experienceTo) {
                        return showExperience(
                            selectedFilters.experienceFrom,
                            selectedFilters.experienceTo,
                            false
                        );
                    }
                    return filter;
                case 'Формат':
                case 'График':
                case 'Образование':
                    return filter;
                default:
                    return filter;
            }
        },
        [selectedFilters.salary_from, selectedFilters.experienceFrom, selectedFilters.experienceTo]
    );

    // Проверка активности фильтра
    const isFilterActive = useCallback(
        (filter) => {
            switch (filter) {
                case 'Зарплата':
                    return !!selectedFilters.salary_from;
                case 'Опыт':
                    return !!selectedFilters.experienceFrom || !!selectedFilters.experienceTo;
                case 'Формат':
                    return (
                        Array.isArray(selectedFilters.format) && selectedFilters.format.length > 0
                    );
                case 'График':
                    return (
                        Array.isArray(selectedFilters.schedule) &&
                        selectedFilters.schedule.length > 0
                    );
                case 'Образование':
                    return (
                        Array.isArray(selectedFilters.education) &&
                        selectedFilters.education.length > 0
                    );
                default:
                    return false;
            }
        },
        [selectedFilters]
    );

    const getSortLabel = useCallback(() => {
        return 'Сортировка';
    }, []);

    // Проверка наличия активных фильтров
    const hasActiveFilters = useMemo(
        () =>
            Object.keys(selectedFilters).some((key) =>
                Array.isArray(selectedFilters[key])
                    ? selectedFilters[key].length > 0
                    : !!selectedFilters[key]
            ),
        [selectedFilters]
    );

    // Подсчет элементов
    const countText = useMemo(
        () => `Найдено ${getDeclension(count, forVacancy)}`,
        [count, forVacancy]
    );

    const { isMobile } = useResponsiveLayout();

    // Рендер мобильной версии
    if (isMobile) {
        return (
            <SorterForMobile
                {...props}
                count={count}
                sortOption={sortOption}
                handleSort={handleSort}
            />
        );
    }

    // Рендер десктопной версии
    return (
        <div className={styles.sorter}>
            <div className={styles.sorterContent}>
                <div className={styles.leftSection}>
                    <div className={styles.count}>{countText}</div>
                </div>

                <div className={styles.divider}></div>

                <div className={styles.centerSection}>
                    <div className={styles.filterOptions}>
                        {filters.map((filter, index) => (
                            <FilterItem
                                key={filter}
                                filter={filter}
                                index={index}
                                filterRef={filterRefs.current[index]}
                                selectedFilters={selectedFilters}
                                setSelectedFilters={setSelectedFilters}
                                showFilter={showFilter}
                                toggleFilter={toggleFilter}
                                applyFilter={applyFilter}
                                isFilterActive={isFilterActive}
                                getFilterLabel={getFilterLabel}
                            />
                        ))}

                        {hasActiveFilters && (
                            <button onClick={clearFilters} className={styles.clearFilters}>
                                Сбросить фильтры
                            </button>
                        )}
                    </div>
                </div>

                <SortMenu
                    forResume={forResume}
                    sortOption={sortOption}
                    handleSort={handleSort}
                    showSortMenu={showSortMenu}
                    toggleSortMenu={toggleSortMenu}
                    getSortLabel={getSortLabel}
                    sortMenuRef={sortMenuRef}
                />
            </div>
        </div>
    );
};

export default Sorter;
