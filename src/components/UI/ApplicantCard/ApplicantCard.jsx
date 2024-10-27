'use client'

import styles from './ApplicantCard.module.scss';
// import { useDispatch, useSelector } from 'react-redux';

const ApplicantCard = () => {
   // Назначаем функции для рассчёта возраста и опыта
   const getAge = (birthDate) => Math.floor((new Date() - new Date(birthDate).getTime()) / 3.15576e+10);
   const getExpPeriod = (start, end) => Math.floor(end - start);
   // Получаем данные с бэка (сейчас исп моковые)
   const data = {
      id: "123124234",
      first_name: "Алиса",
      last_name: "Алисова",	      
      email: "alisson@gmail.com",
      phone: "2323232",
      job_title: "Веб-дизайнер",
      experience: {
         id: "54656465",
         responsibility: [],
         achievements: [],
         start_mont: 4,
         start_year: 2019,
         end_month: 7,
         end_year: 2020,
         to_date: [],
         company_name: [],
         profession: [],
         resume: [],
      },
      salary: '',
      city: 'Москва',
      remote_is_available: false,
      birth_date: '1990-06-14',
      photo: '/images/chats/user.svg',
      no_experience: false,
   };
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
      
   // const getMonthString = (x) => {
   //    const count = x % 10;
   //    let result = "";
   //    if(count === 1) result = "месяц";
   //    else {
   //       if(count > 1 && count <= 4) result = "месяца";
   //       else result = "месяцев";
   //    }
   //    return result
   // };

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
   let currentExpMonth = calcExp(expYears, expMonths)[1] + " мес";
   const exp = `${currentExpYear} ${currentExpMonth}`;
   const ageString = `${userAge} ${getYearString(userAge)}`;
   
   return (
      <div className={styles.card}>
         <div className={styles.card__header}>
            <div className={styles.card__header__logo}>
               <img className={styles.card__header__logo__img} src={`${data.photo}`} alt="avatar"/>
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
               <p className={styles.card__data__title}>{data.no_experience? "нет опыта" : exp}</p>
            </div>
         </div>
         <h2 className={styles.card__salary}>{data.salary.length > 0 ? `${data.salary} ₽` : "оплата по договоренности, ₽"}</h2>
      </div>
   )
}

export default ApplicantCard;