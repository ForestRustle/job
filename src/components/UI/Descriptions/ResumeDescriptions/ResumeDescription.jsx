'use client';

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './ResumeDescription.module.scss';
import { resumeData } from '@/components/Account/CompanyVacancies/MockData';
import ResponseModalForEmployer from '@/components/Response/ResponseModalForEmployer/ResponseModalForEmployer';

const ResumeDescription = () => {
   const [showResponseModalAccount, setShowResponseModalAccount] = useState(false);

   // Получаем данные с бэка (сейчас исп моковые)
   // const data = resumeData[0];
   const data = useSelector((state) => state.resume.resume);

   const getAge = (birthDate) => Math.floor((new Date() - new Date(birthDate).getTime()) / 3.15576e+10);
   const getExpPeriod = (start, end) => Math.floor(end - start);

   //Высчитываем возраст соискателя на сегодняшний день
   const userAge = Number(getAge(data.birth_date));
   // Назначаем функции для склонения слов год и месяц в отображении опыта работы
   const getYearString = (x) => {
      const count = x 
      let result = "";

      if(count >= 10 && count <= 20) {
         result = "лет";
         return result
      }else {
         const count = x % 10;
         result = "";
         if(count === 1) result = "год";
         else {
            if(count > 1 && count <= 4) result = "года";
            else result = "лет";
         }
      return result
   };
      }
      
   const getMonthString = (x) => {
      const count = x % 10;
      let result = "";
      if(count === 1) result = "месяц";
      else {
         if(count > 1 && count <= 4) result = "месяца";
         else result = "месяцев";
      }
      return result
   };

   // Получаем года и месяцы опыта с округлением в меньшую сторону(в том числе отрицательные значения)
   let expYears = Number(getExpPeriod(data.experience.start_year, data.experience.end_year));
   let expMonths = Number(getExpPeriod(data.experience.start_mont, data.experience.end_month));
   // Высчитываем опыт
   const calcExp = (expYears, expMonths) => {
      if(expMonths <= 0) {
         expYears --;
         expMonths = 12 + expMonths;
         if(expMonths === 12) {
            expYears ++;
            expMonths = 0;
            return [expYears, expMonths]
         }
         return [expYears, expMonths];
      }
      else return [expYears, expMonths];
   }
   //Создаём валидные строки для отображения возраста и опыта
   let currentExpYear = calcExp(expYears, expMonths)[0] + " " + getYearString(calcExp(expYears, expMonths)[0]);
   let currentExpMonth = calcExp(expYears, expMonths)[1] + " " + getMonthString(expMonths);
   const exp = `${currentExpYear} ${currentExpMonth}`;
   const ageString = `${userAge} ${getYearString(userAge)}`;

   return <div className={styles.card}>
      <div className={styles.card__info}>
         <img className={styles.card__info__img} src={`${data.photo}`} alt='avatar' />
         <div className={styles.card__info__data}>
            <div className={styles.head}>
               <div className={styles.head__title}>
                  <p className={styles.head__title__name}>{data.first_name} {data.last_name}</p>
                  <p className={styles.head__title__position}>{data.job_title}</p>
               </div>
               <div className={styles.head__extra}>
                  <p className={styles.head__extra__txt}>{data.city}, {ageString}</p>
                  <p className={styles.head__extra__txt}>Опыт работы: {exp}</p>
               </div>
            </div>
            <button className={styles.card__info__btn} onClick={() => setShowResponseModalAccount(true)}>Пригласить</button>
            {showResponseModalAccount && (
               <ResponseModalForEmployer
                  onClose={() => setShowResponseModalAccount(false)}
               />
            )}
         </div>
      </div>

      <div className={styles.card__description}>
         <div className={styles.smallBox}>
            <div className={styles.smallBox__header }>
               <h2 className={styles.smallBox__header__title}>График и формат</h2>
               <span className={styles.smallBox__header__period}></span>
            </div>
            <div className={styles.smallBox__content}>
               <div className={styles.smallBox__content__str}>
                  <p className={styles.smallBox__content__str__title}>график</p>
                  <p className={styles.smallBox__content__str__data}>Любой, кроме вахты</p>
               </div>
               <div className={styles.smallBox__content__str}>
                  <p className={styles.smallBox__content__str__title}>формат</p>
                  <p className={styles.smallBox__content__str__data}>Полная, частичная занятость</p>
               </div>
            </div>
         </div>
         <div className={styles.smallBox}>
            <div className={styles.smallBox__header }>
               <h2 className={styles.smallBox__header__title }>Опыт работы</h2>
               <span className={styles.smallBox__header__period}></span>
            </div>
            <div className={styles.smallBox__content}>
            <div className={styles.smallBox__content__str}>
                  <p className={styles.smallBox__content__str__title}>январь 2024 - настоящее время</p>
                  <div className={styles.exp}>
                     <div className={styles.exp__header}>
                        <p className={styles.exp__title}>Экосистема Альфа</p>
                        <p className={styles.exp__txt}>UI/UX дизайнер</p>
                     </div>
                     <div className={styles.exp__main}>
                        <p className={styles.exp__main__title}>Обязанности</p>
                        <p className={styles.exp__main__txt}>Разработка сервиса по поиску работы.
                        Работа в коллективе из четырех дизайнеров, создание сайта с нуля по ТЗ заказчика</p>
                     </div>
                     <div className={styles.exp__main}>
                        <p className={styles.exp__main__title}>Достижения</p>
                        <p className={styles.exp__main__txt}>На основе исследований собран элементарный прототип
                        Дизайн передан разработчикам</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
       {/* <button onClick={() => setShowResponseModalAccount(true)}>
          SearchResume
        </button>
        {showResponseModalAccount && (
          <ResponseModalForAccount
            onClose={() => setShowResponseModalAccount(false)}
          />
        )} */}
   </div>
      
};

export default ResumeDescription;