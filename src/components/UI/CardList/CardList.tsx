import styles from './CardList.module.scss';
import Card from '@/components/UI/Card/Card';

const CardList = ({ vacancies, selectedVacancy }) => {
    return (
        <div className={styles.vacancyList}>
            {vacancies.map((vacancy) => (
                <Card
                    key={vacancy.id}
                    item={vacancy}
                    isSelected={selectedVacancy?.id === vacancy.id}
                />
            ))}
        </div>
    );
};

export default CardList;
