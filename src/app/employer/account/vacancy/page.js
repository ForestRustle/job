"use client";

import Nav from "@/components/Nav/Nav";
import VacancyDetails from "@/components/VacancyDetails/VacancyDetails";
import VacancyList from "@/components/VacancyDetails/VacancyList";
import {
  getVacanciesListForEmployer,
  getVacancyForEmployer,
} from "@/store/API/vacanciesSlice";
import { useEffect, useState } from "react";
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import styles from "./page.module.scss";
import useResponsiveLayout from "@/hooks/useResponsiveLayout";
import BackButton from "@/components/UI/BackButton/BackButton";
import VacancyDetailSkeleton from "@/components/VacancyDetails/Skeletones/VacancyDetailsSkeletones";
import VacancyListSkeleton from "@/components/VacancyDetails/Skeletones/VacancyListSkeletones";
import { setCurrentId } from "@/store/favPageSlice";
import ModalModerationWarning from "@/components/modals/ModalModerationWarning/ModalModerationWarning";
import { closeWarningModal } from "@/store/formSlice";
import { patchVacancy } from "@/store/API/vacanciesSlice";
import { setIsPatch } from "@/store/CompanyVacanciesSlice";


const VacancyPage = () => {
  const dispatch = useDispatch();

  const isLoading = useSelector((state) => state.vacancies.isLoading);
  const isPatch = useSelector((state) => state.companyVacancies.isPatch);
  const vacanciesList = useSelector((state) => state.vacancies.vacanciesList, shallowEqual);
  const publish = useSelector((state)=>state.vacancies.publish);

  const currentId = useSelector((state) => state.favPage.currentId);
  const selectedVacancyStore = useSelector((state) => state.vacancies.selectedVacancy);
  const openWarning = useSelector((state) => state.form.openWarningModal);


  useEffect(() => {
    if (currentId && vacanciesList.length > 0) {
      const vacancy = vacanciesList.find((v) => v.id === currentId || v.id === Number(currentId));
      if (vacancy && vacancy.id !== selectedVacancy?.id) {
        setSelectedVacancy(vacancy);
      }
    }
  }, [currentId, vacanciesList]);


    

  const [selectedVacancy, setSelectedVacancy] = useState(() => selectedVacancyStore);

  useEffect(() => {
    setSelectedVacancy(selectedVacancyStore);
  }, [selectedVacancyStore]);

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

  const handleConfirm = async () => {
    if (selectedVacancy) {
      dispatch(closeWarningModal());
      dispatch(getVacanciesListForEmployer(selectedVacancy.id));
      
      const data = {
        position: selectedVacancy.position,
        description: selectedVacancy.description,
        qualification_requirements: selectedVacancy.qualification_requirements,
        responsibilities: selectedVacancy.responsibilities,
        address: selectedVacancy.address,
        city: selectedVacancy.city,
        conditions: selectedVacancy.conditions,
        education_level: selectedVacancy.education_level,
        experience_from: selectedVacancy.experience_from,
        experience_to: selectedVacancy.experience_to,
        publish: publish,
        no_experience: selectedVacancy.no_experience,
      };
      
      try {
        await dispatch(patchVacancy({ id: selectedVacancy.id, data })).unwrap();
        dispatch(setIsPatch());
      } catch (error) {
        console.error('Ошибка при обновлении вакансии:', error);
      }
    }
  };
  return (
      <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Вакансия" isVacancy={true} />
       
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
      <ModalModerationWarning
          open={openWarning}
          handleClose={() => dispatch(closeWarningModal())}
          handleConfirm={handleConfirm}
          isArchived={Boolean(selectedVacancy?.is_archieved)}
        />
    </main>
    
  );
};

export default VacancyPage;
