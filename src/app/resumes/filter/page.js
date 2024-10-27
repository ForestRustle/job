import styles from './page.module.scss';
import Sorter from '@/components/UI/Sorter/Sorter';

export default function FilterResume() {
  return (
    <main className={styles.main}>
      <div className={styles.sorter}>
        <Sorter forResume={true} />
      </div>
      <div className={styles.container}>
        <aside>Асайд</aside>
        <div>SearchResume</div>
      </div>
    </main>
  );
}
