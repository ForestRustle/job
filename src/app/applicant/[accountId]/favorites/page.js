'use client'
import EmployerCard from '@/components/UI/EmployerCard/EmployerCard';
import styles from './page.module.scss';
import Nav from '@/components/Nav/Nav';
import { vacanciesData } from '@/components/Account/CompanyVacancies/MockData';
import VacancieDescription from '@/components/UI/Descriptions/VacancieDescription/VacancieDescription';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import ResumeDescription from '@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription';
import { getVacanciesList } from '@/store/API/vacanciesSlice';

export default function Favorites() {
  const dispatch = useDispatch();
  const isLoading =  useSelector(state => state.vacancies.isLoading);

  useEffect(() => {
    dispatch(getVacanciesList());
  }, []);
  
  const vacanciesList = useSelector(state => state.vacancies.vacanciesList);
  console.log(vacanciesList);
  
  const currentCardId = useSelector(state => state.favPage.currentId);
  // const dataItem = currentCardId? vacanciesData.filter(el => el.index === currentCardId) : []; //для поиска через id и передать в компонент!
  // const data =  vacanciesData;
  const data = vacanciesList;

  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Избранное" />
      </nav>
      <div className={styles.container}>
        <aside className={styles.container__aside}>
          {isLoading ? <div className={styles.container__aside__message}>
            <h2 className={styles.container__aside__message__txt}>Идёт загрузка, подождите</h2>
            </div> : <>
              {vacanciesList ? <>
                {vacanciesList.map((item, index) => {
                return <EmployerCard key={item.id} index={index} item={item}  />
                })}
                </>
              : <div className={styles.container__aside__message}>
                <h2 className={styles.container__aside__message__txt}>У Вас нет избранных вакансий</h2>
                </div>}
            </>
          }
        </aside>
        <div className={styles.container__content}>
          {isLoading ? <div className={styles.container__aside__message}>
              <h2 className={styles.container__aside__message__txt}>Идёт загрузка, подождите</h2>
              </div> : <>
            {data ? <VacancieDescription /> 
            : <div className={styles.container__content__Box}>
              <p className={styles.container__content__Box__message}>Добавьте вакансию в избранное, чтобы не потерять контакты</p>
            </div>}
            </>
          }
        </div>
      </div>
    </main>
  );
}
