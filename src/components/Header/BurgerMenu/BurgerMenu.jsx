'use client';

import React from 'react';
import styles from './BurgerMenu.module.scss';
import { usePathname } from 'next/navigation';

const BurgerMenu = () => {
   const pathname = usePathname();
   
   const isEmployerAuthorizate = pathname.includes('employer');//pathname.includes('applicant')
   const employerMenuItems = [
      "Новая вакансия",
      "Вакансии компании",
      "Уведомления",
      "Безопасность",
      "Поддержка",
      "",
      "Выйти"
   ];
   const applicantMenuItems = [
      "О себе",
      "Уведомления",
      "Безопасность",
      "Поддержка",
      "",
      "Выйти"
   ];

  let currentMenuItems = isEmployerAuthorizate ? employerMenuItems : applicantMenuItems
  
  const hendleNavigate = () => {
   
  }

   return <ul className={styles.container}>
      {currentMenuItems.map((item, index) => {
         const intervalItem = currentMenuItems.length - 2;
         // let linkPath = () => {
         //    if(item === "Новая вакансия") return "/employer/ereateVacancy"
         //    if(item === "Вакансии компании") return "/employer/Vacancy" //???
         //    if(item === "Уведомления") return "/employer/account"
         //    // if(item === "Новая вакансия") return "/employer/ereateVacancy"
         //    // if(item === "Новая вакансия") return "/employer/ereateVacancy"
         //    // if(item === "Новая вакансия") return "/employer/ereateVacancy"
         //    // if(item === "Новая вакансия") return "/employer/ereateVacancy"
         //    // if(item === "Новая вакансия") return "/employer/ereateVacancy"
         //    // if(item === "Новая вакансия") return "/employer/ereateVacancy"
         // }
         return <li key={index} 
            className={index === intervalItem? `${styles.container__item} ${styles.container__item_hidden}`
              : `${styles.container__item}`}
              onClick={hendleNavigate}
            >
            {/* <Link href={linkPath}> */}
               {item}
            {/* </Link> */}
            </li>
      }
      )}
   </ul>
};

export default BurgerMenu;