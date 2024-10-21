import styles from './page.module.scss';
import Nav from '@/components/Nav/Nav';

export default function Favorites() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Избранное" />
      </nav>
      <div className={styles.container}>
        <aside>Асайд</aside>
        <div>Избранное</div>
      </div>
    </main>
  );
}
