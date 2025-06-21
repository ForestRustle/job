'use client';
import { useDispatch, useSelector } from 'react-redux';
import styles from './page.module.scss';
import Nav from '@/components/Nav/Nav';
import ResponseModalForEmployer from '@/components/Response/ResponseModalForEmployer/ResponseModalForEmployer';
import Filter from '@/components/UI/Filter/Filter';
import { useEffect, useState } from 'react';
import EmployerCard from '@/components/UI/EmployerCard/EmployerCard';
import {
  getVacanciesListForApplicant,
  getVacancyForApplicant,
} from '@/store/API/vacanciesSlice';
import VacansyCardSkeleton from '@/components/UI/CardSkeletons/vacancyCardSkeletons';
import VacancyDescriptionSkeleton from '@/components/UI/CardSkeletons/vacancyDescriptionSkeletons';
import VacancieDescription from '@/components/UI/Descriptions/VacancieDescription/VacancieDescription';
import { getReactionList } from '@/store/API/reactionSlice';
import { linkHrefApplicantAboutEmployer, linkHrefVacancies } from '@/Links';
import { useRouter } from 'next/navigation';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import FilterForMobile from '@/components/UI/Filter/FilterForMobile/FilterForMobile';
import FilterMobilePage from '@/components/UI/Filter/FilterMobilePage/FilterMobilePage';
import BackButton from '@/components/UI/BackButton/BackButton';
import Link from 'next/link';
import { setCurrentId } from '@/store/favPageSlice';

export default function EmployerVacancy() {
  const dispatch = useDispatch();
  const { isMobile, isAsideVisible, setAsideVisible } = useResponsiveLayout();
  const goBack = () => {
    setAsideVisible(true);
  };

  const isLoading = useSelector((state) => state.vacancies.isLoading);
  const vacancy_ids = useSelector(
    (state) => state.accountUser.aboutEmployer.vacancy_ids
  );
  const [employerVacancies, setEmployerVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const currentCardId = useSelector((state) => state.favPage.currentId);

  console.log("vacancy_ids", vacancy_ids)

  useEffect(() => {
    const fetchVacancies = async () => {
      const fetchedVacancies = [];
      for (const id of vacancy_ids) {
        const vacancy = await dispatch(getVacancyForApplicant(id));

        if (vacancy.payload.id) {
          fetchedVacancies.push(vacancy.payload);
        }
      }

      // await dispatch(getVacancyForApplicant(employerVacancies[0].id));
      setEmployerVacancies(fetchedVacancies);
      setLoading(false);

      console.log("fetchedVacancies", fetchedVacancies)
    };
    fetchVacancies();

    // dispatch(setCurrentId(null));
  }, [dispatch, vacancy_ids]);


  // useEffect(() => {
  //   if (employerVacancies.length > 0) {
  //     dispatch(getVacancyForApplicant(employerVacancies[0].id));
  //   }
  // }, [employerVacancies]);
  //  ${!isAsideVisible && styles.isVisible

  return (
    <main className={styles.main}>
      <nav className={`${styles.nav}`}>
        <Nav page="Вакансии компании" isAboutCompanyVacancy={true} />
      </nav>
      <div className={styles.container}>
        {isMobile ? (
          isAsideVisible ? (
            <aside className={styles.aside}>
              <div className={styles.backBtn}>
                <BackButton
                  isMobile={isMobile}
                  isAsideVisible={isAsideVisible}
                  linkToBack={linkHrefApplicantAboutEmployer}
                  nameLink="Вакансии компании"
                />
              </div>
              {loading
                ? vacancy_ids.map((_, index) => (
                    <VacansyCardSkeleton key={index} />
                  ))
                : employerVacancies.map((item) => (
                    <EmployerCard
                      item={item}
                      key={item.id}
                      onOptionClick={() => {
                        dispatch(getVacancyForApplicant(item.id));
                        setAsideVisible(false);
                      }}
                    />
                  ))}
            </aside>
          ) : (
            <div className={styles.content}>
              <div
                className={`${styles.backBtn} ${
                  !isAsideVisible && styles.cardBtn
                }`}
              >
                <BackButton
                  isMobile={isMobile}
                  isAsideVisible={isAsideVisible}
                  onGoBack={goBack}
                  nameLink="Карточка вакансии"
                />
              </div>
              {loading || isLoading ? (
                <VacancyDescriptionSkeleton />
              ) : (
                <VacancieDescription />
              )}
            </div>
          )
        ) : (
          <>
            <aside className={styles.aside}>
              {loading
                ? vacancy_ids.map((_, index) => (
                    <VacansyCardSkeleton key={index} />
                  ))
                : employerVacancies.map((item) => (
                    <EmployerCard
                      item={item}
                      key={item.id}
                      onOptionClick={() => {
                        dispatch(getVacancyForApplicant(item.id));
                      }}
                    />
                  ))}
            </aside>
            <div className={styles.content}>
              {loading || isLoading ? (
                <VacancyDescriptionSkeleton />
              ) : (
                <>
                  {employerVacancies.length > 0 && currentCardId !== null ? (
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
  );
}
