"use client";

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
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
import { openWarningModal } from "@/store/formSlice";


const VacancyCard = ({item, setPublish, onCardSelect }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const isActive = Boolean(item.is_active === true);
  const isModerated = Boolean(item.is_moderated === true);
  const isArchieved = Boolean(item.is_archieved === true);
  const [isDelCard, setIsDelCard] = useState(false);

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

  const leftDays = (date) => {
    let currentDate = Date.parse(new Date());
    let days = (currentDate - Date.parse(date)) / 86400000; //86400000 - ms в дне
    let result = 30 - Math.round(days);
    return result;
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

  const handleToggleStatus = (item, e, publishValue) => {
    e.stopPropagation();
    if (onCardSelect) {
      onCardSelect(item.id);
    }
    if (setPublish) {
      setPublish(publishValue);
    }
    dispatch(openWarningModal());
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
              <p className={styles.delCard__footer__left__txt}>удалить</p>
            </div>
            <button
              className={styles.delCard__footer__right}
              onClick={() => closeDeleteModal()}
            >
              отмена
            </button>
          </div>
        </div>
      ) : (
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
                    onClick={(e) => handleToggleStatus(item, e, 0)}
                  />
                )}

                {isArchieved && (
                  <img
                    src="/images/card/active.png"
                    alt="active"
                    className={styles.card__options__icons__img}
                    onClick={(e) => handleToggleStatus(item, e, 1)}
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
                { isArchieved ?<span>до удаления: {leftDays(item.archived_at ?? item.created_at)} дней</span> : statusDate(item)}
              </p>
            </div>
          </div>
        )}
    </>
  );
};

export default VacancyCard;
