"use client";

import Nav from "@/components/Nav/Nav";
import VacancyDetails from "@/components/VacancyDetails/VacancyDetails";
import CardList from "@/components/UI/CardList/CardList";
import {
  getResumeDetailById,
} from "@/store/API/resumeSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./page.module.scss";
import useResponsiveLayout from "@/hooks/useResponsiveLayout";
import BackButton from "@/components/UI/BackButton/BackButton";
import VacancyDetailSkeleton from "@/components/VacancyDetails/Skeletones/VacancyDetailsSkeletones";
import CardListSkeleton from "@/components/UI/CardListSkeleton/CardListSkeleton";
import { adaptResumesToVacancies } from "@/utils/resumeAdapter";
import { setSelectedVacancyStore } from "@/store/API/resumeSlice";
import { setAsideVisible } from "@/store/uiSlice";
import ResumeDescription from "@/components/UI/Descriptions/ResumeDescriptions/ResumeDescription";

const ResumePage = () => {
  const dispatch = useDispatch();

  const selectedResumeStore = useSelector((state) => state.resume.selectedResume);
  const isLoading = useSelector((state) => state.resume.isLoading);
  const resumeIds = useSelector((state) => state.accountUser.applicant.resume_ids || []);
  const [selectedResume, setSelectedResume] = useState(() => selectedResumeStore);
  const [loadedResumes, setLoadedResumes] = useState([]);

  const { isMobile } = useResponsiveLayout();
  const isAsideVisible = useSelector((state) => state.ui.isAsideVisible);

  const goBack = () => {
    dispatch(setAsideVisible(true));
  };

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 580px)").matches;

    if (!isAsideVisible && isMobile) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }, [isAsideVisible]);

  // Загружаем резюме по ID
  useEffect(() => {
    if (resumeIds && resumeIds.length > 0) {
      const loadResumes = async () => {
        const resumes = [];
        for (const id of resumeIds) {
          try {
            const result = await dispatch(getResumeDetailById(id)).unwrap();
            if (result) {
              resumes.push(result);
            }
          } catch (error) {
            console.error(`Ошибка загрузки резюме ${id}:`, error);
          }
        }
        setLoadedResumes(resumes);
      };
      loadResumes();
    }
  }, [resumeIds, dispatch]);

  // Адаптируем резюме к формату вакансий для VacancyList
  const adaptedResumes = adaptResumesToVacancies(loadedResumes);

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
                  <VacancyDetails vacancy={selectedResume} isResume={true} />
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
                <VacancyDetailSkeleton />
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

