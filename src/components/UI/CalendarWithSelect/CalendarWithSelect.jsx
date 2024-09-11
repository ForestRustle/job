import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DatePicker from 'react-datepicker';
import ru from 'date-fns/locale/ru';
import './CalendarWithSelect.scss';
import { setDate } from '@/store/calendarSlice';

const CalendarWithSelect = () => {
  const storeDate = useSelector((state) => {
    const dateString = state.calendar.date;
    return dateString ? new Date(dateString) : null;
  });

  const [currentYear, setCurrentYear] = useState(
    storeDate === null ? new Date().getFullYear() : storeDate.getFullYear()
  );
  const [currentMonth, setCurrentMonth] = useState(
    storeDate === null ? new Date().getMonth() : storeDate.getMonth()
  );
  useEffect(() => {
    setCurrentMonth(
      storeDate === null ? new Date().getMonth() : storeDate.getMonth()
    );
    setCurrentYear(
      storeDate === null ? new Date().getFullYear() : storeDate.getFullYear()
    );
  }, [storeDate]);
  const years = [];
  for (
    let i = new Date().getFullYear();
    i !== new Date().getFullYear() - 100;
    i--
  ) {
    years.push(i);
  }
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
    'Ноябрь',
    'Декабрь',
  ];
  const [selectedDate, setSelectedDate] = useState(new Date());
  const dispatch = useDispatch();

  const handleDateChange = (date) => {
    setSelectedDate(date);
    dispatch(setDate(date.toISOString()));
  };

  const handleMonthChange = (e) => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(parseInt(e.target.value));
    setSelectedDate(newDate);
    dispatch(setDate(newDate));
  };

  const handleYearChange = (e) => {
    const newDate = new Date(selectedDate);
    newDate.setFullYear(parseInt(e.target.value));
    setSelectedDate(newDate);
    dispatch(setDate(newDate));
  };

  return (
    <div className="customcalendar">
      <div className="customcalendar__selectbox">
        <select className="customcalendar__select" onChange={handleMonthChange}>
          {months.map((month, index) =>
            currentMonth === index ? (
              <option
                className="customcalendar__item"
                key={index}
                index={index}
                value={index}
                selected
              >
                {month}
              </option>
            ) : (
              <option
                className="customcalendar__item"
                key={index}
                index={index}
                value={index}
              >
                {month}
              </option>
            )
          )}
        </select>
        <select className="customcalendar__select" onChange={handleYearChange}>
          {years.map((year, index) => (
            <option
              className="customcalendar__item"
              key={index}
              index={index}
              value={year}
            >
              {year}
            </option>
          ))}
        </select>
      </div>
      <DatePicker
        selected={selectedDate}
        onChange={handleDateChange}
        locale={ru}
        inline
        dateFormat="dd.MM.yyyy"
      />
    </div>
  );
};

export default CalendarWithSelect;
