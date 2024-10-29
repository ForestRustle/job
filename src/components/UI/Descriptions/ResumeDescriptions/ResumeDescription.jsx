'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './ResumeDescription.module.scss';
import { resumeData } from '@/components/Account/CompanyVacancies/MockData';

const ResumeDescription = () => {
   const getAge = (birthDate) => Math.floor((new Date() - new Date(birthDate).getTime()) / 3.15576e+10);
   const getExpPeriod = (start, end) => Math.floor(end - start);
   // Получаем данные с бэка (сейчас исп моковые)
   const data = resumeData[0];
   // const exp = '1-3 года';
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
            <button className={styles.card__info__btn}>Пригласить</button>
         </div>
      </div>

      <div className={styles.card__description}>
         
         <p className={styles.card__description__info}>
            {/* {data.description} */}
            Мы ИТ-компания Экосистемы Сбера и работаем под брендом СберАналитика.
         СберАналитика – это аналитическая платформа, продукты которой помогают нашим клиентам открывать и развивать бизнес, изучать конкурентов, управлять рисками и оценивать аудиторию.
         На данный момент у нас открыта вакансия аналитик данных в команду, которая занимается страховыми и корпоративными продуктами. Продукт - витрины данных по продуктам управления благосостоянием</p>
         <div className={styles.smallBox}>
            <div className={styles.smallBox__header }>
               <h2 className={styles.smallBox__header__title}>График и формат</h2>
               <span className={styles.smallBox__header__period}></span>
            </div>
            <div className={styles.smallBox__content}>
               <div className={styles.smallBox__content__str}>
                  <p className={styles.smallBox__content__str__title}>график</p>
                  <p className={styles.smallBox__content__str__data}>{data.work_schedule}</p>
               </div>
               <div className={styles.smallBox__content__str}>
                  <p className={styles.smallBox__content__str__title}>формат</p>
                  <p className={styles.smallBox__content__str__data}>{data.work_format}</p>
               </div>
            </div>
         </div>
         <div className={styles.smallBox}>
            <div className={styles.smallBox__header }>
               <h2 className={styles.smallBox__header__title }>Требования</h2>
               <span className={styles.smallBox__header__period}></span>
            </div>
            <div className={styles.smallBox__content}>
               {/* {data.qualification_requirements} */}
               <p className={styles.smallBox__content__str}>— Аналитический склад ума;</p>
               <p className={styles.smallBox__content__str}> — Основной стек: SQL, Hadoop/Spark/Hive, Confluence, JIRA, Другие СУБД</p>
            </div>
         </div>
         <div className={styles.bigBox}>
            <div className={styles.bigBox__header}>
               <h2 className={styles.bigBox__header__title}>Обязанности</h2>
               <span className={styles.bigBox__header__period}></span>
            </div>
            {/* {data.responsibilities} */}
            <div className={styles.bigBox__content}>
            — Работа с входящими бизнес-требованиями;<br></br>
            — Поиск и профилирование источников данных;<br></br>
            — Разработка прототипа витрины данных;<br></br>
            — Оформление требований для разработки;<br></br>
            — Тестирование разработанного функционала;<br></br>
            — Формирование требований к качеству данных;<br></br>
            — Выполнение функций 3ЛС по инцидентам<br></br>
            </div>
         </div>
         <div className={styles.bigBox}>
            <div className={styles.bigBox__header}>
               <h2 className={styles.bigBox__header__title}>Условия</h2>
               <span className={styles.bigBox__header__period}></span>
            </div>
            {/* {data.conditions} */}
            <div className={styles.bigBox__content}>
               — Оформление в штат по ТК РФ;<br></br>
               — Годовой бонус по результатам работы;<br></br>
               — Офис Поклонная ул., 3, корпус А, БЦ «Poklonka Place»;<br></br>
               — Скидки от участников и партнеров Экосистемы;<br></br>
               — Интересные, сложные, амбициозные задачи<br></br>
            </div>
         </div>
      </div>
   </div>
      
};

export default ResumeDescription;