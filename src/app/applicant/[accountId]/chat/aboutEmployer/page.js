import styles from './page.module.scss';
import Nav from '@/components/Nav/Nav';

export default function aboutEmployer() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="О компании" isChatAboutCompany={true} />
      </nav>
      <div className={styles.container}>
        <aside>Асайд</aside>
        <div>aboutEmployer</div>
      </div>
    </main>
  );
}
