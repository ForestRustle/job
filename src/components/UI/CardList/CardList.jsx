import styles from "./CardList.module.scss";
import Card from "@/components/UI/Card/Card";

const CardList = ({
  vacancies,
  selectedVacancy,
}) => {


  return (
    <div className={styles.vacancyList}>
      {vacancies.map((vacancy) => (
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

