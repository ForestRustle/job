"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import styles from "./CompanyVacancies.module.scss";
import Link from "next/link";
import {
  setActiveVacancies,
  setAllVacancies,
  setArchivedVacancies,
  setCurrentVacancies,
  setIsPatch,
  setModeratedVacancies,
  setModeStep,
} from "@/store/CompanyVacanciesSlice";
import { getAllFilteredVacancies } from "@/utils/vacancyFilters";
import ModalDelVacancy from "@/components/modals/ModalDelVacancy/ModalDelVacancy";
import { linkHrefCreateVacancy } from "@/Links";
import { cleanForm, deleteAllArchivedVacancies, getVacanciesListForEmployer } from "@/store/API/vacanciesSlice";
import VacansyCompanyCardSkeleton from "@/components/UI/VacancyCard/Skelertons/VacancyCompanyCardSkeletons";
import VacancyCard from "@/components/UI/VacancyCard/VacancyCard.js";
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import ModalModerationWarning from '@/components/modals/ModalModerationWarning/ModalModerationWarning';
import { closeWarningModal } from "@/store/formSlice";
import { patchVacancy } from "@/store/API/vacanciesSlice";
import { useEditVacancy } from "@/contexts/EditVacancyContext";

const CompanyVacancies = () => {
  const dispatch = useDispatch();
  const { isMobile } = useResponsiveLayout();
  // Получаем из store modeStep - название активной вкладки

  // const modeStep = useSelector((state) => state.companyVacancies.modeStep);
  // const isPatch = useSelector((state) => state.companyVacancies.isPatch);
  // const vacanciesList = useSelector((state) => state.vacancies.vacanciesList);

  const buttonsList = ["Все вакансии", "Активные", "Архивные", "На модерации"];
  const n = 5;

  // Стэйт для открытия/закрытия модального окна удаления всех архивных вакансий
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState(null);
  const {publish, setPublish} = useEditVacancy();
  const openWarningModal = useSelector((state) => state.form.openWarningModal);

  // Стэйт для отображения скелетонов
  // const isLoading = useSelector((state) => state.vacancies.isLoading);

  const selectedState = useSelector((state) => ({
    modeStep: state.companyVacancies.modeStep,
    isPatch: state.companyVacancies.isPatch,
    vacanciesList: state.vacancies.vacanciesList,
    isLoading: state.vacancies.isLoading,
    currentVacancies: state.companyVacancies.currentVacancies,
  }), shallowEqual);
  
  const memoizedState = useMemo(() => selectedState, [selectedState]);
  
  const { modeStep, isPatch, vacanciesList, isLoading, currentVacancies } = memoizedState;


  useEffect(() => {
    dispatch(setModeStep("Все вакансии"));
    //Получаем массив вакансий из бэка и сохраняем в store 
    dispatch(getVacanciesListForEmployer([]));
  }, []);
  useEffect(() => {
    //Получаем массив вакансий из бэка и сохраняем в store
    dispatch(getVacanciesListForEmployer([]));
  }, [isPatch]);
  useEffect(() => {
    dispatch(setAllVacancies(vacanciesList));

    // Используем хелпер для фильтрации
    const filteredVacancies = getAllFilteredVacancies(vacanciesList);
    
    dispatch(setActiveVacancies(filteredVacancies.activeVacancies));
    dispatch(setArchivedVacancies(filteredVacancies.archivedVacancies));
    dispatch(setModeratedVacancies(filteredVacancies.moderatedVacancies));
    dispatch(setCurrentVacancies());
  }, [vacanciesList]);

  
  useEffect(() => {
    dispatch(setCurrentVacancies());
  }, [modeStep]);

  const handleChangeMode = (mode) => {
    dispatch(setModeStep(mode));
  };
  const hendelDelete = () => {
    // Удаляем все архивные вакансии с сервера
    dispatch(deleteAllArchivedVacancies());
    // Запускаем получение нового листа вакансий с бэка
    dispatch(setIsPatch());
    setIsOpen(false);
  };
  const hendleCloseModal = () => {
    setIsOpen(false);
  };

  // Находим выбранную карточку для получения её данных
  const selectedItem = currentVacancies.find(item => item.id === selectedCardId);
  
  const handleConfirm = async () => {
    if (selectedItem) {
      dispatch(closeWarningModal());
      setSelectedCardId(null);
      
      const data = {
        position: selectedItem.position,
        description: selectedItem.description,
        qualification_requirements: selectedItem.qualification_requirements,
        responsibilities: selectedItem.responsibilities,
        address: selectedItem.address,
        city: selectedItem.city,
        conditions: selectedItem.conditions,
        education_level: selectedItem.education_level,
        experience_from: selectedItem.experience_from,
        experience_to: selectedItem.experience_to,
        publish: publish,
        no_experience: selectedItem.no_experience,
      };
      
      try {
        await dispatch(patchVacancy({ id: selectedItem.id, data })).unwrap();
        dispatch(setIsPatch());
      } catch (error) {
        console.error('Ошибка при обновлении вакансии:', error);
      }
    }
  };

  return (
    <>
      {(!isMobile || !openWarningModal) && (
        <div className={styles.container}>
          <div className={styles.container_vacancies}>
            {isOpen ? (
              <ModalDelVacancy
                open={isOpen}
                hendelDelete={hendelDelete}
                hendleCloseModal={hendleCloseModal}
              />
            ) : null}
  
            <div className={styles.container__buttons}>
              {buttonsList.map((button, index) => (
                <div
                  key={index}
                  className={`${styles.container__buttons__button} ${
                    modeStep === button ? styles.container__buttons__button_active : ""
                  }`}
                  onClick={() => handleChangeMode(button)}
                >
                  {button === "Все вакансии" && isMobile ? "Все" : button}
                </div>
              ))}
            </div>
  
            {modeStep === "Архивные" ? (
              <p
                className={`${styles.container__delBtn} ${
                  currentVacancies.length === 0 ? styles.container__hidden : ""
                }`}
                onClick={() => setIsOpen(true)}
              >
                Удалить все архивные вакансии
              </p>
            ) : null}
  
            <div className={styles.container__content}>
              {!currentVacancies || currentVacancies.length === 0 ? (
                <p className={styles.container__content__message}>Нет вакансий</p>
              ) : isLoading ? (
                [...Array(n)].map((_, index) => <VacansyCompanyCardSkeleton key={index} />)
              ) : (
                <>
                  <div
                    className={
                      modeStep === "Все вакансии" || modeStep === "Активные"
                        ? styles.container__content__addBlock
                        : styles.container__hidden
                    }
                  >
                    <p className={styles.addBlock__title}>Добавить новую вакансию</p>
                    <Link className={styles.addBlock__button} href={linkHrefCreateVacancy}>
                      <img
                        src="/images/card/plus.png"
                        alt="add vacancy"
                        className={styles.addBlock__button}
                        onClick={() => dispatch(cleanForm())}
                      />
                    </Link>
                  </div>
  
                  {currentVacancies.map((item) => (
                    <VacancyCard
                      key={item.id}
                      item={item}
                      onCardSelect={setSelectedCardId}
                      setPublish={setPublish}
                    />
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}
  
      <ModalModerationWarning
        open={openWarningModal}
        handleClose={() => {
          dispatch(closeWarningModal());
          setSelectedCardId(null);
        }}
        handleConfirm={handleConfirm}
        isArchived={selectedItem?.is_archieved || false}
      />
    </>
  );
  
};

export default CompanyVacancies;
