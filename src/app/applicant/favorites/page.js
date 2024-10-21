import EmployerCard from '@/components/UI/EmployerCard/EmployerCard';
import styles from './page.module.scss';
import Nav from '@/components/Nav/Nav';

export default function Favorites() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Избранное" />
      </nav>
      <div className={styles.container}>
        <aside className={styles.container__aside}>
          <EmployerCard />
        </aside>
        <div className={styles.container__content}>Избранное</div>
      </div>
    </main>
  );
}
