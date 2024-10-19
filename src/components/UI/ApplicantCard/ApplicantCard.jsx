'use client'

import styles from './ApplicantCard.module.scss';
// import { useDispatch, useSelector } from 'react-redux';

const ApplicantCard = () => {

const getAge = (birthDate) => Math.floor((new Date() - new Date(birthDate).getTime()) / 3.15576e+10);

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
         start_mont: 3,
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
   
   const userAge = Number(getAge(data.birth_date));
   const getAgeString = (age) => {
      const count = age % 10;
      let year = "";
      if(count === 1) year = "год";
      else {
         if(count > 1 && count <= 4) year = "года";
         else year = "лет";
      }
      let result = age + " " + year;
      console.log(result);
      return result
   };
   let ageString = getAgeString(userAge);

   const exp = "1-3 года"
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
         <h2 className={styles.card__salary}>{data.salary.length > 0 ? `${data.salary} ₽` : "₽ по договоренности"}</h2>
      </div>
   )
}

export default ApplicantCard;