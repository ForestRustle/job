'use client';
import ResponseModalForEmployer from '@/components/Response/ResponseModalForEmployer/ResponseModalForEmployer';
import Filter from '@/components/UI/Filter/Filter';
import { useEffect, useState } from 'react';
import styles from './page.module.scss';
import EmployerCard from '@/components/UI/EmployerCard/EmployerCard';
import {
  getVacanciesListForApplicant,
  getVacancyForApplicant,
} from '@/store/API/vacanciesSlice';
import { useDispatch, useSelector } from 'react-redux';
import VacansyCardSkeleton from '@/components/UI/CardSkeletons/vacancyCardSkeletons';
import VacancyDescriptionSkeleton from '@/components/UI/CardSkeletons/vacancyDescriptionSkeletons';
import VacancieDescription from '@/components/UI/Descriptions/VacancieDescription/VacancieDescription';
import { getReactionList } from '@/store/API/reactionSlice';
import { linkHrefVacancies } from '@/Links';
import { addBackLink } from '@/helpers/addBackLinkToNavigationSlice';
import { useRouter } from 'next/navigation';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import FilterForMobile from '@/components/UI/Filter/FilterForMobile/FilterForMobile';
import FilterMobilePage from '@/components/UI/Filter/FilterMobilePage/FilterMobilePage';
import BackButton from '@/components/UI/BackButton/BackButton';
import Link from 'next/link';

export default function SearchVacancy() {
  // usePreventScroll(true);
  const dispatch = useDispatch();
  const visibleMobileFilter = useSelector(
    (state) => state.filter.visibleMobileFilter
  );
  const [showResponseModal, setShowResponseModal] = useState(false);
  const isLoading = useSelector((state) => state.vacancies.isLoading);
  const currentCardId = useSelector((state) => state.favPage.currentId);
  const n = 5;
  //const { isMobile } = useResponsiveLayout();

  const { isAsideVisible, setAsideVisible, isMobile } = useResponsiveLayout();

  const goBack = () => {
    setAsideVisible(true);
  };

  const router = useRouter();
  // useEffect(() => {
  //   if (useCookie('user_mode') === 'employer' && useCookie('access_token')) {
  //     router.push('/resumes');
  //   }
  // }, [useCookie('user_mode'), useCookie('access_token')]);

  useEffect(() => {
    // Получаем все реакции пользователя
    dispatch(getReactionList());
    // Получаем все вакансии
    dispatch(getVacanciesListForApplicant());
    // Получаем развёрнутые данные вакансии
    // dispatch(getVacancyForApplicant(currentCardId));
  }, []);

  useEffect(() => {
    // Обновляем развёрнутые данные вакансии, при смене id
    dispatch(getVacancyForApplicant(currentCardId));
  }, [currentCardId]);

  // !запрос первой карты
  const list = useSelector((state) => state.vacancies.vacanciesList);
  // useEffect(() => {
  //   if (list.length > 0) {
  //     dispatch(getVacancyForApplicant(list[0].id));
  //   }
  // }, [list]);

  const vacanciesList = useSelector((state) => state.vacancies.vacanciesList);
  const data = vacanciesList.length > 0 ? vacanciesList : [];

  return (
    <>
      {visibleMobileFilter ? (
        <FilterMobilePage forVacancy={true} />
      ) : (
        <main className={styles.main}>
          <div className={styles.filter}>
            {isMobile ? (
              <FilterForMobile forVacancy={true} />
            ) : (
              <Filter isBig={true} forVacancy={true} />
            )}
          </div>
          {!isMobile && <div className={styles.new}>Новые вакансии</div>}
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
                          <VacancieDescription
                            addBackLink={() =>
                              addBackLink(
                                linkHrefVacancies,
                                'Поиск вакансий',
                                'О компании/Вакансии компании'
                              )
                            }
                          />
                        </>
                      ) : (
                        ''
                      )}
                    </>
                  )}
                </div>
              ) : (
                <>
                  <div className={styles.new}>Новые вакансии</div>
                  <aside className={styles.aside}>
                    {isLoading ? (
                      [...Array(n)].map((_, index) => (
                        <VacansyCardSkeleton key={index} />
                      ))
                    ) : (
                      <>
                        {data.length > 0
                          ? data.map((item, index) => {
                              return (
                                <EmployerCard
                                  key={item.id}
                                  // index={index}
                                  item={item}
                                  onOptionClick={() => setAsideVisible(false)}
                                />
                              );
                            })
                          : ''}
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
                      {data.length > 0
                        ? data.map((item, index) => {
                            return (
                              <EmployerCard
                                key={item.id}
                                // index={index}
                                item={item}
                              />
                            );
                          })
                        : ''}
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
                          <VacancieDescription
                            addBackLink={() =>
                              addBackLink(
                                linkHrefVacancies,
                                'Поиск вакансий',
                                'О компании/Вакансии компании'
                              )
                            }
                          />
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
