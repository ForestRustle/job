'use client'

import { getResumeDetailById } from '@/store/API/resumeSlice';
import styles from './ApplicantCard.module.scss';
import { useDispatch, useSelector } from 'react-redux';

const ApplicantCard = () => {
   const dispatch = useDispatch();
   // берём моковые данные id резюме, для примера, позже будет передаваться через пропс
   const id = 28;

   // Получаем данные с бэка
   dispatch(getResumeDetailById(id));
   const data = useSelector((state) => state.resume.resume);

   // Назначаем функции для рассчёта возраста и опыта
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
   let expYears = Number(getExpPeriod(data.experience[0].start_year, data.experience[0].end_year));
   let expMonths = Number(getExpPeriod(data.experience[0].start_month, data.experience[0].end_month));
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
   let currentExpMonth = calcExp(expYears, expMonths)[1] + " " + getMonthString(calcExp(expYears, expMonths)[1]);
   const expString = `${currentExpYear} ${currentExpMonth}`;
   const ageString = `${userAge} ${getYearString(userAge)}`;
   
   return (
      <div className={styles.card}>
         <div className={styles.card__header}>
            <div className={styles.card__header__logo}>
               <img className={styles.card__header__logo__img} href={`${data.photo}`} alt="avatar"/>
               <p className={styles.card__header__logo__title}>{data.first_name}  {data.last_name}</p>
            </div>
            <p className={styles.card__header__age}>{ageString}</p>
         </div>
         <h3 className={styles.card__title}>{data.job_title}</h3>
         <div className={styles.card__data}>
            <div className={styles.card__data__city}>
               <img className={styles.card__data__img} src="/images/card/location.svg" alt="location"/>
               <p className={styles.card__data__title}>{data.city}{data.remote_is_available ? ", можно удалённо" : ""}</p>
            </div>
            <div className={styles.card__data__exp}>
               <img className={styles.card__data__img} src="/images/card/experience.svg" alt="experience"/>
               <p className={styles.card__data__title}>{data.no_experience? "нет опыта" : expString}</p>
            </div>
         </div>
         <h2 className={styles.card__salary}>{data.salary? `${data.salary} ₽` : "оплата по договоренности, ₽"}</h2>
      </div>
   )
}

export default ApplicantCard;