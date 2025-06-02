"use client";

import { linkHrefEditVacancy } from "@/Links";
import Nav from "@/components/Nav/Nav";
import VacancyDetails from "@/components/VacancyDetails/VacancyDetails";
import VacancyList from "@/components/VacancyDetails/VacancyList";
import {
  getVacanciesListForEmployer,
  getVacancyForEmployer,
} from "@/store/API/vacanciesSlice";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import styles from "./page.module.scss";
import useResponsiveLayout from "@/hooks/useResponsiveLayout";
import BackButton from "@/components/UI/BackButton/BackButton";
import VacancyDetailSkeleton from "@/components/VacancyDetails/Skeletones/VacancyDetailsSkeletones";
import VacancyListSkeleton from "@/components/VacancyDetails/Skeletones/VacancyListSkeletones";
import { setCurrentId } from "@/store/favPageSlice";


const VacancyPage = () => {
  const dispatch = useDispatch();
  // const isLoading = useSelector((state) => state.vacancies.isLoading);
  // const vacanciesList = useSelector((state) =>
  //   state.vacancies.vacanciesList.filter((item) => item.is_active === true)
  // );

  const isLoading = useSelector((state) => state.vacancies.isLoading);
  const isPatch = useSelector((state) => state.companyVacancies.isPatch);
  const vacanciesList = useSelector((state) => state.vacancies.vacanciesList, shallowEqual);

  const currentId = useSelector((state) => state.favPage.currentId);

  useEffect(() => {
    if (currentId && vacanciesList.length > 0) {
      const vacancy = vacanciesList.find((v) => v.id === currentId || v.id === Number(currentId));
      if (vacancy && vacancy.id !== selectedVacancy?.id) {
        setSelectedVacancy(vacancy);
      }
    }
  }, [currentId, vacanciesList]);

  const filteredVacancies = useMemo(() => {
    return vacanciesList.filter((item) => item.is_active === true);
  }, [vacanciesList]);
    
  // const isPatch = useSelector((state) => state.companyVacancies.isPatch);

  const [selectedVacancy, setSelectedVacancy] = useState(null);

  const { isMobile, isAsideVisible, setAsideVisible } = useResponsiveLayout();

  const goBack = () => {
    setAsideVisible(true);
  };

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 580px)").matches;

    if (!isAsideVisible && isMobile) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }, [isAsideVisible]);



  useEffect(() => {
    dispatch(getVacanciesListForEmployer());
  }, [isPatch]);


  const handleVacancySelect = (vacancy) => {
    if (vacancy.id !== selectedVacancy?.id) {
      setSelectedVacancy(vacancy);
      localStorage.setItem("selectedVacancyId", vacancy.id);
      dispatch(setCurrentId(vacancy.id));    
      dispatch(getVacancyForEmployer(vacancy.id));
    }
  };

  useEffect(() => {
    const id = localStorage.getItem("selectedVacancyId");
  
    if (id && vacanciesList.length > 0) {

      const vacancy = vacanciesList.find((v) => v.id.toString() === id);
      if (vacancy && vacancy.id !== selectedVacancy?.id) {
        setSelectedVacancy(vacancy); 
      }
    }
  }, [vacanciesList, selectedVacancy?.id]);

  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Вакансия" isVacancy={true} />
        {/* <Link className={styles.nav__btn} href={linkHrefEditVacancy}>
          Редактировать
        </Link> */}
      </nav>
      <>
        {isMobile ? (
          isAsideVisible ? (
            <div className={styles.container}>
              <aside>
                {isLoading ? (
                  <VacancyListSkeleton />
                ) : (
                  <VacancyList
                    vacancies={vacanciesList}
                    selectedVacancy={selectedVacancy}
                    onVacancySelect={handleVacancySelect}
                    onOptionClick={() => {
                      setAsideVisible(false);
                    }}
                  />
                )}
              </aside>
            </div>
          ) : (
            <div className={styles.container}>
              <div className={styles.backBtn}>
                <BackButton
                  isMobile={isMobile}
                  isAsideVisible={isAsideVisible}
                  onGoBack={goBack}
                  nameLink="Карточка вакансии"
                  customClassName="goBack_companyVacancies"
                />
              </div>
              <div>
                {selectedVacancy && (
                  <VacancyDetails vacancy={selectedVacancy} />
                )}
              </div>
            </div>
          )
        ) : (
          // desktop
          <div className={styles.container}>
            <aside>
              {isLoading ? (
                <VacancyListSkeleton />
              ) : (
                <VacancyList
                  vacancies={vacanciesList}
                  selectedVacancy={selectedVacancy}
                  onVacancySelect={handleVacancySelect}
                />
              )}
            </aside>

            <div>
              {isLoading ? (
                <VacancyDetailSkeleton />
              ) : (
                (selectedVacancy && (
                  <VacancyDetails vacancy={selectedVacancy} />
                )) || (
                  <div className={styles.empty}>
                    <div className={styles.empty__message}>
                      <p className={styles.empty__message__txt}>
                        Выберите вакансию, чтобы увидеть больше деталей
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </>
    </main>
  );
};

export default VacancyPage;
