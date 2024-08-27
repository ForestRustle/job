'use client';
import React, { useState } from 'react';
import styles from './ResumeForm.module.scss';
import FormButton from '../FormButton/FormButton';
import FormInput from '../FormInput/FormInput';
import FormCheckbox from '../FormCheckbox/FormCheckbox';
import { useDispatch, useSelector } from 'react-redux';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import FormRadio from '../FormRadio/FormRadio';
import { updateAbout } from '@/store/aboutSlice';
import Profession from './Profession/Profession';
import MainInfo from './MainInfo/MainInfo';
import Experience from './Experience/Experience';
import Education from './Education/Education';

const ResumeForm = () => {
  const dispatch = useDispatch();
  const page = useSelector(({ page }) => page);
  const [about, setAbout] = useState('');

  const handleSubmit = () => {
    if (about.length >= 50) {
      dispatch(updateAbout(about));
      dispatch(turnPageNext());
    } else {
      alert('Введите не менее 50 символов');
    }
  };

  return (
    <form className={styles.form}>
      {page === 0 ? <Profession /> : null}
      {page === 1 ? <MainInfo /> : null}
      {page === 2 ? <Experience /> : null}
      {page === 3 ? <Education /> : null}
      {page === 4 ? (
        // Контент для страницы 4
        <>
          <FormButton
            nameButtonBack="Назад"
            nameButtonNext="Далее"
            onClickNext={() => {
              dispatch(turnPageNext());
            }}
            onClickBack={() => {
              dispatch(turnPageBack());
            }}
          />
        </>
      ) : null}
      {page === 5 ? (
        <div className={styles.aboutSection}>
          <h2 className={styles.title}>О себе</h2>
          <textarea
            className={styles.textarea}
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="Введите не менее 50 символов"
            onFocus={(e) => e.target.classList.add(styles.focused)}
            onBlur={(e) => e.target.classList.remove(styles.focused)}
          />
          <FormButton />
        </div>
      ) : null}
    </form>
  );
};

export default ResumeForm;
