'use client';

import React from 'react';
import styles from './BurgerMenu.module.scss';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useDispatch} from 'react-redux';
import { setPage } from '@/store/pageSliceAccount';
import { toggleAuthorization } from '@/store/authorizationSlice';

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

  const hendleNavigate = (item) => {
   // Для перехода на нужную страницу назначаем шаг или отменяем авторизацию
      let step = 0;
      if(item === "Выйти") dispatch(toggleAuthorization());
      if(isEmployerAuthorizate) {
         if(item === "Вакансии компании") step = 1;
         if(item === 'Уведомления') step = 2;
         if(item === 'Безопасность') step = 3;
         if(item === 'Поддержка') step = 4;
      }
      else {
         if(item === 'О себе') step = 0;
         if(item === 'Уведомления') step = 1;
         if(item === 'Безопасность') step = 2;
         if(item === 'Поддержка') step = 3;
      }

      dispatch(setPage(step));
   }

   return <ul className={styles.container}>
      {currentMenuItems.map((item, index) => {
         // Находим индекс элимента массива без значения для отрисовки разделительной черты
         const intervalItem = currentMenuItems.length - 2;
         // По условию назначаем путь для ссылки
         let createURL = (item) => {
            if(item === "Новая вакансия") return "/employer/createVacancy";
            else {
               if(isEmployerAuthorizate) return "/employer/account/";
               else return "/applicant/account/";
            }
         }
         const linkPath = createURL(item);

         return <li key={index} 
               // По индексу назначаем className для отрисовки item или для отрисовки разделительной черты
               className={index === intervalItem? 
               `${styles.container__item} ${styles.container__item_hidden}`
               : `${styles.container__item}`}
               onClick={() => hendleNavigate(item)}
            >
            <Link href={linkPath}>
               {item}
            </Link>
            </li>
      }
      )}
   </ul>
};

export default BurgerMenu;