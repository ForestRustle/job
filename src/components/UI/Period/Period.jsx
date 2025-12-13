'use client';
import { useState, useEffect} from 'react';
import { useSelector } from 'react-redux';
import styles from './Period.module.scss';
import FormSelect from '@/components/UI/Form/FormSelect/FormSelect';

function Period({
  disabled,
  disabledTime,
  onChange,
  value,
  periodErrors,
  setPeriodErrors,
}) {
  const startYear = new Date(1970, 0, 1).getFullYear();
  const endYear = new Date().getFullYear();
  const years = [];
  for (let i = endYear; i !== startYear - 1; i--) {
    years.push(i);
  }
  const birthDate = useSelector((state) => state.resumeData.page2.birthDate);

  const months = [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь',
  ];

  const [selectedStartMonth, setSelectedStartMonth] = useState(
    value?.start_month || ''
  );
  const [selectedStartYear, setSelectedStartYear] = useState(
    value?.start_year || ''
  );
  const [selectedEndMonth, setSelectedEndMonth] = useState(
    value?.end_month || ''
  );
  const [selectedEndYear, setSelectedEndYear] = useState(value?.end_year || '');

  // Синхронизируем внутреннее состояние с внешними изменениями value
  useEffect(() => {
    setSelectedStartMonth(value?.start_month || '');
    setSelectedStartYear(value?.start_year || '');
    setSelectedEndMonth(value?.end_month || '');
    setSelectedEndYear(value?.end_year || '');
  }, [value?.start_month, value?.start_year, value?.end_month, value?.end_year]);

  useEffect(() => {
    validateAndUpdatePeriod();
  }, [
    selectedStartMonth,
    selectedStartYear,
    selectedEndMonth,
    selectedEndYear,
    disabledTime,
  ]);

  const handleStartMonthChange = (selectedValue) => {
    setSelectedStartMonth(selectedValue);
    if (periodErrors.start_month) {
      setPeriodErrors((prev) => ({ ...prev, start_month: false }));
    }
  };

  const handleStartYearChange = (selectedValue) => {
    setSelectedStartYear(selectedValue);
    if (periodErrors.start_year) {
      setPeriodErrors((prev) => ({ ...prev, start_year: false }));
    }
  };

  const handleEndMonthChange = (selectedValue) => {
    setSelectedEndMonth(selectedValue);
    // Ошибки будут проверены в validateAndUpdatePeriod
  };

  const handleEndYearChange = (selectedValue) => {
    setSelectedEndYear(selectedValue);
    // Ошибки будут проверены в validateAndUpdatePeriod
  };

  const validateAndUpdatePeriod = () => {
    // const startDate =
    //   selectedStartYear === ''
    //     ? ''
    //     : new Date(selectedStartYear, months.indexOf(selectedStartMonth));
    // let endDate;
    //
    // if (disabledTime) {
    //   endDate = new Date();
    // } else if (selectedEndYear && selectedEndMonth) {
    //   endDate = new Date(selectedEndYear, months.indexOf(selectedEndMonth));
    //
    //   if (startDate && startDate > endDate) {
    //     if (setPeriodErrors) {
    //       setPeriodErrors((prev) => ({
    //         ...prev,
    //         end_month: true,
    //         end_year: true,
    //       }));
    //     }
    //     return;
    //   } else {
    //     if (setPeriodErrors) {
    //       setPeriodErrors((prev) => ({
    //         ...prev,
    //         end_month: false,
    //         end_year: false,
    //       }));
    //     }
    //   }
    // } else {
    //   if (setPeriodErrors) {
    //     setPeriodErrors((prev) => ({
    //       ...prev,
    //       end_month: false,
    //       end_year: false,
    //     }));
    //   }
    // }

    if (birthDate && startDate) {
      const birthDateObj = new Date(birthDate);
      if (birthDateObj > startDate) {
        setSelectedStartMonth('');
        setSelectedStartYear('');
        return alert(
          'Дата выхода на работу не может быть раньше даты рождения'
        );
      }
    }

    const newPeriodData = {
      start_month: selectedStartMonth,
      start_year: selectedStartYear,
      end_month: disabledTime ? '' : selectedEndMonth || '',
      end_year: disabledTime ? '' : selectedEndYear || '',
    };

    // Вызываем onChange только если данные действительно изменились
    const hasChanged = 
      newPeriodData.start_month !== (value?.start_month || '') ||
      newPeriodData.start_year !== (value?.start_year || '') ||
      newPeriodData.end_month !== (value?.end_month || '') ||
      newPeriodData.end_year !== (value?.end_year || '');
    
    if (hasChanged && onChange) {
      onChange(newPeriodData);
    }
  };
  return (
    <div className={styles.container}>
      <div className={styles.wrap}>
        <span className={styles.labelMobile}>с</span>
        <FormSelect
          label="Месяц"
          array={months}
          disabled={disabled}
          onChange={handleStartMonthChange}
          isNumber={true}
          value={selectedStartMonth}
          className={`${periodErrors.start_month ? styles.errorInput : ''}`}
        />
        <FormSelect
          label="Год"
          array={years}
          disabled={disabled}
          onChange={handleStartYearChange}
          value={selectedStartYear}
          className={`${periodErrors.start_year ? styles.errorInput : ''}`}
        />
      </div>
      <div className={`${styles.dash}`}> &#8212;</div>
      <div className={styles.wrap}>
        <span className={styles.labelMobile}>по</span>
        <FormSelect
          label="Месяц"
          array={months}
          disabled={disabled || disabledTime}
          onChange={handleEndMonthChange}
          value={selectedEndMonth}
          isNumber={true}
          className={`${periodErrors.end_month ? styles.errorInput : ''}`}
        />
        <FormSelect
          label="Год"
          array={years}
          disabled={disabled || disabledTime}
          onChange={handleEndYearChange}
          value={selectedEndYear}
          className={`${periodErrors.end_year ? styles.errorInput : ''}`}
        />
      </div>
    </div>
  );
}

export default Period;
