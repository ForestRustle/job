'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './EmployerCard.module.scss';

const EmployerCard = (props) => {
   const dispatch = useDispatch();
   const data = props.item;
   // console.log(data);
   const exp = "2 года"
   // const modeStep = useSelector(state => state.vacancies.modeStep);  {data.first_name}  {data.last_name} {data.job_title}
   
    return(
      <div className={styles.card}>
         <div className={styles.card__header}>
            <div className={styles.card__header__logo}>
               <img className={styles.card__header__logo__img} src={`${data.avatarUrl}`}  alt="avatar"/>
               <p className={styles.card__header__logo__title}>{data.employer}</p>
            </div>
            <img className={styles.card__header__fav} src="/images/card/hearts-fill.png" />
         </div>
         <h3 className={styles.card__title}>{data.position}</h3>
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
         {/*   {data.salary.length > 0 ? `${data.salary} ₽` : "₽ по договоренности"}   */}
         <h2 className={styles.card__salary}>{`${data.salary_to} - ${data.salary_from}`}</h2>
   </div>
    )
}

export default EmployerCard;