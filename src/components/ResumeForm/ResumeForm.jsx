'use client';
import React from 'react';
import styles from './ResumeForm.module.scss';
import { useSelector } from 'react-redux';
import Profession from './Profession/Profession';
import MainInfo from './MainInfo/MainInfo';
import Experience from './Experience/Experience';
import Education from './Education/Education';
import Additional from './Additional/Additional';
import PersonalInfo from './PersonalInfo/PersonalInfo';

const ResumeForm = () => {
  const page = useSelector(({ page }) => page);
  const calendar = useSelector(({ calendar }) => calendar);
  return (
    <div className={calendar ? `${styles.form_dark}` : null}>
      <form className={styles.form}>
        {page === 0 ? <Profession /> : null}
        {page === 1 ? <MainInfo /> : null}
        {page === 2 ? <Experience /> : null}
        {page === 3 ? <Education /> : null}
        {page === 4 ? <Additional /> : null}
        {page === 5 ? <PersonalInfo /> : null}
      </form>
    </div>
  );
};

export default ResumeForm;
