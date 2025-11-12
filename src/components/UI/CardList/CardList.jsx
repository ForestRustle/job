import styles from "./CardList.module.scss";
import VacancyCard from "@/components/UI/VacancyCard/VacancyCard";

const CardList = ({
  vacancies,
  selectedVacancy,
}) => {
  

  // Сортируем вакансии так, чтобы выбранная была первой
  const sortedVacancies = [...vacancies].sort((a, b) => {
    if (a.id === selectedVacancy?.id) return -1;
    if (b.id === selectedVacancy?.id) return 1;
    return 0;
  });

  return (
    <div className={styles.vacancyList}>
      {sortedVacancies.map((vacancy) => (
        <VacancyCard
          key={vacancy.id}
          item={vacancy}
          isSelected={selectedVacancy?.id === vacancy.id}
        />

      ))}
    </div>
  );
};

export default CardList;

