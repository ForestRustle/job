import React, { useCallback, memo, useState, useEffect } from 'react';
import styles from '../Sorter.module.scss';
import { formatSalary } from '@/utils/sorterUtils';

const SalaryFilter = memo(({ selectedFilters, applyFilter }) => {
    // Локальное состояние для поля ввода
    const [localSalary, setLocalSalary] = useState(selectedFilters.salary_from || '');

    // Синхронизация локального состояния с глобальным при изменении selectedFilters
    useEffect(() => {
        setLocalSalary(selectedFilters.salary_from || '');
    }, [selectedFilters.salary_from]);

    const handleSalaryChange = useCallback((e) => {
        const formattedValue = formatSalary(e.target.value);
        setLocalSalary(formattedValue);
    }, []);

    const handleApply = useCallback(() => {
        // Применяем фильтр с локальным значением (убираем пробелы для отправки)
        const cleanSalary = localSalary.replace(/\s/g, '');
        applyFilter('salary_from', cleanSalary);
    }, [applyFilter, localSalary]);

    const labelText = localSalary ? 'от' : 'от, ₽';

    return (
        <div className={styles.salaryFilter}>
            <label className={styles.inputContainer}>
                {labelText}
                <input
                    type="text"
                    value={localSalary}
                    onChange={handleSalaryChange}
                    placeholder=""
                />
            </label>
            <button onClick={handleApply} className={styles.applyButtonSal}>
                Применить
            </button>
        </div>
    );
});

SalaryFilter.displayName = 'SalaryFilter';

export default SalaryFilter;
