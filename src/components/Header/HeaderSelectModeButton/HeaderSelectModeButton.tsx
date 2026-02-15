'use client';

import { useCookie } from '@/hooks/useCookie';
import { switchToFalseKeys } from '@/store/API/autorizationAndRegistrationSlice';
import { disableAutorization } from '@/store/authorizationSlice';
import { switchToApplicant, switchToEmployer } from '@/store/modeSlice';
import { clearFilterData } from '@/store/filterSlice';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './HeaderSelectModeButton.module.scss';
import { showModalLog } from '@/store/modalSlice';
import ErrorSupport from '../../UI/ErrorSupport/ErrorSupport';
import LoginNotification from '../../UI/LoginNotification/LoginNotification';
import { useRemoveAllCookies } from '@/hooks/useRemoveAllCookie';
import { cleanAccountUser } from '@/store/API/accountUserSlice';
import { resetResume } from '@/store/API/resumeSlice';
import { resetVacancy } from '@/store/API/vacanciesSlice';
import { clearRegistrationData } from '@/store/API/autorizationAndRegistrationSlice';

function HeaderSelectModeButton({ className, isMobile = false, renderAsText = false }) {
    const router = useRouter();
    const dispatch = useDispatch();
    const pathname = usePathname();
    const modal = useSelector(({ modal }) => modal);
    const [mode, setMode] = useState('Соискатель');
    const [isOpen, setIsOpen] = useState(false);
    const selectWrapperRef = useRef(null);
    const modeCurrent = useCookie('user_mode');
    const modes = [
        {
            value: 'applicant',
            label: 'Соискатель',
        },
        {
            value: 'employer',
            label: 'Работодатель',
        },
    ];
    useEffect(() => {
        const shouldSetModeToFirst =
            modeCurrent === modes[0].value ||
            pathname.includes('vacancies') ||
            pathname.includes('applicant');
        const shouldSetModeToSecond =
            modeCurrent === modes[1].value ||
            pathname.includes('resumes') ||
            pathname.includes('employer');

        if (shouldSetModeToFirst) {
            setMode(modes[0].label);
        } else if (shouldSetModeToSecond) {
            setMode(modes[1].label);
        }
    }, [modeCurrent, pathname]);

    const handleChange = (selectedItem) => {
        setIsOpen(false);
        setMode(selectedItem);

        // Полный разлогин при смене режима
        // 1. Удаляем все cookies
        useRemoveAllCookies();

        // 2. Очищаем Redux state
        dispatch(disableAutorization()); // Исправлено: добавлены скобки
        dispatch(cleanAccountUser());
        dispatch(clearFilterData());
        dispatch(resetResume()); // Очищаем данные резюме
        dispatch(resetVacancy()); // Очищаем данные вакансий
        dispatch(clearRegistrationData()); // Очищаем данные регистрации
        dispatch(switchToFalseKeys());

        // 3. Устанавливаем режим и перенаправляем
        if (selectedItem === modes[0].label) {
            dispatch(switchToApplicant()); // Исправлено: добавлены скобки
            router.push('/vacancies');
        }
        if (selectedItem === modes[1].label) {
            dispatch(switchToEmployer()); // Исправлено: добавлены скобки
            router.push('/resumes');
            // Показываем модалку логина для работодателя ПОСЛЕ очистки данных
            dispatch(showModalLog());
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (selectWrapperRef.current && !selectWrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [selectWrapperRef]);
    if (renderAsText && isMobile) {
        return (
            <div
                className={styles.mobile_mode_text}
                onClick={() => {
                    // Переключение между режимами при клике
                    const newMode = mode === modes[0].label ? modes[1].label : modes[0].label;
                    handleChange(newMode);
                }}
            >
                {mode}
            </div>
        );
    }
    return (
        <>
            <div
                ref={selectWrapperRef}
                onClick={() => setIsOpen(!isOpen)}
                className={
                    isOpen
                        ? `${styles.select__wrapper} ${className} ${styles.active} ${
                              isMobile ? styles.mobile : ''
                          }`
                        : `${styles.select__wrapper} ${className} ${isMobile ? styles.mobile : ''}`
                }
            >
                <div onClick={() => setIsOpen(!isOpen)} className={`${styles.select} ${className}`}>
                    {mode}
                </div>
                {isOpen ? (
                    <div className={`${styles.menu__wrap}`}>
                        <div className={styles.menu}>
                            {modes.map((item, index) => (
                                <div
                                    key={index}
                                    id={index}
                                    className={`${styles.option}
                ${item.label === mode && styles.optionActive}
                `}
                                    onClick={() => {
                                        handleChange(item.label, index);
                                    }}
                                >
                                    {item.label}
                                </div>
                            ))}
                        </div>
                    </div>
                ) : null}

                <div
                    onClick={() => setIsOpen(!isOpen)}
                    className={
                        isOpen
                            ? `${styles.select__arrow} ${styles.open}`
                            : `${styles.select__arrow}`
                    }
                ></div>
            </div>
        </>
    );
}

export default HeaderSelectModeButton;
