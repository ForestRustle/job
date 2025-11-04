import styles from "@/components/VacancyDetails/VacancyList.module.scss";
import {
} from "@/store/API/vacanciesSlice";
import { useDispatch } from "react-redux";
import VacancyCard from "@/components/UI/VacancyCard/VacancyCard";

const VacancyList = ({
  vacancies,
  onVacancySelect,
  selectedVacancy,
  onOptionClick,
  setAsideVisible,
  isMobile,
}) => {
  const dispatch = useDispatch();
  
  const hendleClickCard = (vacancy) => {
    onVacancySelect(vacancy);
    if (onOptionClick) onOptionClick();
    // dispatch(getVacancyForEmpleoyer(vacancy.id));
  };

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
          onCardClick={hendleClickCard}
          isSelected={selectedVacancy?.id === vacancy.id}
          onCardSelect={onVacancySelect}
          setAsideVisible={setAsideVisible}
          isMobile={isMobile}
        />

      ))}
    </div>
  );
};

export default VacancyList;
