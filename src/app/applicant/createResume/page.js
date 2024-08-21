import styles from './page.module.scss';
import Nav from '@/components/Nav/Nav';
import ResumeForm from '@/components/ResumeForm/ResumeForm';

export default function CreateResume() {
    return (
        <main className={styles.main}>
            <nav className={styles.nav}>
                <Nav page="Создание резюме" />
                <button className={styles.btn__download}>Загрузить с hh</button>
            </nav>
            <div className={styles.container}>
                {/* //заменить на компонент */}
                <aside>Aside Block</aside>
                {/* //заменить на компонент */}
                <ResumeForm />
            </div>
        </main>
    );
}
