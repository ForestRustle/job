import React, { useCallback, memo, useState, useEffect } from 'react';
import styles from '../Sorter.module.scss';

const ExperienceFilter = memo(({ selectedFilters, setSelectedFilters, applyFilter }) => {
    // Локальное состояние для полей ввода
    const [localExperienceFrom, setLocalExperienceFrom] = useState(
        selectedFilters.experienceFrom || ''
    );
    const [localExperienceTo, setLocalExperienceTo] = useState(selectedFilters.experienceTo || '');

    // Синхронизация локального состояния с глобальным
    useEffect(() => {
        setLocalExperienceFrom(selectedFilters.experienceFrom || '');
    }, [selectedFilters.experienceFrom]);

    useEffect(() => {
        setLocalExperienceTo(selectedFilters.experienceTo || '');
    }, [selectedFilters.experienceTo]);

    const handleExperienceFromChange = useCallback((e) => {
        const value = e.target.value;
        if (value === '' || (/^\d{1,2}$/.test(value) && +value >= 0 && +value <= 99)) {
            setLocalExperienceFrom(value);
        }
    }, []);

    const handleExperienceToChange = useCallback((e) => {
        const value = e.target.value;
        if (value === '' || (/^\d{1,2}$/.test(value) && +value >= 0 && +value <= 99)) {
            setLocalExperienceTo(value);
        }
    }, []);

    const handleApply = useCallback(() => {
        applyFilter(
            'experienceFrom',
            localExperienceFrom !== '' ? parseInt(localExperienceFrom, 10) : null
        );
        applyFilter(
            'experienceTo',
            localExperienceTo !== '' ? parseInt(localExperienceTo, 10) : null
        );
    }, [applyFilter, localExperienceFrom, localExperienceTo]);

    const fromLabel = localExperienceFrom ? 'от' : 'от, лет';
    const toLabel = localExperienceTo ? 'до' : 'до, лет';

    return (
        <div className={styles.experienceFilter}>
            <div className={styles.inputsContainer}>
                <label className={styles.labelContentExp}>
                    <span className={styles.spanLabelExp}>{fromLabel}</span>
                    <input
                        type="text"
                        placeholder=""
                        value={localExperienceFrom}
                        onChange={handleExperienceFromChange}
                        maxLength={2}
                    />
                </label>
                <label className={styles.labelContentExp}>
                    <span className={styles.spanLabelExp}>{toLabel}</span>
                    <input
                        type="text"
                        placeholder=""
                        value={localExperienceTo}
                        onChange={handleExperienceToChange}
                        maxLength={2}
                    />
                </label>
            </div>
            <button onClick={handleApply} className={styles.applyButtonExp}>
                Применить
            </button>
        </div>
    );
});

ExperienceFilter.displayName = 'ExperienceFilter';

export default ExperienceFilter;
