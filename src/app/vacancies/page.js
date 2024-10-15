import styles from './page.module.scss';
import Filter from '@/components/UI/Filter/Filter';

export default function SearchVacancy() {
  return (
    <main className={styles.main}>
      <div className={styles.filter}>
        <Filter isBig={true} forVacancy={true} />
      </div>

      <div className={styles.new}>Новые вакансии</div>
      <div className={styles.container}>
        <aside>Асайд</aside>
        <div>SearchVacancy</div>
      </div>
    </main>
  );
}
