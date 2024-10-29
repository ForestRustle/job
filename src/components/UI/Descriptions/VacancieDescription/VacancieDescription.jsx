'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './VacancieDescription.module.scss';
import { vacanciesData } from '@/components/Account/CompanyVacancies/MockData';

const VacancieDescription = () => {
   const dispatch = useDispatch();
   const data = vacanciesData[0];
   const exp = '2 года';
   
   return <div className={styles.card}>
      <div className={styles.card__info}>
         <div className={styles.card__info__head}>
            <div className={styles.title}>
               <h3 className={styles.title__position}>{data.position}</h3>
               <div className={styles.title__logo}>
                  <img className={styles.title__logo__img} src={`${data.avatarUrl}`} alt='logo'/>
                  <p className={styles.title__logo__company}>{data.employer}</p>
                  <img className={styles.title__logo__chevron} src='/images/card/chevron.svg' alt='logo'/>
               </div>
            </div>
            <div className={styles.extra}>
               <div className={styles.extra__box}>
                  <img className={styles.extra__box__img} src="/images/card/location.svg" alt="location"/>
                  <p className={styles.extra__box__title}>{data.city}, {data.address}</p>
               </div>
               <div className={styles.extra__box}>
                  <img className={styles.extra__box__img} src="/images/card/experience.svg" alt="experience"/>
                  <p className={styles.extra__box__title}>Опыт работы: {data.no_experience? "нет опыта" : exp}</p>
               </div>
               <p className={styles.extra__box}>Опубликовано вчера в 19:00</p>
            </div>
         </div>
         <div className={styles.card__info__bottom}>
            <button className={styles.card__info__bottom__btn}>Откликнуться</button>
            <img className={styles.card__info__bottom__like} src='/images/card/hearts-fill.png' alt='like'/>
         </div>
      </div>

      <div className={styles.card__description}>

      </div>
   </div>
      
};

export default VacancieDescription;