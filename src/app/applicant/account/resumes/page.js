"use client";

import Nav from "@/components/Nav/Nav";
import CardList from "@/components/UI/CardList/CardList";

import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./page.module.scss";
import useResponsiveLayout from "@/hooks/useResponsiveLayout";
import BackButton from "@/components/UI/BackButton/BackButton";
import CardDetailSkeleton from "@/components/UI/CardSkeletons/CardDetailSkeleton";
import CardListSkeleton from "@/components/UI/CardListSkeleton/CardListSkeleton";
import { adaptResumesToVacancies } from "@/utils/resumeAdapter";
import { setAsideVisible } from "@/store/uiSlice";
import ResumeDescription from "@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription";
import { getMyResumes } from "@/store/API/resumeSlice";

const ResumePage = () => {
  const dispatch = useDispatch();

  const selectedResumeStore = useSelector((state) => state.resume.selectedResume);
  const isLoading = useSelector((state) => state.resume.isLoading);
  const myResumes = useSelector((state) => state.resume.myResumes);
  const [selectedResume, setSelectedResume] = useState(() => selectedResumeStore);

  const { isMobile } = useResponsiveLayout();
  const isAsideVisible = useSelector((state) => state.ui.isAsideVisible);

  const goBack = () => {
    dispatch(setAsideVisible(true));
  };

  // Загружаем все резюме при монтировании компонента
  useEffect(() => {
    dispatch(getMyResumes());
  }, [dispatch]);

  // Получаем массив резюме из стейта и адаптируем
  // useMemo пересчитает только когда myResumes изменится
  const adaptedResumes = useMemo(() => {
    const resumesArray = (Array.isArray(myResumes) ? myResumes : []);
    return adaptResumesToVacancies(resumesArray);
  }, [myResumes]);

  useEffect(() => {
    setSelectedResume(selectedResumeStore);
  }, [selectedResumeStore]);

  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Резюме" isResume={true} />
      </nav>
      <>
        {isMobile ? (
          isAsideVisible ? (
            <div className={styles.container}>
              <aside>
                {isLoading ? (
                  <CardListSkeleton />
                ) : (
                  <CardList
                    vacancies={adaptedResumes}
                    selectedVacancy={selectedResume}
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
                  nameLink="Карточка резюме"
                  customClassName="goBack_resumes"
                />
              </div>
              <div>
                {selectedResume && (
                  <ResumeDescription />
                )}
              </div>
            </div>
          )
        ) : (
          // desktop
          <div className={styles.container}>
            <aside>
              {isLoading ? (
                <CardListSkeleton />
              ) : (
                <CardList
                  vacancies={adaptedResumes}
                  selectedVacancy={selectedResume}
                />
              )}
            </aside>

            <div className={styles.detailsBlock}>
              {isLoading ? (
                <CardDetailSkeleton />
              ) : (
                (selectedResume && (
                  <ResumeDescription />
                )) || (
                  <div className={styles.empty}>
                    <div className={styles.empty__message}>
                      <p className={styles.empty__message__txt}>
                        Выберите резюме, чтобы увидеть больше деталей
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

export default ResumePage;

