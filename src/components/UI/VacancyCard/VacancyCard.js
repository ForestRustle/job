"use client";

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import styles from "./VacancyCard.module.scss";
import { dateFormat } from "@/helpers/dateCreationFormated";
import {
  deleteVacancy,
  getVacancyForEmployer,
  patchVacancy,
} from "@/store/API/vacanciesSlice";
import { linkHrefAccountVacancy, linkHrefEditVacancy } from "@/Links";
import Link from "next/link";
import { formatNumWithSpaces } from "@/helpers/formatNumberInput";
import { setIsPatch } from "@/store/CompanyVacanciesSlice";
import { useRouter } from 'next/navigation';
import { setFirstPageForm } from "@/store/pageSlice";
import { setStep } from "@/store/progressSlice";
import { removeFormState } from "@/utils/formStateStorage";
import ModalModerationWarning from '@/components/modals/ModalModerationWarning/ModalModerationWarning';


const VacancyCard = (props) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const item = props.item;
  const isActive = Boolean(item.is_active === true);
  const isModerated = Boolean(item.is_moderated === true);
  const isArchieved = Boolean(item.is_archieved === true);
  // Стэйт для открытия/закрытия карточки удаления вакансии
  const [isDelCard, setIsDelCard] = useState(false);
  const [openWarningModal, setOpenWarningModal] = useState(false);

  const statusInfo = (item) => {
    let dateCreate = 0;
    if (item.activated_at === null) dateCreate = new Date(item.created_at);
    else dateCreate = new Date(item.activated_at);
    if (item.is_active === true) return `Осталось ${calcDaysLeft(dateCreate)} дней`;
    if (item.is_archieved === true) return "Вакансия в архиве";
    if (item.is_moderated === true) return "вакансия на модерации";
  };

  const statusDate = (item) => {
    let dateCreate = 0;
    if (item.activated_at === null) dateCreate = new Date(item.created_at);
    else dateCreate = new Date(item.activated_at);
    return dateFormat(dateCreate);
  };

  const calcDaysLeft = (date) => {
    let currentDate = Date.parse(new Date());
    let days = (currentDate - Date.parse(date)) / 86400000; //86400000 - ms в дне
    let result = 30 - Math.round(days);
    return result;
  };

  const years = () => {
    if (item.experience_to == 1) return "год";
    if (item.experience_to <= 4) return "года";
    if (item.experience_to >= 5) return "лет";
  };

  const handleArhivate = async (item, e) => {
    e.stopPropagation();
    let id = item.id;
    let data = {
      position: item.position,
      description: item.description,
      qualification_requirements: item.qualification_requirements,
      responsibilities: item.responsibilities,
      address: item.address,
      city: item.city,
      conditions: item.conditions,
      education_level: item.education_level,
      experience_from: item.experience_from,
      experience_to: item.experience_to,
      is_active: false,
      is_archieved: true,
      // is_moderated: false,
      no_experience: item.no_experience,
    };
    
    try {
      await dispatch(patchVacancy({ id, data })).unwrap();
      dispatch(setIsPatch());
    } catch (error) {
      console.error('Ошибка при архивации вакансии:', error);
    }
  };

  const handleActivate = (e) => {
    e.stopPropagation();
    setOpenWarningModal(true);
  };

  // Функция для подтверждения активации вакансии
  const handleConfirmActivate = async () => {
    setOpenWarningModal(false);
    
    let data = {
      is_active: true,
      is_archieved: false,
      // is_moderated: false,
      position: item.position,
      description: item.description,
      qualification_requirements: item.qualification_requirements,
      responsibilities: item.responsibilities,
      address: item.address,
      city: item.city,
      conditions: item.conditions,
      education_level: item.education_level,
      experience_from: item.experience_from,
      experience_to: item.experience_to,
      no_experience: item.no_experience,
    };
    let id = item.id;
    
    try {
      await dispatch(patchVacancy({ id, data })).unwrap();
      dispatch(setIsPatch());
    } catch (error) {
      console.error('Ошибка при активации вакансии:', error);
    }
  };

  const openDeleteModal = (e) => {
    e.stopPropagation();
    setIsDelCard(true);
  };

  const closeDeleteModal = () => {
    setIsDelCard(false);
  };

  const hendleRedact = (id, e) => {
    e.stopPropagation();
    dispatch(setFirstPageForm());
    dispatch(setStep(0));
    removeFormState();
    localStorage.setItem("selectedVacancyId", id);
    dispatch(getVacancyForEmployer(id));
  };

  const handleDelete = (id) => {
    dispatch(deleteVacancy(id));
    // Запускаем получение нового листа вакансий с бэка
    dispatch(setIsPatch());
    setIsDelCard(false);
  };



  const hendlelink = (id, e) => {
    e.stopPropagation();
    dispatch(getVacancyForEmployer(id));
    localStorage.setItem("selectedVacancyId", id);
    router.push(linkHrefAccountVacancy);
  };


  return (
    <>
      {/* Модальное окно предупреждения о модерации */}
      <ModalModerationWarning
        open={openWarningModal}
        handleClose={() => setOpenWarningModal(false)}
        handleConfirm={handleConfirmActivate}
        isArchived={isArchieved}
      />
      
      {isDelCard ? (
        <div className={styles.delCard}>
          <h2 className={styles.delCard__header}>Удалить вакансию</h2>
          <div className={styles.delCard__footer}>
            <div
              className={styles.delCard__footer__left}
              onClick={() => handleDelete(item.id)}
            >
              <img
                className={styles.delCard__footer__left__img}
                src="/images/card/trash.svg"
                alt="delete"
              />
              <p className={styles.delCard__footer__left__txt}>Удалить</p>
            </div>
            <button
              className={styles.delCard__footer__right}
              onClick={() => closeDeleteModal()}
            >
              Отмена
            </button>
          </div>
        </div>
      ) : (
        // <Link
        //   href={item.is_active ? linkHrefAccountVacancy : "#"}
        //   className={styles.link}
        // >
          <div className={styles.card} onClick={(e) => hendlelink(item.id, e)}>
            <div className={styles.card__header}>
              <h2
                className={`${styles.card__title} ${
                  !isActive ? styles.card__archive : ""
                }`}
              >
                {item.position}
              </h2>
              <div className={styles.card__actions}>
                {isActive && (
                  <img
                    src="/images/card/archive.svg"
                    alt="archive"
                    className={styles.card__options__icons__img}
                    onClick={(e) => handleArhivate(item, e)}
                  />
                )}

                {isArchieved && (
                  <img
                    src="/images/card/active.png"
                    alt="active"
                    className={styles.card__options__icons__img}
                    onClick={(e) => handleActivate(item, e)}
                  />
                )}

                {/* Кнопка редактирования для активных и архивированных вакансий */}
                {(isActive || isArchieved) && (
                  <Link
                    href={linkHrefEditVacancy}
                    onClick={(e) => hendleRedact(item.id, e)}
                  >
                    <img
                      src="/images/card/redact.svg"
                      alt="redact"
                      className={styles.card__options__icons__img}
                    />
                  </Link>
                )}

                {/* Кнопка удаления для всех статусов кроме неактивных */}
                {(isActive || isArchieved || isModerated) && (
                  <img
                    src="/images/card/trash.svg"
                    alt="delete"
                    className={styles.card__options__icons__img}
                    onClick={(e) => openDeleteModal(e)}
                  />
                )}
              </div>
            </div>
            <div className={styles.card__content}>
              <div className={styles.data}>
                <img
                  className={styles.data__img}
                  src="/images/card/location.svg"
                  alt="location"
                />
                <p className={styles.data__title}>
                  {item.remote_is_available ? "Можно удалённо" : `${item.city}`}
                  {/* ${item.address} */}
                </p>
              </div>
              <div className={styles.data}>
                <img
                  className={styles.data__img}
                  src="/images/card/experience.svg"
                  alt="experience"
                />
                <p className={styles.data__title}>
                  {item.no_experience
                    ? "Можно без опыта"
                    : `${item.experience_from}-${
                        item.experience_to
                      } ${years()}`}
                </p>
              </div>
            </div>
            <p
              className={`${styles.card__salary} ${
                !isActive ? styles.card__archive : ""
              }`}
            >
              {formatNumWithSpaces(item.salary_from)} ₽
              {/*  {item.salary_from.toLocaleString()} ₽ */}
            </p>
            <div className={styles.card__options}>
              <p
                className={
                  isActive 
                    ? styles.card__options__days
                    : `${styles.card__options__days} ${styles.card__options__archive}`
                }
              >
                {statusInfo(item)}
              </p>
              <p
                className={
                  isActive || isArchieved || isModerated
                    ? styles.card__options__days
                    : `${styles.card__options__days} ${styles.card__options__archive}`
                }
              >
                {statusDate(item)}
              </p>
            </div>
          </div>
        // </Link>
      )}
    </>
  );
};

export default VacancyCard;
