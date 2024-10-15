import Filter from '@/components/UI/Filter/Filter';
import styles from './page.module.scss';

export default function SearchResume() {
  return (
    <main className={styles.main}>
      <div className={styles.filter}>
        <Filter isBig={true} forResume={true} />
      </div>

      <div className={styles.new}>Новые резюме</div>
      <div className={styles.container}>
        <aside>Асайд</aside>
        <div>SearchResume</div>
      </div>
    </main>
  );
}
