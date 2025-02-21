import styles from "@/components/VacancyDetails/VacancyList.module.scss";
import { linkHrefEditVacancy } from "@/Links";
import { getVacancyForEmployer, patchVacancy } from "@/store/API/vacanciesSlice";
import { setIsPatch } from "@/store/CompanyVacanciesSlice";
import Link from "next/link";
import { useDispatch } from "react-redux";

const VacancyList = ({ vacancies, onVacancySelect, selectedVacancy, onOptionClick }) => {
  const dispatch = useDispatch();
  // const formatSalary = (from, to) => {
  //   if (from && to) {
  //     return `${from.toLocaleString()} - ${to.toLocaleString()} ₽`;
  //   } else if (from) {
  //     return `от ${from.toLocaleString()} ₽`;
  //   } else if (to) {
  //     return `до ${to.toLocaleString()} ₽`;
  //   }
  //   return "Зарплата не указана";
  // };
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

  const hendleRedact = (id, e) => {
    e.stopPropagation();
    dispatch(getVacancyForEmployer(id));
    
    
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
    <aside className={styles.vacancyList}>
      {sortedVacancies.map((vacancy) => (
        <div
          key={vacancy.id}
          className={`${styles.vacancyItem} ${
            selectedVacancy?.id === vacancy.id ? styles.active : ""
          }`}
          onClick={() => {
            onVacancySelect(vacancy);
            if (onOptionClick) onOptionClick();
          }}
        >
          <h3 className={styles.vacancy_title}>{vacancy.position}</h3>
          <div className={styles.box}>
          <div className={styles.box__row}>
            <img src="/images/vacancy/location.svg" alt="Location" />
            <p className={styles.location}>
              {vacancy.city || "Город не указан"}
            </p>
          </div>
          <div className={styles.box__row}>
            <img src="/images/vacancy/experience.svg" alt="Experience" />
            <p className={styles.experience}>{exp(vacancy)}</p>
          </div>
          </div>
          <p className={styles.salary}>
            {vacancy.salary_from.toLocaleString()} ₽
          </p>
          <p className={styles.left_days}>Срок не указан</p>
          <div className={styles.icons}>
            <img
              src="/images/vacancy/archive.svg"
              alt="Archive"
              className={styles.icon}
              onClick={(e) => handleArhivate(vacancy, e)}
            />
             <Link
                  href={linkHrefEditVacancy}
                  onClick={(e) => hendleRedact(vacancy.id, e)}
                >
            <img
              src="/images/vacancy/edit.svg"
              alt="Edit"
              className={styles.icon}
            />
            </Link> 
          </div>
        </div>
      ))}
    </aside>
  );
};

export default VacancyList;
