import Link from 'next/link';
import styles from './Nav.module.scss';

const Nav = () => {
    return (
        <nav className={styles.nav}>
            <ul>
                <li>
                    <Link href="/create/resume">Создать резюме</Link>
                </li>
                <li>
                    <Link href="/create/vacancy">Создать вакансию</Link>
                </li>
                <li>
                    <Link href="/account/employer">
                        Личный кабинет работодателя
                    </Link>
                </li>
                <li>
                    <Link href="/account/seeker">
                        Личный кабинет соискателя
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Nav;
