'use client';
import React, { useState, useRef, useEffect } from 'react';
import styles from './FormDate.module.scss';
import CalendarWithSelect from '../../CalendarWithSelect/CalendarWithSelect';
import { useDispatch, useSelector } from 'react-redux';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import {
    showCalendar,
    hideCalendar,
    setDate,
    setMonth,
    setDay,
    setYear,
    setDateStringDoc,
} from '@/store/calendarSlice';

function FormDate({ label, className, onChange, errorDate }) {
    const dispatch = useDispatch();
    const calendarRef = useRef(null);
    const { isMobile } = useResponsiveLayout();
    const storeDateObject = useSelector((state) => {
        return state.calendar.dateObject;
    });

    const [errorStyle, setErrorStyle] = useState('');
    const [localDate, setLocalDate] = useState({
        day: storeDateObject.day || '',
        month: storeDateObject.month || '',
        year: storeDateObject.year || '',
    });
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setLocalDate((prevDate) => ({
            day: storeDateObject.day || '',
            month: storeDateObject.month || '',
            year: storeDateObject.year || '',
        }));
    }, [storeDateObject]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (calendarRef.current && !calendarRef.current.contains(event.target)) {
                setIsOpen(false);
                dispatch(hideCalendar());
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleCalendarBtnClick = (e) => {
        e.preventDefault();
        setIsOpen(!isOpen);
    };

    const handleCalendarBtnClickAll = (e) => {
        e.preventDefault();
        // dispatch(showCalendar());
        isMobile ? setIsOpen(!isOpen) : dispatch(showCalendar());
    };

    const handleInputChange = (field) => (e) => {
        // onChange();
        let value = e.target.value.replace(/\D/g, '');
        if (field === 'day') {
            setLocalDate((prev) => ({ ...prev, day: value }));
        }
        if (field === 'month') {
            setLocalDate((prev) => ({ ...prev, month: value }));
        }
        if (field === 'year') {
            setLocalDate((prev) => ({ ...prev, year: value }));
        }
        // const today = new Date();
        // const currentYear = today.getFullYear();
        // const currentMonth = today.getMonth() + 1;
        // const currentDay = today.getDate();
        // let day = parseInt(localDate.day) || 0;
        // let month = parseInt(localDate.month) || 0;
        // let year = parseInt(localDate.year) || 0;
        // if (field === 'day') {
        //   value = value.slice(0, 2);
        //   if (value === '00' || value === '0') {
        //       value = '01';
        //   }
        //   if (parseInt(value) > 31) value = '31';
        //   day = parseInt(value) || 0;
        // } else if (field === 'month') {
        //   value = value.slice(0, 2);
        //    if (value === '00' || value === '0') {
        //       value = '01';
        //   }
        //   if (parseInt(value) > 12) value = '12';
        //   if (year === currentYear && parseInt(value)> currentMonth){
        //     value = currentMonth.toString();
        //   }
        //     month = parseInt(value) || 0;
        //   } else if (field === 'year') {
        //     value = value.slice(0, 4);
        //     if (parseInt(value) > currentYear) {
        //       value = currentYear.toString();
        //     }
        //     year = parseInt(value) || 0;
        //   }
        //   if (year === currentYear && month === currentMonth && day > currentDay){
        //     day = currentDay;
        //   }
        //   setLocalDate({ day: value, month: value, year: value, });
    };

    useEffect(() => {
        dispatch(setDay(localDate.day));
        dispatch(setMonth(localDate.month));
        dispatch(setYear(localDate.year));
        if (
            parseInt(localDate.day) > 0 &&
            parseInt(localDate.month) > 0 &&
            parseInt(localDate.year) > 0
        ) {
            if (localDate.year.length === 4) {
                //   setErrorStyle(styles.error);
                // } else {
                setErrorStyle('');
                const newDate = new Date(
                    Date.UTC(localDate.year, parseInt(localDate.month) - 1, localDate.day)
                );
                if (newDate.toString() !== 'Invalid Date') {
                    const formattedDate = newDate.toISOString().split('T')[0];
                    dispatch(setDate(formattedDate));
                    dispatch(
                        setDateStringDoc(`${localDate.day}.${localDate.month}.${localDate.year}`)
                    );
                }
            }
        }
    }, [localDate]);

    return (
        <div className={styles.container}>
            {label ? <label className={styles.container__title}>{label}</label> : null}
            <div className={styles.dateInputContainer}>
                <input
                    type="text"
                    value={localDate.day}
                    onChange={handleInputChange('day')}
                    onBlur={() => {
                        setLocalDate((prev) => ({
                            ...prev,
                            day: prev.day ? prev.day.padStart(2, '0') : '',
                            month: prev.month ? prev.month.padStart(2, '0') : '',
                        }));
                    }}
                    className={`${styles.dateInput} ${styles.day}  
          //// ${className} 
          ${
              errorDate.day === 'errorDay' ? styles.error : null
              // errorDate === 'errorDay' ? className : null
          }`}
                    onClick={handleCalendarBtnClick}
                    placeholder="ДД"
                    maxLength="2"
                />
                <input
                    type="text"
                    value={localDate.month}
                    onChange={handleInputChange('month')}
                    onBlur={() => {
                        setLocalDate((prev) => ({
                            ...prev,
                            day: prev.day ? prev.day.padStart(2, '0') : '',
                            month: prev.month ? prev.month.padStart(2, '0') : '',
                        }));
                    }}
                    className={`${styles.dateInput} ${styles.month}  
          ///// ${className} 
          ${
              errorDate.month === 'errorMonth' ? styles.error : null
              // errorDate === 'errorMonth' ? className : null
          }`}
                    onClick={handleCalendarBtnClick}
                    placeholder="ММ"
                    maxLength="2"
                />
                <input
                    type="text"
                    value={localDate.year}
                    onChange={handleInputChange('year')}
                    onBlur={() => {
                        setLocalDate((prev) => ({
                            ...prev,
                            day: prev.day ? prev.day.padStart(2, '0') : '',
                            month: prev.month ? prev.month.padStart(2, '0') : '',
                        }));
                    }}
                    className={`${styles.dateInput} ${styles.year} 
            // //${className}  
          ${
              errorDate.year === 'errorYear' ? styles.error : null
              // errorDate === 'errorYear' ? className : null
          }`}
                    onClick={handleCalendarBtnClick}
                    placeholder="ГГГГ"
                    maxLength="4"
                />
                <button onClick={handleCalendarBtnClickAll} className={`${styles.calendarBtn}`}>
                    <img src="/images/form/calendar.svg" alt="Calendar" />
                </button>
                {isOpen && (
                    <div ref={calendarRef} className={`${styles.calendarWrapper}`}>
                        <CalendarWithSelect />
                    </div>
                )}
            </div>
        </div>
    );
}

export default FormDate;
