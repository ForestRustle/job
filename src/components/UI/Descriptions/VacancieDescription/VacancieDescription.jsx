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
         
         <p className={styles.card__description__info}>
            {/* {data.description} */}
            Мы ИТ-компания Экосистемы Сбера и работаем под брендом СберАналитика.
         СберАналитика – это аналитическая платформа, продукты которой помогают нашим клиентам открывать и развивать бизнес, изучать конкурентов, управлять рисками и оценивать аудиторию.
         На данный момент у нас открыта вакансия аналитик данных в команду, которая занимается страховыми и корпоративными продуктами. Продукт - витрины данных по продуктам управления благосостоянием</p>
         <div className={styles.smallBox}>
            <div className={styles.smallBox__header }>
               <h2 className={styles.smallBox__header__title }>График и формат</h2>
               <span className={styles.smallBox__header__period}></span>
            </div>
            <div className={styles.smallBox__content}>
               <div className={styles.smallBox__content__str}>
                  <p className={styles.smallBox__content__str__title}>график</p>
                  <p className={styles.smallBox__content__str__data}>{data.remote_is_available? "Удалённая работа" : `${data.work_format}`}</p>
               </div>
               <div className={styles.smallBox__content__str}>
                  <p className={styles.smallBox__content__str__title}>формат</p>
                  <p className={styles.smallBox__content__str__data}></p>
               </div>
            </div>
         </div>
         <div className={styles.card__description__smallBox}></div>
         <div className={styles.card__description__bigBox}></div>
         <div className={styles.card__description__bigBox}></div>
      </div>
   </div>
      
};

export default VacancieDescription;