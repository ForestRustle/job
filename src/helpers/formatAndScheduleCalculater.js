import React from 'react';
import { formatOptions, scheduleOptions } from "@/constants/sorterConstants";

// Функция конвертации формата работы из массива чисел в массив строк
export const format = (arr) => {
   const newFormat = [];
   for (let i = 0; i < arr?.length; i++) {
     const index = Number(arr[i]) - 1; // Преобразуем из 1-based в 0-based индекс
     if (index >= 0 && index < formatOptions.length) {
       newFormat.push(formatOptions[index]);
     }
   }
   return newFormat.join(", ");
};

// Функция конвертации графика работы из массива чисел в массив строк
export const schedule = (arr) => {
   const newSchedule = [];
   for (let i = 0; i < arr?.length; i++) {
     const index = Number(arr[i]) - 1; // Преобразуем из 1-based в 0-based индекс
     if (index >= 0 && index < scheduleOptions.length) {
       newSchedule.push(scheduleOptions[index]);
     }
   }
   return newSchedule.join(", ");
};

 // Функция для отображения временного периода опыта строкой
export const expPeriodToString = (item, monthConvert) => {
  const monthStart =  monthConvert(item.start_month);
  const yearStart = item.start_year;
  const monthEnd = item.end_month === null ? '' : monthConvert(item.end_month);
  const yearEnd = item.end_year === null ? ' по настоящее время' : item.end_year;

  

  const result = (
    <>
      {monthStart + " " + yearStart + "-"}
      <br />
      {monthEnd + " " + yearEnd}
    </>
  );
  return result
};
// TODO: Доделать типизацию