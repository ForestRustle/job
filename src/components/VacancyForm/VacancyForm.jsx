'use client';

import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import GeneralInfo from './GeneralInfo/GeneralInfo';
import Vacancy from './Vacancy/Vacancy';
import Additional from './Additional/Additional';
import styles from './VacancyForm.module.scss';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import {
  closeInfoVacancyFillModal,
  closeInfoVacancyModal,
  closePublishModal,
  openInfoVacancyFillModal,
  openInfoVacancyModal,
} from '@/store/formSlice';
import ModalPublishVacancy from '../modals/ModalPublish/ModalPublishVacancy';
import { setFirstPageForm } from '@/store/pageSlice';
import ModalCompanyInfo from '../modals/ModalCompanyInfo';
import ModalFillCompanyInfo from '../modals/ModalFillCompanyInfo';

const VacancyForm = () => {
  const page = useSelector((state) => state.page);
  const dispatch = useDispatch();
  const openPublish = useSelector((state) => state.form.openPublish);
  const openInfoVacancy = useSelector((state) => state.form.openInfoVacancy);
  const openInfoVacancyFill = useSelector(
    (state) => state.form.openInfoVacancyFill
  );
  const { isMobile } = useResponsiveLayout();
  const { currentStep } = useSelector((state) => state.progress);
  const accountUserData = useSelector((state) => state.accountUser.employer);
  useEffect(() => {
    if (currentStep === 0) {
      dispatch(setFirstPageForm());
    }
  }, [currentStep]);
  useEffect(() => {
    const {
      company_name,
      tux_number,
      logo,
      legal_address,
      url,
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
    if (isMobile) {
      if (!hasEmptyValues || openInfoVacancyFill) {
        dispatch(closeInfoVacancyModal());
      } else {
        dispatch(openInfoVacancyModal());
      }
    }
  }, [accountUserData]);

  return (
    <>
      {isMobile && openInfoVacancy && (
        <>
          <ModalCompanyInfo
            open={openInfoVacancy}
            handleClose={() => dispatch(closeInfoVacancyModal())}
            handleNext={() => {
              dispatch(closeInfoVacancyModal());
              dispatch(openInfoVacancyFillModal());
            }}
          />
        </>
      )}
      {isMobile && openInfoVacancyFill && (
        <>
          <ModalFillCompanyInfo
            open={openInfoVacancyFill}
            handleClose={() => dispatch(closeInfoVacancyFillModal())}
            handleNext={() => {
              dispatch(closeInfoVacancyFillModal());
              dispatch(closeInfoVacancyModal());
            }}
          />
        </>
      )}
      {isMobile && openPublish && (
        <>
          <ModalPublishVacancy
            open={openPublish}
            handleClose={(e) => {
              e.preventDefault();
              dispatch(closePublishModal());
            }}
          />
        </>
      )}
      {!openPublish && !openInfoVacancy && !openInfoVacancyFill && (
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
