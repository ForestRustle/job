'use client';
import ResponseModalForEmployer from '@/components/Response/ResponseModalForEmployer/ResponseModalForEmployer';
import Filter from '@/components/UI/Filter/Filter';
import { useEffect, useState, useMemo } from 'react';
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
import { useRouter } from 'next/navigation';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import FilterForMobile from '@/components/UI/Filter/FilterForMobile/FilterForMobile';
import FilterMobilePage from '@/components/UI/Filter/FilterMobilePage/FilterMobilePage';
import BackButton from '@/components/UI/BackButton/BackButton';
import Link from 'next/link';
import { AsideEmptyBlock } from '@/components/UI/EmptyBlocks/AsideEmty';
import { ContentEmptyBlock } from '@/components/UI/EmptyBlocks/ContentEmpty';
import { clearFilterData } from '@/store/filterSlice';

export default function SearchVacancy() {
  // usePreventScroll(true);
  const dispatch = useDispatch();
  const visibleMobileFilter = useSelector((state) => state.filter.visibleMobileFilter);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const isLoading = useSelector((state) => state.vacancies.isLoading);
  const currentCardId = useSelector((state) => state.favPage.currentId);
  const n = 5;
  // Получаем все вакансии
  const vacanciesList = useSelector((state) => state.vacancies.vacanciesList) ?? [];
  const isAuthorization = Boolean(useSelector((state) => state.accountUser.applicant.user.email));
  const { isAsideVisible, setAsideVisible, isMobile } = useResponsiveLayout();
  const handleOptionClick = isMobile ? () => setAsideVisible(false) : undefined;
  //const { isMobile } = useResponsiveLayout();

  const goBack = () => {
    setAsideVisible(true);
  };

  // const router = useRouter();

  useEffect(() => {
    dispatch(clearFilterData());
    // Получаем все реакции пользователя
    dispatch(getReactionList());
    // Получаем все вакансии
    dispatch(getVacanciesListForApplicant());
    // Получаем развёрнутые данные вакансии
    // dispatch(getVacancyForApplicant(currentCardId));
  }, []);
  
  useEffect(() => {
    // Обновляем развёрнутые данные вакансии, при смене id
    if (currentCardId) {
      dispatch(getVacancyForApplicant(currentCardId));
    }
  }, [currentCardId]);

  const vacancyCards = useMemo(() => {
    if (vacanciesList.length === 0) {
      return <AsideEmptyBlock />;
    }
  
    return vacanciesList.map((item) => (
      <EmployerCard
        key={item.id}
        item={item}
        onOptionClick={handleOptionClick}
      />
    ));
  }, [vacanciesList]);



  return (
    <>
      {visibleMobileFilter ? (
        <FilterMobilePage forVacancy={true} />
      ) : (
        <main className={styles.main}>
          <div className={styles.filter}>
            {isMobile ? (
              isAsideVisible && <FilterForMobile forVacancy={true} />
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
                      {vacanciesList.length > 0 ? (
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
                  <div className={styles.new}>Новые вакансии</div>
                  <aside className={styles.aside}>
                    {isLoading ? (
                      [...Array(n)].map((_, index) => (
                        <VacansyCardSkeleton key={index} />
                      ))
                    ) : (
                      <>
                      {vacancyCards}
                      </>
                    )}
                  </aside>
                </>
              )
            ) : (
              //ДЕСКТОПНАЯ ВЕРСИЯ
              <>
                <aside className={styles.aside}>
                  {isLoading && !currentCardId ? (
                    [...Array(n)].map((_, index) => (
                      <VacansyCardSkeleton key={index} />
                    ))
                  ) : (
                    <>
                    {vacancyCards}
                    </>
                  )}
                </aside>

                <div className={styles.content}>
                  {isLoading ? (
                    <VacancyDescriptionSkeleton />
                  ) : (
                    <>
                      {vacanciesList.length > 0 && currentCardId !== null ? (
                        <>
                          <VacancieDescription />
                        </>
                      ) : (
                        <div className={styles.content__empty}>
                          <div className={styles.content__empty__message}>
                            <p className={styles.content__empty__message__txt}>
                              Выберите вакансию, чтобы увидеть больше деталей
                            </p>
                            {isAuthorization && <p className={styles.content__empty__message__txt}>
                            Добавьте вакансию в избранное, чтобы не потерять контакты
                            </p>}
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
