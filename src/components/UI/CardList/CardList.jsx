import styles from "./CardList.module.scss";
import Card from "@/components/UI/Card/Card";
import AddCardBlock from "@/components/UI/AddCardBlock/AddCardBlock";
import { useUserRole } from "@/hooks/useUserRole";

const CardList = ({
  vacancies,
  selectedVacancy,
}) => {
  const { isApplicant } = useUserRole();

  // Сортируем вакансии так, чтобы выбранная была первой
  const sortedVacancies = [...vacancies].sort((a, b) => {
    if (a.id === selectedVacancy?.id) return -1;
    if (b.id === selectedVacancy?.id) return 1;
    return 0;
  });

  return (
    <div className={styles.vacancyList}>
      {sortedVacancies.map((vacancy) => (
        <Card
          key={vacancy.id}
          item={vacancy}
          isSelected={selectedVacancy?.id === vacancy.id}
        />

      ))}
      {/* TODO: Код видимости для соискателяне удалять. Раскомментировать после добавления функционала добавления резюме для соискателя. */}
      {/* {isApplicant && <AddCardBlock />} */}
    </div>
  );
};

export default CardList;

