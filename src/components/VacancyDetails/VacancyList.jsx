import styles from "@/components/VacancyDetails/VacancyList.module.scss";
import { dateCreationFormat } from "@/helpers/dateCreationFormated";
import { linkHrefEditVacancy } from "@/Links";
import {
  getVacancyForEmployer,
  patchVacancy,
} from "@/store/API/vacanciesSlice";
import { setIsPatch } from "@/store/CompanyVacanciesSlice";
import Link from "next/link";
import { useState } from "react";
import { useDispatch } from "react-redux";

const VacancyList = ({
  vacancies,
  onVacancySelect,
  selectedVacancy,
  onOptionClick,
}) => {
  const dispatch = useDispatch();

  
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
      //is_moderated: false,
      no_experience: item.no_experience,
    };
    dispatch(patchVacancy({ id, data }));
    dispatch(setIsPatch());
  };

  const publicationStatus = (vacancy) => {
    let dateCreate = 0;
    if (vacancy.activated_at === null) dateCreate = new Date(vacancy.created_at);
    else dateCreate = new Date(vacancy.activated_at);
    if (vacancy.is_active === true) return dateCreationFormat(dateCreate);
    if (vacancy.is_archieved === true) return "вакансия в архиве";
    if (vacancy.is_moderated === true) return "вакансия на модерации";
  }

  const isActive = Boolean(vacancies.is_active === true);

  const hendleRedact = (id, e) => {
    e.stopPropagation();
    dispatch(getVacancyForEmployer(id));
  };

  const hendleClickCard = (vacancy) => {
    onVacancySelect(vacancy);
    if (onOptionClick) onOptionClick();
    dispatch(getVacancyForEmployer(vacancy.id));
  };
  // Сортируем вакансии так, чтобы выбранная была первой
  const sortedVacancies = [...vacancies].sort((a, b) => {
    if (a.id === selectedVacancy?.id) return -1;
    if (b.id === selectedVacancy?.id) return 1;
    return 0;
  });
  const exp = (vacancy) => {
    if (vacancy.no_experience) return "Можно без опыта";
    else if (vacancy.experience_to > 20) return "Более 20 лет";
    else {
      const years = () => {
        if (vacancy.experience_to == 1) return "год";
        if (vacancy.experience_to <= 4) return "года";
        if (vacancy.experience_to >= 5) return "лет";
      };
      return `${vacancy.experience_from} - ${vacancy.experience_to} ${years(
        vacancy.experience_to
      )}`;
    }
  };


  return (
    <div className={styles.vacancyList}>

      {sortedVacancies.map((vacancy) => (
        <div
          key={vacancy.id}
          className={`${styles.vacancy} ${
            selectedVacancy?.id === vacancy.id ? styles.vacancy_active : ""
          }`}
          onClick={() => hendleClickCard(vacancy)}
        >
          <h3 className={`${vacancy.is_active === false ? styles.vacancy_archieved : styles.vacancy__title}`}>{vacancy.position}</h3>
          <div className={styles.vacancy__box}>
            <div className={styles.vacancy__box__row}>
              <img
                src="/images/vacancy/location.svg"
                alt="Location"
                className={styles.vacancy__box__row__img}
              />
              <p className={styles.vacancy__box__row__txt}>
                {vacancy.city || "Город не указан"}
              </p>
            </div>
            <div className={styles.vacancy__box__row}>
              <img
                src="/images/vacancy/experience.svg"
                alt="Experience"
                className={styles.vacancy__box__row__img}
              />
              <p className={styles.vacancy__box__row__txt}>{exp(vacancy)}</p>
            </div>
          </div>
          <p className={`${vacancy.is_active === false ? styles.vacancy_salary_archieved : styles.vacancy__salary}`}>
            {vacancy.salary_from ? vacancy.salary_from.toLocaleString() : "ЗП не указана"} ₽
          </p>
          <div className={styles.vacancy__footer}>
            <p className={styles.vacancy__footer__txt}>{publicationStatus(vacancy)}</p>
            <div className={styles.vacancy__footer__icons}>
              {vacancy.is_archieved === false && (
                <img
                  src="/images/vacancy/archive.svg"
                  alt="Archive"
                  className={styles.vacancy__footer__icons__icon}
                  onClick={(e) => handleArhivate(vacancy, e)}
                />
              )}
            
              {/* <Link
                href={linkHrefEditVacancy}
                onClick={(e) => hendleRedact(vacancy.id, e)}
              >
                <img
                  src="/images/vacancy/edit.svg"
                  alt="Edit"
                  className={styles.vacancy__footer__icons__icon}
                />
              </Link> */}
              {vacancy.is_moderated === true && (
                <Link
                  href={linkHrefEditVacancy}
                  onClick={(e) => hendleRedact(vacancy.id, e)}
                >
                  <img
                    src="/images/card/redact.svg"
                    alt="redact"
                    className={styles.card__options__icons__img}
                  />
                </Link>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VacancyList;
