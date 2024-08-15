'use client';
import styles from './Header.module.scss';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Icons from '../Icons/Icons';
import Filter from '../Filter/Filter';
import HeaderButton from '../HeaderButton/HeaderButton';

const Header = () => {
    // данные из store
    const selectedMode = true;
    const authorized = true;
    // данные из store
    const [filter, setFilter] = useState(false);
    const [button, setButton] = useState(false);
    const [headerClass, setHeaderClass] = useState(`${styles.header}`);
    const pathname = usePathname();
    useEffect(() => {
        const newHeaderClass = pathname.includes('employer/chat')
            ? `${styles.header} ${styles.employerChat}`
            : pathname.includes('createVacancy')
            ? `${styles.header} ${styles.createVacancy}`
            : pathname.includes('chat')
            ? `${styles.header} ${styles.chat}`
            : pathname.includes('resumes/filter')
            ? `${styles.header} ${styles.filter}`
            : pathname.includes('vacancies/filter')
            ? `${styles.header} ${styles.filter}`
            : pathname.includes('resumes')
            ? `${styles.header} ${styles.resumes}`
            : pathname.includes('vacancies')
            ? `${styles.header} ${styles.vacancies}`
            : `${styles.header}`;

        setHeaderClass(newHeaderClass);

        pathname.includes('createVacancy') ||
        pathname.includes('chat') ||
        pathname.includes('favorites') ||
        pathname.includes('filter')
            ? setFilter(true)
            : setFilter(false);
        pathname.includes('createVacancy') || pathname.includes('createResume')
            ? setButton(false)
            : setButton(true);
        console.log(pathname);
    }, [pathname]);

    return (
        <header className={headerClass}>
            <div className={styles.header__box}>
                <div className={styles.header__logowrap}>
                    <img
                        className={styles.header__logo}
                        src="/images/header/logo.svg"
                        alt="Logo"
                    />
                </div>
                <div className={styles.header__mode}>
                    {selectedMode ? 'Работодателям' : 'Соискателям'}
                </div>
            </div>
            {filter ? <Filter /> : null}
            <div className={styles.header__btns}>
                {button && (
                    <HeaderButton
                        selectedMode={selectedMode}
                        authorized={authorized}
                    />
                )}
                {authorized ? (
                    <Icons selectedMode={selectedMode} />
                ) : (
                    <button className={styles.header__authorized}>Войти</button>
                )}
            </div>
        </header>
    );
};

export default Header;
