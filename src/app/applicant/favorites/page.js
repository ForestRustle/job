import EmployerCard from '@/components/UI/EmployerCard/EmployerCard';
import styles from './page.module.scss';
import Nav from '@/components/Nav/Nav';
import { applicantChats } from '@/components/Chat/DataChats';

export default function Favorites() {
  const data = applicantChats;
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Избранное" />
      </nav>
      <div className={styles.container}>
        <aside className={styles.container__aside}>
          {data.map((item, index) => {
            return <EmployerCard key={index} data={item} />
            })}
          
        </aside>
        <div className={styles.container__content}>Избранное</div>
      </div>
    </main>
  );
}
