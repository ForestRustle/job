'use client';
import styles from './page.module.scss';
import Sorter from '@/components/UI/Filter/Sorter/Sorter';
import ResponseModalForEmployer from '@/components/Response/ResponseModalForEmployer/ResponseModalForEmployer';
import Filter from '@/components/UI/Filter/Filter';
import { useEffect, useState } from 'react';
import EmployerCard from '@/components/UI/EmployerCard/EmployerCard';
import {
  getVacanciesListForApplicant,
  getVacancyForApplicant,
  setIsLoading,
} from '@/store/API/vacanciesSlice';
import { useDispatch, useSelector } from 'react-redux';
import VacansyCardSkeleton from '@/components/UI/CardSkeletons/vacancyCardSkeletons';
import VacancyDescriptionSkeleton from '@/components/UI/CardSkeletons/vacancyDescriptionSkeletons';
import VacancieDescription from '@/components/UI/Descriptions/VacancieDescription/VacancieDescription';

import { linkHrefVacanciesFilter } from '@/Links';
import { useCookie } from '@/hooks/useCookie';
import { useRouter } from 'next/navigation';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import FilterPage from '@/components/UI/Filter/FilterMobilePage/FilterMobilePage';
import FilterForMobile from '@/components/UI/Filter/FilterForMobile/FilterForMobile';
import FilterMobilePage from '@/components/UI/Filter/FilterMobilePage/FilterMobilePage';
import { getReactionList } from '@/store/API/reactionSlice';
import BackButton from '@/components/UI/BackButton/BackButton';
import { AsideEmptyBlock } from '@/components/UI/EmptyBlocks/AsideEmty';
import { ContentEmptyBlock } from '@/components/UI/EmptyBlocks/ContentEmpty';

export default function FilterVacancy() {
  const dispatch = useDispatch();
  const n = 5;
  const { isAsideVisible, setAsideVisible, isMobile } = useResponsiveLayout();
  const visibleMobileFilter = useSelector(
    (state) => state.filter.visibleMobileFilter
  );
  const isLoading = useSelector((state) => state.vacancies.isLoading);
  const currentCardId = useSelector((state) => state.favPage.currentId);
  const vacanciesList = useSelector((state) => state.vacancies.vacanciesList);
  const sortedVacancies = useSelector(state => state.sort.vacancies);

  const data = vacanciesList.length > 0 ? vacanciesList : [];
  const goBack = () => {
    setAsideVisible(true);
  };
  // useEffect(() => {
  //   if (!(vacanciesList.length > 0)) {
  //     // Получаем все реакции пользователя
  //     dispatch(getReactionList());
  //     // Получаем все вакансии
  //     dispatch(getVacanciesListForApplicant());
  //   }
  // }, []);

  useEffect(() => {
    // Обновляем развёрнутые данные вакансии, при смене id
    dispatch(getVacancyForApplicant(currentCardId));
  }, [currentCardId]);
  
  return (
    <>
      {visibleMobileFilter ? (
        <FilterMobilePage forVacancy={false} />
      ) : (
        <main className={styles.main}>
          <div className={styles.sorter}>
            {isMobile && isAsideVisible && (
              <FilterForMobile forVacancy={true} />
            )}
            {!isMobile ? (
              <Sorter forVacancy={true} />
            ) : (
              isAsideVisible && <Sorter forVacancy={true} />
            )}
          </div>
          <div className={styles.container}>
            {isMobile ? (
              !isAsideVisible ? (
                <div className={styles.content}>
                  {isLoading ? (
                    <VacancyDescriptionSkeleton />
                  ) : (
                    <>
                      {data.length > 0 ? (
                        <>
                          <BackButton
                            isMobile={isMobile}
                            isAsideVisible={isAsideVisible}
                            onGoBack={goBack}
                            nameLink="Карточка вакансии"
                            customClassName="goBack_vacancies"
                          />
                          <VacancieDescription />
                        </>
                      ) : (
                        <ContentEmptyBlock />
                      )}
                    </>
                  )}
                </div>
              ) : (
                <>
                  <aside className={styles.aside}>
                    {isLoading ? (
                      [...Array(n)].map((_, index) => (
                        <VacansyCardSkeleton key={index} />
                      ))
                      
                    ) : (
                      <>
                        {data.length > 0 ? (
                          
                          sortedVacancies.map((item, index) => {
                            return (
                              <EmployerCard
                                key={item.id}
                                // index={index}
                                item={item}
                                onOptionClick={() => setAsideVisible(false)}
                              />
                              
                            );
                          })
                        ) : (
                          <AsideEmptyBlock />
                        )}
                      </>
                    )}
                  </aside>
                </>
              )
            ) : (
              //ДЕСКТОПНАЯ ВЕРСИЯ
              <>
                <aside className={styles.aside}>
                  {isLoading ? (
                    [...Array(n)].map((_, index) => (
                      <VacansyCardSkeleton key={index} />
                    ))
                  ) : (
                    <>
                      {data.length > 0 ? (
                        sortedVacancies.map((item, index) => {
                          return (
                            <EmployerCard
                              key={item.id}
                              // index={index}
                              item={item}
                            />
                          );
                        })
                      ) : (
                        <AsideEmptyBlock />
                      )}
                    </>
                  )}
                </aside>

                <div className={styles.content}>
                  {isLoading ? (
                    <VacancyDescriptionSkeleton />
                  ) : (
                    <>
                      {data.length > 0 && currentCardId !== null ? (
                        <>
                          <VacancieDescription />
                        </>
                      ) : (
                        <div className={styles.content__empty}>
                          <div className={styles.content__empty__message}>
                            <p className={styles.content__empty__message__txt}>
                              Выберите вакансию, чтобы увидеть больше деталей
                            </p>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </main>
      )}
    </>
  );
}
