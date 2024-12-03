"use client";

import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import styles from "./VacancieDescription.module.scss";
import ResponseModalForAccount from "@/components/Response/ResponseModalForAccount/ResponseModalForAccount";
import { format, schedule } from "@/helpers/formatAndScheduleCalculater";
import {
  dayOfPublication,
  getMonthString,
  getYearString,
} from "@/helpers/ageAndMonthCalculaiter";
import {
  deleteVacancyFromApplicantFavorite,
  getVacancyForApplicant,
  postVacancyToApplicantFavorite,
  setIsLoading,
} from "@/store/API/vacanciesSlice";
import { setCurrentId, setIsRender } from "@/store/favPageSlice";

const VacancieDescription = () => {
  const dispatch = useDispatch();
  const [showResponseModalAccount, setShowResponseModalAccount] =
    useState(false);
  const currentCardIndex = useSelector((state) => state.favPage.currentIndex);
  const list = useSelector((state) => state.vacancies.vacanciesList);
  const isRender = useSelector((state) => state.favPage.isRender);
  const isLoading = useSelector((state) => state.vacancies.isLoading);

  // const data = currentCardIndex ? list[currentCardIndex] : list[0];
  // const data = list.length > 0 ? list[currentCardIndex] : {};

  // useEffect(() => {
  //   console.log("dispatch!");
  // }, [isRender]);
  // console.log(data);

  // const dataDescript = dispatch(getVacancyForApplicant(list[currentCardIndex].id));
  // console.log(dataDescript);
  // no_experience qualification_requirements  responsibilities  is_favorited conditions  created_at description education_level
  // language.language  language.language_level

  // const id = data.id;
  // console.log(id);
  // const currentCardId = useSelector((state) => state.favPage.currentId);
  // console.log(currentCardId);

  // useEffect(() => {
  // dispatch(setCurrentId(id));
  // dispatch(getVacancyForApplicant(id));
  // dispatch(setIsLoading(false));
  // }, []);

  // useEffect(() => {
  //   dispatch(getVacancyForApplicant(currentCardId));
  // }, [currentCardId])
  // dispatch(getVacancyForApplicant(currentCardId));
  const currentCardId = useSelector((state) => state.favPage.currentId);
  // dispatch(getVacancyForApplicant(currentCardId));

  const currentVacancy = useSelector((state) => state.vacancies.vacancy);
  console.log(currentVacancy);

  // const data = currentVacancy.length > 0 ? currentVacancy : [];

  const data = currentVacancy;

  // const exp = data.length > 0 ? `${data.experience_from}-${data.experience_to} ${getYearString(data.experience_to)}`: '';

  const hendleLike = (id, e) => {
    // e.stopPropagation();
    if (data.is_favorited === true) {
      dispatch(deleteVacancyFromApplicantFavorite(id));
      setIsRender();
    } else {
      dispatch(postVacancyToApplicantFavorite(id));
      dispatch(setIsRender());
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.card__info}>
        <div className={styles.card__info__head}>
          <div className={styles.title}>
            <h3 className={styles.title__position}>{data.position}</h3>
            <a className={styles.title__logo} href="#">
              <img
                className={styles.title__logo__img}
                // src={data? `${data.employer.logo}` : "/images/card/avatars_def/logo_def_company1.svg"}
                src="/images/card/avatars_def/logo_def_company1.svg"
                // src={`${data.employer.logo}`}
                alt="logo"
              />

              <p className={styles.title__logo__company}>
                {data.employer.company_name}
              </p>
              <img
                className={styles.title__logo__chevron}
                src="/images/card/chevron.svg"
                alt="arrow"
              />
            </a>
          </div>
          <div className={styles.extra}>
            <div className={styles.extra__box}>
              <img
                className={styles.extra__box__img}
                src="/images/card/location.svg"
                alt="location"
              />
              <p className={styles.extra__box__title}>
                {data.city}, {data.address}
              </p>
            </div>
            <div className={styles.extra__box}>
              <img
                className={styles.extra__box__img}
                src="/images/card/experience.svg"
                alt="experience"
              />
              <p className={styles.extra__box__title}>
                Опыт работы:{" "}
                {data.no_experience
                  ? "нет опыта"
                  : `${data.experience_from}-${
                      data.experience_to
                    } ${getMonthString(data.experience_to)}`}
              </p>
            </div>
            <p className={styles.extra__box}>
              {dayOfPublication(data.created_at)}
            </p>
          </div>
        </div>
        <div className={styles.card__info__bottom}>
          <button
            className={styles.card__info__bottom__btn}
            onClick={() => setShowResponseModalAccount(true)}
          >
            Откликнуться
          </button>
          <button
            className={styles.card__info__bottom__like}
            onClick={(e) => hendleLike(data.id, e)}
          >
            <img
              className={styles.card__info__bottom__like}
              src={
                data.is_favorited
                  ? "/images/card/hearts-fill.png"
                  : "/images/card/heart.svg"
              }
              alt="like"
            />
          </button>
          {showResponseModalAccount && (
            <ResponseModalForAccount
              onClose={() => setShowResponseModalAccount(false)}
            />
          )}
        </div>
      </div>

      <div className={styles.card__description}>
        <p className={styles.card__description__info}>
          {data.description}
          {/* Мы ИТ-компания Экосистемы Сбера и работаем под брендом СберАналитика.
          СберАналитика – это аналитическая платформа, продукты которой помогают
          нашим клиентам открывать и развивать бизнес, изучать конкурентов,
          управлять рисками и оценивать аудиторию. На данный момент у нас
          открыта вакансия аналитик данных в команду, которая занимается
          страховыми и корпоративными продуктами. Продукт - витрины данных по
          продуктам управления благосостоянием */}
        </p>
        <div className={styles.smallBox}>
          <div className={styles.smallBox__header}>
            <h2 className={styles.smallBox__header__title}>График и формат</h2>
            <span className={styles.smallBox__header__period}></span>
          </div>
          <div className={styles.smallBox__content}>
            <div className={styles.smallBox__content__str}>
              <p className={styles.smallBox__content__str__title}>график</p>
              <p className={styles.smallBox__content__str__data}>
                {/* {data.work_schedule} */}
                {schedule(data.work_schedule)}
              </p>
            </div>
            <div className={styles.smallBox__content__str}>
              <p className={styles.smallBox__content__str__title}>формат</p>
              <p className={styles.smallBox__content__str__data}>
                {format(data.work_format)}
                {/* {data.work_format} */}
              </p>
            </div>
          </div>
        </div>
        <div className={styles.smallBox}>
          <div className={styles.smallBox__header}>
            <h2 className={styles.smallBox__header__title}>Требования</h2>
            <span className={styles.smallBox__header__period}></span>
          </div>
          <div className={styles.smallBox__content}>
            <p className={styles.smallBox__content__str}>
              {data.qualification_requirements}
              {/* — Аналитический склад
              ума; */}
            </p>
            {/* <p className={styles.smallBox__content__str}>
              {" "}
              — Основной стек: SQL, Hadoop/Spark/Hive, Confluence, JIRA, Другие
              СУБД 
            </p>*/}
          </div>
        </div>
        <div className={styles.bigBox}>
          <div className={styles.bigBox__header}>
            <h2 className={styles.bigBox__header__title}>Обязанности</h2>
            <span className={styles.bigBox__header__period}></span>
          </div>
          <div className={styles.bigBox__content}>
            {data.responsibilities}
            {/* — Работа с входящими
            бизнес-требованиями;<br></br>— Поиск и профилирование источников
            данных;<br></br>— Разработка прототипа витрины данных;<br></br>—
            Оформление требований для разработки;
            <br></br>— Тестирование разработанного функционала;<br></br>—
            Формирование требований к качеству данных;<br></br>— Выполнение
            функций 3ЛС по инцидентам<br></br> */}
          </div>
        </div>
        <div className={styles.bigBox}>
          <div className={styles.bigBox__header}>
            <h2 className={styles.bigBox__header__title}>Условия</h2>
            <span className={styles.bigBox__header__period}></span>
          </div>
          <div className={styles.bigBox__content}>
            {data.conditions}
            {/* — Оформление в штат по ТК РФ;<br></br>—
            Годовой бонус по результатам работы;<br></br>— Офис Поклонная ул.,
            3, корпус А, БЦ «Poklonka Place»;<br></br>— Скидки от участников и
            партнеров Экосистемы;
            <br></br>— Интересные, сложные, амбициозные задачи<br></br> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VacancieDescription;
