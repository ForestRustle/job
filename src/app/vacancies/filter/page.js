import styles from './page.module.scss';
import Sorter from '@/components/UI/Sorter/Sorter';

export default function FilterVacancy() {
  return (
    <main className={styles.main}>
      <div className={styles.sorter}>
        <Sorter forVacancy={true} />
      </div>
      <div className={styles.container}>
        <aside>Асайд</aside>
        <div>SearchVacancy</div>
      </div>
    </main>
  );
}
