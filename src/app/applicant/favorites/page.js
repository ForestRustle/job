import EmployerCard from '@/components/UI/EmployerCard/EmployerCard';
import styles from './page.module.scss';
import Nav from '@/components/Nav/Nav';
import { vacanciesData } from '@/components/Account/CompanyVacancies/MockData';
import ApplicantCard from '@/components/UI/ApplicantCard/ApplicantCard';
import VacancieDescription from '@/components/UI/Descriptions/VacancieDescription/VacancieDescription';

export default function Favorites() {
    const data =  vacanciesData;
    // const data = NaN;

  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Избранное" />
      </nav>
      <div className={styles.container}>
        <aside className={styles.container__aside}>
          {data ? <>
            {data.map((item, index) => {
            return <EmployerCard key={item.id} item={item}  />
            })}
            </>
          : <div className={styles.container__aside__message}>
            <h2 className={styles.container__aside__message__txt}>У Вас нет избранных вакансий</h2>
            </div>}
        </aside>
        <div className={styles.container__content}>
          <VacancieDescription />
          {/* <div className={styles.container__content__Box}>
            <p className={styles.container__content__Box__message}>Добавьте вакансию в избранное, чтобы не потерять контакты</p>
          </div> */}
          
        </div>
      </div>
    </main>
  );
}
