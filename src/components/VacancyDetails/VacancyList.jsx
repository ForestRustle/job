import styles from "./VacancyList.module.scss";

const VacancyList = ({ vacancies, onVacancySelect, selectedVacancyId }) => {
  return (
    <aside className={styles.vacancyList}>
      {vacancies.map((vacancy) => (
        <div
          key={vacancy.id}
          className={`${styles.vacancyItem} ${
            vacancy.id === selectedVacancyId ? styles.active : ""
          }`}
          onClick={() => onVacancySelect(vacancy)}
        >
          <h3 className={styles.vacancy_title}>{vacancy.title}</h3>
          <div className={styles.location_container}>
            <img src="/images/vacancy/location.svg" alt="Location" />
            <p className={styles.location}>{vacancy.location}</p>
          </div>
          <div className={styles.experience_container}>
            <img src="/images/vacancy/experience.svg" alt="Experience" />
            <p className={styles.experience}>{vacancy.experience}</p>
          </div>

          <p className={styles.salary}>{vacancy.salary}</p>
          <p className={styles.left_days}>Осталось {vacancy.daysLeft} дней</p>
          <div className={styles.icons}>
            <img
              src="/images/vacancy/archive.svg"
              alt="Archive"
              className={styles.icon}
            />
            <img
              src="/images/vacancy/edit.svg"
              alt="Edit"
              className={styles.icon}
            />
          </div>
        </div>
      ))}
    </aside>
  );
};

export default VacancyList;
