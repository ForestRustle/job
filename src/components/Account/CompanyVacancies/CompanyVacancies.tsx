'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';
import styles from './CompanyVacancies.module.scss';
import {
    setActiveVacancies,
    setAllVacancies,
    setArchivedVacancies,
    setCurrentVacancies,
    setIsPatch,
    setModeratedVacancies,
    setModeStep,
} from '@/store/CompanyVacanciesSlice';
import { getAllFilteredVacancies } from '@/utils/vacancyFilters';
import ModalDelVacancy from '@/components/modals/ModalDelVacancy/ModalDelVacancy';
import {
    deleteAllArchivedVacancies,
    getVacanciesListForEmployer,
    patchVacancy,
} from '@/store/API/vacanciesSlice';
import VacansyCompanyCardSkeleton from '@/components/UI/VacancyCard/Skelertons/VacancyCompanyCardSkeletons';
import Card from '@/components/UI/Card/Card';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import ModalModerationWarning from '@/components/modals/ModalModerationWarning/ModalModerationWarning';
import { closeWarningModal } from '@/store/formSlice';
import AddCardBlock from '@/components/UI/AddCardBlock/AddCardBlock';
import { linkHrefCreateVacancy } from '@/Links';

const CompanyVacancies = () => {
    const dispatch = useDispatch();
    const { isMobile } = useResponsiveLayout();
    const buttonsList = ['Все вакансии', 'Активные', 'Архивные', 'На модерации'];
    const n = 5;

    // Стэйт для открытия/закрытия модального окна удаления всех архивных вакансий
    const [isOpen, setIsOpen] = useState(false);
    const [selectedCardId, setSelectedCardId] = useState(null);
    const publish = useSelector((state) => state.vacancies.publish);
    const openWarningModal = useSelector((state) => state.form.openWarningModal);
    const selectedVacancy = useSelector((state) => state.vacancies.selectedVacancy);

    const selectedState = useSelector(
        (state) => ({
            modeStep: state.companyVacancies.modeStep,
            isPatch: state.companyVacancies.isPatch,
            vacanciesList: state.vacancies.vacanciesList,
            isLoading: state.vacancies.isLoading,
            currentVacancies: state.companyVacancies.currentVacancies,
        }),
        shallowEqual
    );

    const memoizedState = useMemo(() => selectedState, [selectedState]);

    const { modeStep, isPatch, vacanciesList, isLoading, currentVacancies } = memoizedState;

    useEffect(() => {
        dispatch(setModeStep('Все вакансии'));
        //Получаем массив вакансий из бэка и сохраняем в store
        dispatch(getVacanciesListForEmployer([]));
    }, []);
    useEffect(() => {
        //Получаем массив вакансий из бэка и сохраняем в store
        dispatch(getVacanciesListForEmployer([]));
    }, [isPatch]);
    useEffect(() => {
        dispatch(setAllVacancies(vacanciesList));

        // Используем хелпер для фильтрации
        const filteredVacancies = getAllFilteredVacancies(vacanciesList);

        dispatch(setActiveVacancies(filteredVacancies.activeVacancies));
        dispatch(setArchivedVacancies(filteredVacancies.archivedVacancies));
        dispatch(setModeratedVacancies(filteredVacancies.moderatedVacancies));
        dispatch(setCurrentVacancies());
    }, [vacanciesList]);

    useEffect(() => {
        dispatch(setCurrentVacancies());
    }, [modeStep]);

    const handleChangeMode = (mode) => {
        dispatch(setModeStep(mode));
    };
    const hendelDelete = () => {
        // Удаляем все архивные вакансии с сервера
        dispatch(deleteAllArchivedVacancies());
        // Запускаем получение нового листа вакансий с бэка
        dispatch(setIsPatch());
        setIsOpen(false);
    };
    const hendleCloseModal = () => {
        setIsOpen(false);
    };

    // Находим выбранную карточку для получения её данных

    const handleConfirm = async () => {
        if (selectedVacancy) {
            dispatch(closeWarningModal());
            setSelectedCardId(null);

            const data = {
                position: selectedVacancy.position,
                description: selectedVacancy.description,
                qualification_requirements: selectedVacancy.qualification_requirements,
                responsibilities: selectedVacancy.responsibilities,
                address: selectedVacancy.address,
                city: selectedVacancy.city,
                conditions: selectedVacancy.conditions,
                education_level: selectedVacancy.education_level,
                experience_from: selectedVacancy.experience_from,
                experience_to: selectedVacancy.experience_to,
                publish: publish,
                no_experience: selectedVacancy.no_experience,
            };

            try {
                await dispatch(patchVacancy({ id: selectedVacancy.id, data })).unwrap();
                dispatch(setIsPatch());
            } catch (error) {
                console.error('Ошибка при обновлении вакансии:', error);
            }
        }
    };

    return (
        <>
            {(!isMobile || !openWarningModal) && (
                <div className={styles.container}>
                    <div className={styles.container_vacancies}>
                        {isOpen ? (
                            <ModalDelVacancy
                                open={isOpen}
                                hendelDelete={hendelDelete}
                                hendleCloseModal={hendleCloseModal}
                            />
                        ) : null}

                        <div className={styles.container__buttons}>
                            {buttonsList.map((button, index) => (
                                <div
                                    key={index}
                                    className={`${styles.container__buttons__button} ${
                                        modeStep === button
                                            ? styles.container__buttons__button_active
                                            : ''
                                    }`}
                                    onClick={() => handleChangeMode(button)}
                                >
                                    {button === 'Все вакансии' && isMobile ? 'Все' : button}
                                </div>
                            ))}
                        </div>

                        {modeStep === 'Архивные' ? (
                            <p
                                className={`${styles.container__delBtn} ${
                                    currentVacancies.length === 0 ? styles.container__hidden : ''
                                }`}
                                onClick={() => setIsOpen(true)}
                            >
                                Удалить все архивные вакансии
                            </p>
                        ) : null}

                        <div className={styles.container__content}>
                            {!currentVacancies || currentVacancies.length === 0 ? (
                                <div className={styles.container__content__empty}>
                                    <AddCardBlock
                                        href={linkHrefCreateVacancy}
                                        title={'Добавить новую вакансию'}
                                    />
                                </div>
                            ) : isLoading ? (
                                [...Array(n)].map((_, index) => (
                                    <VacansyCompanyCardSkeleton key={index} />
                                ))
                            ) : (
                                <>
                                    {currentVacancies.map((item) => (
                                        <Card key={item.id} item={item} />
                                    ))}
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <ModalModerationWarning
                open={openWarningModal}
                handleClose={() => {
                    dispatch(closeWarningModal());
                    setSelectedCardId(null);
                }}
                handleConfirm={handleConfirm}
                isArchived={selectedVacancy?.is_archieved || false}
            />
        </>
    );
};

export default CompanyVacancies;
