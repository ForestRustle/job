'use client';

import React, { useEffect } from 'react';
import styles from './BurgerMenu.module.scss';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { setPage } from '@/store/pageSliceAccount';
import { useDispatch, useSelector } from 'react-redux';

const BurgerMenu = () => {
   const pathname = usePathname();
   const dispatch = useDispatch();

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
   dispatch(setPage(2));
  }

   return <ul className={styles.container}>
      {currentMenuItems.map((item, index) => {
         const intervalItem = currentMenuItems.length - 2;
         const linkPathEmployer = "/employer/account/";
         const linkPathApplicant = "/applicant/account/";

         let createURL = (item) => {
            //  if(item === "Новая вакансия") return "/employer/ereateVacancy"
            //  if(item === "Вакансии компании") return "/employer/Vacancy" //???
            if(item === "Уведомления") {
               if(isEmployerAuthorizate) { 
                  const step = 2;
                  return `/employer/account/${step}`;
               }
               else {
                  const step = 1;
                  return `/applicant/account/${step}`;
               }
            }
            // if(item === "Безопасность") return "/employer/ereateVacancy"
            // if(item === "Поддержка") return "/employer/ereateVacancy"
            // if(item === "Выйти") return "/employer/ereateVacancy"
         }
         const linkPath = createURL(item);
         // const steps = [
         //    { title: 'О себе', subtitle: 'Личная информация, контакты', pageIndex: 0 },
         //    { title: 'Уведомления', subtitle: 'Настройки email', pageIndex: 1 },
         //    { title: 'Безопасность', subtitle: 'Смена пароля', pageIndex: 2 },
         //    { title: 'Поддержка', subtitle: 'Вопрос или предложение', pageIndex: 3 },
         //  ];
         return <li key={index} 
               className={index === intervalItem? 
               `${styles.container__item} ${styles.container__item_hidden}`
               : `${styles.container__item}`}
               onClick={() => hendleNavigate()}
            >
            <Link href={isEmployerAuthorizate? linkPathEmployer : linkPathApplicant}>
               {item}
            </Link>
            </li>
      }
      )}
   </ul>
};

export default BurgerMenu;