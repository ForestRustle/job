'use client';
import { linkHrefAccountVacancy } from '@/Links';
import { getVacanciesListForEmployer } from '@/store/API/vacanciesSlice';
import Link from 'next/link';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import usePreventScroll from '../../../hooks/usePreventScroll';
import styles from './FirstEmployerModal.module.scss';
import { setIdVacancyForReaction } from '@/store/applicantCardSlice';
import { filterByActiveStatus } from '@/utils/vacancyFilters';

const FirstEmployerModal = ({ onClose, onNext, selectedVacancy, setSelectedVacancy }) => {
    const dispatch = useDispatch();
    const { vacanciesList, isLoading } = useSelector((state) => state.vacancies);

    // Фильтруем только активные вакансии
    const activeVacancies = filterByActiveStatus(vacanciesList || [], true);

    usePreventScroll(true);

    useEffect(() => {
        dispatch(getVacanciesListForEmployer());
    }, [dispatch]);

    // Функция для форматирования числа с пробелами
    const formatSalary = (value) => {
        if (value === null || value === undefined) return null;
        const numStr = String(value);
        return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    };

    const handleChange = (id) => {
        setSelectedVacancy(id);
        dispatch(setIdVacancyForReaction(id));
    };

    const handleClose = () => {
        setSelectedVacancy(null);
        dispatch(setIdVacancyForReaction(null));
        onClose();
    };

    const isMobile = window.innerWidth <= 580;

    // Показываем загрузку пока данные загружаются
    if (isLoading) {
        return (
            <div className={styles.modal_overlay}>
                <div className={styles.modal}>
                    <div className={styles.modal_container}>
                        <h2>Выберите вакансию</h2>
                        <div className={styles.loading}>
                            <p>Загрузка вакансий...</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.modal_overlay}>
            <div className={styles.modal}>
                <div className={styles.modal_container}>
                    <h2>Выберите вакансию</h2>
                    {activeVacancies.length === 0 ? (
                        <div className={styles.no_vacancies}>
                            <p>У вас нет активных вакансий</p>
                        </div>
                    ) : (
                        <ul>
                            {activeVacancies.map((vacancy) => (
                                <li key={vacancy.id}>
                                    <div className={styles.vacancy_info}>
                                        <input
                                            type="radio"
                                            name="vacancy"
                                            value={vacancy.id}
                                            checked={selectedVacancy === vacancy.id}
                                            onChange={() => handleChange(vacancy.id)}
                                        />
                                        {vacancy.position}, {vacancy.city || 'Город не указан'},
                                        {vacancy.salary_from && vacancy.salary_to
                                            ? ` ${formatSalary(vacancy.salary_from)} - ${formatSalary(vacancy.salary_to)} ₽`
                                            : ' Зарплата не указана'}
                                    </div>

                                    <Link
                                        href={`${linkHrefAccountVacancy}?vacancyId=${vacancy.id}`}
                                    >
                                        {isMobile ? (
                                            <img src="/images/card/chevron.svg" alt="arrow" />
                                        ) : (
                                            'Подробнее'
                                        )}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}

                    <div className={styles.modal_buttons}>
                        <button
                            onClick={handleClose}
                            className={isMobile ? styles.button_mobile : styles.button}
                        >
                            Отмена
                        </button>
                        <button
                            disabled={!selectedVacancy}
                            onClick={onNext}
                            className={styles.button}
                        >
                            Продолжить
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FirstEmployerModal;
