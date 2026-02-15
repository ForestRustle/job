'use client';
import { showModalLog } from '@/store/modalSlice';
import { useDispatch } from 'react-redux';
import styles from './HeaderButton.module.scss';
import { useEffect, useState } from 'react';
import { linkHrefCreateVacancy } from '@/Links';
import { useRouter } from 'next/navigation';
import { cleanForm } from '@/store/API/vacanciesSlice';
import { useUserRole } from '@/hooks/useUserRole';
import { linkHrefApplicantAccount } from '@/Links';
import { setPage } from '@/store/pageSliceAccount';

const HeaderButton = ({ authorized, closeMobileMenu }) => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { isApplicant } = useUserRole();

    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const resumeText = 'Мои резюме';

    const onCreateVacancy = () => {
        console.log('Create Vacancy Clicked');
        localStorage.removeItem('selectedVacancyId');
        closeMobileMenu();
        dispatch(cleanForm());
        router.push(linkHrefCreateVacancy);
    };

    return isApplicant ? (
        <>
            {authorized ? (
                <button
                    className={styles.btn}
                    onClick={() => {
                        closeMobileMenu();
                        dispatch(setPage(1));
                        router.push(linkHrefApplicantAccount);
                    }}
                >
                    <span className={styles.btn_resumeSpan}>{resumeText}</span>
                </button>
            ) : (
                <button
                    onClick={() => {
                        dispatch(showModalLog());
                    }}
                    className={styles.btn}
                >
                    Создать резюме
                </button>
            )}
        </>
    ) : (
        <>
            {authorized ? (
                <button className={styles.btn} onClick={onCreateVacancy}>
                    <span className={styles.btn_span}>Новая вакансия</span>
                </button>
            ) : (
                <button
                    onClick={() => {
                        dispatch(showModalLog());
                    }}
                    className={styles.btn}
                >
                    Новая вакансия
                </button>
            )}
        </>
    );
};
export default HeaderButton;
