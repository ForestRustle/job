"use client";

import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import styles from "./VacancyCard.module.scss";
// import { calcDaysLeft } from "@/helpers/ageAndMonthCalculaiter";
import { dateCreationFormat } from "@/helpers/dateCreationFormated";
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

const VacancyCard = (props) => {
  const dispatch = useDispatch();
  const router = useRouter();
  // const modeStep = useSelector((state) => state.vacancies.modeStep);
  const item = props.item;
  const isActive = Boolean(item.is_active === true);
  const isModerated = Boolean(item.is_moderated === true);
  // Стэйт для открытия/закрытия карточки удаления вакансии
  const [isDelCard, setIsDelCard] = useState(false);

  const publicationStatus = (item) => {
    let dateCreate = 0;
    if (item.activated_at === null) dateCreate = new Date(item.created_at);
    else dateCreate = new Date(item.activated_at);
    // if(item.is_active) return calcDaysLeft(item.created_at); //Возвращает количество дней, оставшихся до архивации
    if (item.is_active === true) return dateCreationFormat(dateCreate);
    if (item.is_archieved === true) return "вакансия в архиве";
    if (item.is_moderated === true) return "вакансия на модерации";
  };

  const years = () => {
    if (item.experience_to == 1) return "год";
    if (item.experience_to <= 4) return "года";
    if (item.experience_to >= 5) return "лет";
  };

  const handleArhivate = (item, e) => {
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
    dispatch(patchVacancy({ id, data }));
    dispatch(setIsPatch());
  };

  const handleActivate = (item, e) => {
    e.stopPropagation();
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
    dispatch(patchVacancy({ id, data }));
    dispatch(setIsPatch());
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
            <h2
              className={`${styles.card__title} ${
                !isActive ? styles.card__archive : ""
              }`}
            >
              {item.position}
            </h2>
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
                {publicationStatus(item)}
              </p>
              
              {/* {isActive || isModerated ? (
                <div className={styles.card__options__icons}>
                  <img
                    src="/images/card/archive.svg"
                    alt="archive"
                    className={styles.card__options__icons__img}
                    onClick={(e) => handleArhivate(item, e)}
                  />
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
                </div>
              ) : (
                <div className={styles.card__options__icons}>
                  <img
                    src="/images/card/restore_trash.svg"
                    alt="archive"
                    className={styles.card__options__icons__img}
                    onClick={(e) => handleActivate(item, e)}
                  />
                  <img
                    src="/images/card/trash.svg"
                    alt="delete"
                    className={styles.card__options__icons__img}
                    onClick={(e) => openDeleteModal(e)}
                  />
                </div>
              )} */}

              {isActive && (
                <img
                  src="/images/card/archive.svg"
                  alt="archive"
                  className={styles.card__options__icons__img}
                  onClick={(e) => handleArhivate(item, e)}
                />
              )}

              {isModerated && (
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

              {!isActive && !isModerated && (
                <>
                  <img
                    src="/images/card/restore_trash.svg"
                    alt="archive"
                    className={styles.card__options__icons__img}
                    onClick={(e) => handleActivate(item, e)}
                  />
                  <img
                    src="/images/card/trash.svg"
                    alt="delete"
                    className={styles.card__options__icons__img}
                    onClick={(e) => openDeleteModal(e)}
                  />
                </>
              )}
            </div>
          </div>
        // </Link>
      )}
    </>
  );
};

export default VacancyCard;
