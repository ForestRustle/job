'use client';

import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './EmployerCard.module.scss';
import { setCurrentId, setCurrentIndex } from '@/store/favPageSlice';
import { postVacancyToApplicantFavorite } from '@/store/API/vacanciesSlice';

const EmployerCard = (props) => {
   const dispatch = useDispatch();
   const currentCardIndex = useSelector(state => state.favPage.currentIndex);

   const data = props.item;
   const exp = '1-3 года';
   const index = props.index;

   const hendleClick = (index, id) => {
      dispatch(setCurrentIndex(index));
      dispatch(setCurrentId(id));
   };

   const hendleLike = (id) => {
      dispatch(postVacancyToApplicantFavorite(id));
   }

    return(
      <div className={`${styles.card} ${currentCardIndex===index ? styles.card_active : ''}`} onClick={() => hendleClick(index, data.id)}>
         <div className={styles.card__header}>
            <div className={styles.card__header__logo}>
               <img className={styles.card__header__logo__img} src={`${data.employer.logo}`}  alt="avatar"/>
               <p className={styles.card__header__logo__title}>{data.employer.company_name}</p>
            </div>
            <img className={styles.card__header__fav} src="/images/card/heart.svg"
            alt="like"
            // src={isFav? "/images/card/hearts-fill.png" : "/images/card/heart.svg"}
             />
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
         <h2 className={styles.card__salary}>{data.salary_to && data.salary_from? `${data.salary_to} - ${data.salary_from}`: "₽ по договоренности"}</h2>
   </div>
    )
}

export default EmployerCard;