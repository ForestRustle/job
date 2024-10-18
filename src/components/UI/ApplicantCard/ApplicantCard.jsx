'use client'

import styles from './ApplicantCard.module.scss';
// import { useDispatch, useSelector } from 'react-redux';

const ApplicantCard = () => {
   const data = {
      id: "123124234",
      first_name: "Алиса",
      last_name: "Алисова",	      
      email: "alisson@gmail.com",
      phone: "2323232",
      job_title: "Веб-дизайнер",
      experience: [
         {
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
         }
      ],
      salary: '100 000 ₽',
      city: 'Москва',
      remote_is_available: false,
      birth_date: '02/08/1998',
      photo: '/images/chats/user.svg',
      no_experience: false,
   };
   // let date = newDate();
   // const age = data.birth_date
   const age = 34;
   const experience = "1-3 года"
   return (
      <div className={styles.card}>
         <div className={styles.card__header}>
            <img className={styles.card__header__img} src={`${data.photo}`} alt="avatar"/>
            <p className={styles.card__heder__title}>{data.first_name}  {data.last_name}</p>
            <p className={styles.card__heder__age}>{age}</p>
         </div>
         <h3 className={styles.card__title}>{data.job_title}</h3>
         <div className={styles.card__data}>
            <div className={styles.card__data__city}>
               <img className={styles.card__data__img} src="/images/card/location.svg" alt="location"/>
               <p className={styles.card__data__title}>{data.city}{remote_is_available? ", можно удалённо" : ""}</p>
            </div>
            <div className={styles.card__data__exp}>
               <img className={styles.card__data__img} src="/images/card/experience.svg" alt="experience"/>
               <p className={styles.card__data__title}>{data.no_experience? "нет опыта" : experience}</p>
            </div>
         </div>
         <p className={styles.card__salary}>{data.salary}</p>
      </div>
   )
}

export default ApplicantCard;