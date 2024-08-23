'use client';
import React, { useState, useRef, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import FormCheckbox from '../FormCheckbox/FormCheckbox';
import styles from './FormDate.module.scss';

function FormDate({
    label,
    nameRadio,
    valueFirst,
    valueSecond,
    idFirst,
    idSecond,
    labelFirst,
    labelSecond,
}) {
    const [date, setDate] = useState({ day: '', month: '', year: '' });
    const [selectedDate, setSelectedDate] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const calendarRef = useRef(null);
    const calendarBtnRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                calendarRef.current &&
                !calendarRef.current.contains(event.target) &&
                calendarBtnRef.current &&
                !calendarBtnRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (date.day && date.month && date.year) {
            const newDate = new Date(date.year, date.month - 1, date.day);
            if (newDate.toString() !== 'Invalid Date') {
                setSelectedDate(newDate);
            }
        }
    }, [date]);

    const handleDateChange = (date) => {
        setSelectedDate(date);
        setDate({
            day: date.getDate().toString().padStart(2, '0'),
            month: (date.getMonth() + 1).toString().padStart(2, '0'),
            year: date.getFullYear().toString(),
        });
        setIsOpen(false);
    };

    const handleInputChange = (field) => (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (field === 'day') {
            value = value.slice(0, 2);
            if (parseInt(value) > 31) value = '31';
        } else if (field === 'month') {
            value = value.slice(0, 2);
            if (parseInt(value) > 12) value = '12';
        } else if (field === 'year') {
            value = value.slice(0, 4);
        }
        setDate((prevDate) => ({ ...prevDate, [field]: value }));
    };

    const handleCalendarBtnClick = (e) => {
        e.preventDefault();
        setIsOpen(!isOpen);
    };

    return (
        <div className={styles.container}>
            <label className={styles.container__title}>{label}</label>
            <div className={styles.dateInputContainer}>
                <input
                    type="text"
                    value={date.day}
                    onChange={handleInputChange('day')}
                    className={`${styles.dateInput} ${styles.day}`}
                    placeholder="ДД"
                    maxLength="2"
                />
                <input
                    type="text"
                    value={date.month}
                    onChange={handleInputChange('month')}
                    className={`${styles.dateInput} ${styles.month}`}
                    placeholder="ММ"
                    maxLength="2"
                />
                <input
                    type="text"
                    value={date.year}
                    onChange={handleInputChange('year')}
                    className={`${styles.dateInput} ${styles.year}`}
                    placeholder="ГГГГ"
                    maxLength="4"
                />
                <button
                    ref={calendarBtnRef}
                    onClick={handleCalendarBtnClick}
                    className={`${styles.calendarBtn}`}
                >
                    <img src="/images/form/calendar.svg" alt="Calendar" />
                </button>
                {isOpen && (
                    <div ref={calendarRef} className={styles.calendarWrapper}>
                        <DatePicker
                            selected={selectedDate}
                            onChange={handleDateChange}
                            inline
                            dateFormat="dd.MM.yyyy"
                        />
                    </div>
                )}
            </div>
            <FormCheckbox
                array={['Показывать только год рождения']}
                nameCheckbox="birthYear"
                id="birthYear"
            />
        </div>
    );
}

export default FormDate;
