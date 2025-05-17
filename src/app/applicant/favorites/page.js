"use client";
import EmployerCard from "@/components/UI/EmployerCard/EmployerCard";
import styles from "./page.module.scss";
import Nav from "@/components/Nav/Nav";
import VacancieDescription from "@/components/UI/Descriptions/VacancieDescription/VacancieDescription";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {
  getVacanciesListForApplicant,
  getVacancyForApplicant,
} from "@/store/API/vacanciesSlice";
import VacansyCardSkeleton from "@/components/UI/CardSkeletons/vacancyCardSkeletons";
import VacancyDescriptionSkeleton from "@/components/UI/CardSkeletons/vacancyDescriptionSkeletons";
import useResponsiveLayout from "@/hooks/useResponsiveLayout";
import BackButton from "@/components/UI/BackButton/BackButton";
import { linkHrefApplicantFav, linkHrefVacancies } from "@/Links";

export default function Favorites() {
  const dispatch = useDispatch();
  const vacanciesList = useSelector((state) => state.vacancies.vacanciesList);
  const currentCardId = useSelector((state) => state.favPage.currentId);
  const isLoading = useSelector((state) => state.vacancies.isLoading);
  const isRender = useSelector((state) => state.favPage.isRender);

  const { isMobile, isAsideVisible, setAsideVisible } = useResponsiveLayout();
  
  const goBack = () => {
    setAsideVisible(true);
  };


  // n - количество отображаемых скелетонов
  const n = 5;

  useEffect(() => {
    dispatch(getVacanciesListForApplicant({ is_favorited: true }));
    dispatch(getVacancyForApplicant(currentCardId));
  }, []);

  useEffect(() => {
    dispatch(getVacanciesListForApplicant({ is_favorited: true }));
    dispatch(getVacancyForApplicant(currentCardId));
  }, [isRender]);

  useEffect(() => {
    dispatch(getVacancyForApplicant(currentCardId));
  }, [currentCardId]);

  return (
    <main className={styles.main}>
      {/* <nav className={styles.nav}>
        {!isMobile && <Nav page="Избранное" />}
      </nav>
      <nav className={styles.nav}>
        {isMobile && !isAsideVisible && currentCardId && 
          <Nav 
            page="Карточка вакансии" 
            isFavorite={true}
            onFavoritesClick={() => setAsideVisible(true)}
          />
        }
      </nav> */}
      <nav className={styles.nav}>
        {!isMobile && <Nav page="Избранное" />}
        {isMobile && !isAsideVisible && currentCardId && (
          <Nav 
            page="Карточка вакансии" 
            isFavorite={true}
            onFavoritesClick={() => setAsideVisible(true)}
          />
        )}
      </nav>
      <div className={styles.container}>
        {isMobile ? (
          isAsideVisible ? (
            <aside className={styles.container__aside}>
              {isLoading ? (
                [...Array(n)].map((_, index) => <VacansyCardSkeleton key={index} />)
              ) : (
                <>
                  <div className={styles.backBtn_container}>
                    <div className={styles.backBtn}>
                      <BackButton
                        isMobile={isMobile}
                        isAsideVisible={isAsideVisible}
                        linkToBack={linkHrefVacancies}
                        nameLink="Избранное"
                      />
                    </div>
                  </div>
                  {vacanciesList.length > 0 ? (
                    <>
                      {vacanciesList.map((item, index) => {
                        return (
                          <EmployerCard 
                            key={item.id}
                            index={index} 
                            item={item} 
                            onOptionClick={() => setAsideVisible(false)}
                          />
                        );
                      })}
                    </>
                  ) : (
                    <div className={styles.container__aside__message_mobile}>
                      <h2 className={styles.container__aside__message__txt_mobile}>
                        Добавьте вакансию в избранное, чтобы не потерять контакты
                      </h2>
                    </div>
                  )}
                </>
              )}
            </aside>
          ) : (
            <div className={styles.container__descBox}>
              {isLoading ? (
                <VacancyDescriptionSkeleton />
              ) : (
                <>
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
                  {currentCardId ? (
                    <VacancieDescription />
                  ) : (
                    <div className={styles.container__content}>
                      <div className={styles.container__content__Box}>
                        <p className={styles.container__content__Box__message}>
                        Выберите вакансию, чтобы увидеть больше деталей
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )
          ) : (
            <>
              <aside className={styles.container__aside}>
                {isLoading ? (
                  [...Array(n)].map((_, index) => <VacansyCardSkeleton key={index} />)
                ) : (
                  <>
                    {vacanciesList.length > 0 ? (
                      <>
                        {vacanciesList.map((item, index) => {
                          return (
                            <EmployerCard key={item.id} index={index} item={item} />
                          );
                        })}
                      </>
                    ) : (
                      <div className={styles.container__aside__message}>
                        <h2 className={styles.container__aside__message__txt}>
                          У Вас нет избранных вакансий
                        </h2>
                      </div>
                    )}
                  </>
                )}
              </aside>
              <div className={styles.container__descBox}>
                {isLoading ? (
                  <VacancyDescriptionSkeleton />
                ) : (
                  <>
                    {currentCardId ? (
                      <VacancieDescription />
                    ) : (
                      <div className={styles.container__content}>
                        <div className={styles.container__content__Box}>
                          <p className={styles.container__content__Box__message}>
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
