import Link from 'next/link';
import styles from './Nav.module.scss';

const Nav = ({ page }) => {
    //состояние должно приходить из store, добавить и внести
    const selectedMode = true;

    return (
        <nav className={styles.nav}>
            <Link
                className={`${styles.nav__item} ${styles.main}`}
                href={selectedMode ? '/vacancies' : '/resumes'}
            >
                Главная страница
            </Link>
            <span className={`${styles.nav__item} ${styles.graph}`}>
                &nbsp;/&nbsp;
            </span>
            <div className={`${styles.nav__item} ${styles.page}`}>{page}</div>
        </nav>
    );
};

export default Nav;
