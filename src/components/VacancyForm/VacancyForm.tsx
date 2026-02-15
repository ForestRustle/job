'use client';

import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import GeneralInfo from './GeneralInfo/GeneralInfo';
import Vacancy from './Vacancy/Vacancy';
import Additional from './Additional/Additional';
import styles from './VacancyForm.module.scss';
import {
    closeInfoVacancyFillModal,
    closeInfoVacancyModal,
    closePublishModal,
    closeWarningModal,
    openInfoVacancyFillModal,
    openInfoVacancyModal,
} from '@/store/formSlice';
import ModalPublishVacancy from '../modals/ModalPublish/ModalPublishVacancy';
import ModalModerationWarning from '../modals/ModalModerationWarning/ModalModerationWarning';
import { setFirstPageForm } from '@/store/pageSlice';
import ModalCompanyInfo from '../modals/ModalCompanyInfo';
import ModalFillCompanyInfo from '../modals/ModalFillCompanyInfo';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { useEditVacancy } from '@/contexts/EditVacancyContext';

const VacancyForm = ({ isCreate = false }) => {
    const page = useSelector((state) => state.page);
    const dispatch = useDispatch();
    const openPublish = useSelector((state) => state.form.openPublish);
    const openInfoVacancy = useSelector((state) => state.form.openInfoVacancy);
    const openInfoVacancyFill = useSelector((state) => state.form.openInfoVacancyFill);
    const openWarningModal = useSelector((state) => state.form.openWarningModal);
    const { isMobile } = useResponsiveLayout();
    const { currentStep } = useSelector((state) => state.progress);
    const accountUserData = useSelector((state) => state.accountUser.employer);
    const { additionalInfo } = useEditVacancy();

    // Проверяем, открыто ли любое из модальных окон
    const isAnyModalOpen =
        openPublish || openInfoVacancy || openInfoVacancyFill || openWarningModal;

    useEffect(() => {
        if (currentStep === 0) {
            dispatch(setFirstPageForm());
        }
    }, [currentStep]);

    useEffect(() => {
        // setTimeout чтобы успел выполнится запрос получения accountUser.employer
        // P.s. в дальнейшем можно использовать isLoading вместо setTimeout если он будет личным для employer
        const timeotId = setTimeout(() => {
            const {
                company_name,
                tux_number,
                legal_address,
                description,
                user: { email, phone },
            } = accountUserData;
            const hasEmptyValues = [
                company_name,
                tux_number,
                legal_address,

                description,
                email,
                phone,
            ].some((value) => !value);
            if (!hasEmptyValues || openInfoVacancyFill) {
                dispatch(closeInfoVacancyModal());
            } else {
                dispatch(openInfoVacancyModal());
            }
        }, 1500);

        return () => {
            clearTimeout(timeotId);
        };
    }, [accountUserData]);

    return (
        <>
            {openInfoVacancy && (
                <ModalCompanyInfo
                    open={openInfoVacancy}
                    handleClose={() => dispatch(closeInfoVacancyModal())}
                    handleNext={() => {
                        dispatch(closeInfoVacancyModal());
                        dispatch(openInfoVacancyFillModal());
                    }}
                />
            )}
            {openInfoVacancyFill && (
                <ModalFillCompanyInfo
                    open={openInfoVacancyFill}
                    handleClose={() => dispatch(closeInfoVacancyFillModal())}
                    handleNext={() => {
                        dispatch(closeInfoVacancyFillModal());
                        dispatch(closeInfoVacancyModal());
                    }}
                />
            )}
            <ModalPublishVacancy
                open={openPublish}
                handleClose={(e) => {
                    dispatch(closePublishModal());
                }}
            />
            <ModalModerationWarning
                open={openWarningModal}
                handleClose={() => dispatch(closeWarningModal())}
                handleConfirm={additionalInfo?.handleConfirmPublish}
                isArchived={false}
                isCreate={isCreate}
            />
            {/* Показываем форму только если НЕ открыто модальное окно ИЛИ это НЕ мобильная версия */}
            {(!isAnyModalOpen || !isMobile) && (
                <form className={styles.form}>
                    {page === 0 && <GeneralInfo />}
                    {page === 1 && <Vacancy />}
                    {page === 2 && <Additional />}
                </form>
            )}
        </>
    );
};

export default VacancyForm;
