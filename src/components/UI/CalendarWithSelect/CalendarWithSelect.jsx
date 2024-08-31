import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import ru from 'date-fns/locale/ru';
import './CalendarWithSelect.scss';

const CalendarWithSelect = () => {
  const endYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();
  const years = [];
  for (let i = endYear; i !== endYear - 100; i--) {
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

  const handleMonthChange = (e) => {
    const newDate = new Date(selectedDate);
    console.log(newDate);
    newDate.setMonth(parseInt(e.target.value));
    console.log(newDate);
    setSelectedDate(newDate);
  };

  const handleYearChange = (e) => {
    const newDate = new Date(selectedDate);
    newDate.setFullYear(parseInt(e.target.value));
    setSelectedDate(newDate);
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
        onChange={(date) => setSelectedDate(date)}
        locale={ru}
        inline
        dateFormat="dd.MM.yyyy"
      />
    </div>
  );
};

export default CalendarWithSelect;

// return (
//   <div className="customcalendar}>
//     <div className="customcalendar__selectbox}>
//       <select
//         className="customcalendar__select}
//         onChange={handleMonthChange}
//       >
//         {months.map((month, index) =>
//           currentMonth === index ? (
//             <option
//               className="customcalendar__item}
//               key={index}
//               index={index}
//               value={index}
//               selected
//             >
//               {month}
//             </option>
//           ) : (
//             <option
//               className="customcalendar__item}
//               key={index}
//               index={index}
//               value={index}
//             >
//               {month}
//             </option>
//           )
//         )}
//       </select>
//       <select
//         className="customcalendar__select}
//         onChange={handleYearChange}
//       >
//         {years.map((year, index) => (
//           <option
//             className="customcalendar__item}
//             key={index}
//             index={index}
//             value={year}
//           >
//             {year}
//           </option>
//         ))}
//       </select>
//     </div>
//     <DatePicker
//       selected={selectedDate}
//       onChange={(date) => setSelectedDate(date)}
//       locale={ru}
//       inline
//       dateFormat="dd.MM.yyyy"
//     />
//   </div>
// );
