'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './EmployerCard.module.scss';

const EmployerCard = () => {
   const dispatch = useDispatch();
   // const modeStep = useSelector(state => state.vacancies.modeStep); {`${data.photo}`}  {data.first_name}  {data.last_name}

    return(
      <div className={styles.card}>
         <div className={styles.card__header}>
            <div className={styles.card__header__logo}>
               <img className={styles.card__header__logo__img} src="/images/chats/avatars/avatar1.png" alt="avatar"/>
               <p className={styles.card__header__logo__title}>Сбераналитика</p>
            </div>
            <img className={styles.card__header__logo__fav} src="/images/card/heart.svg" />
         </div>
            {/* <p className={styles.card__header__age}>{ageString}</p>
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
         <h2 className={styles.card__salary}>{data.salary.length > 0 ? `${data.salary} ₽` : "₽ по договоренности"}</h2> */}
   </div>
    )
}

export default EmployerCard;