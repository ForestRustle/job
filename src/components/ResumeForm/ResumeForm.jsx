'use client';
import React, { useState } from 'react';
import styles from './ResumeForm.module.scss';
import FormButton from '../FormButton/FormButton';
import FormInput from '../FormInput/FormInput';
import FormCheckbox from '../FormCheckbox/FormCheckbox';
import { useDispatch, useSelector } from 'react-redux';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import FormRadio from '../FormRadio/FormRadio';
import {updateAbout} from '@/store/aboutSlice';


const ResumeForm = () => {
    const dispatch = useDispatch();
    const page = useSelector(({ page }) => page);
    const [about, setAbout] = useState('');

    const handleSubmit = () => {
      if (about.length >= 50) {
        dispatch(updateAbout(about));
      } else {
        alert('Введите не менее 50 символов');
      }
    };

    return (
        <form className={styles.form}>
            {page === 0 ? (
                <>
                    <FormInput
                        id="prof"
                        label="Профессия"
                        type="text"
                        inputName="profession"
                    />
                    <FormInput
                        limit="от"
                        id="salary"
                        label="Заработная плата"
                        type="text"
                        inputName="salaryLimitLow"
                    />
                    <div className={styles.checkbox}>
                        <FormCheckbox
                            label="График работы"
                            array={[
                                'Полный день',
                                'Гибкий график',
                                'Удалённая работа',
                                'Сменный график',
                                'Вахта',
                            ]}
                            nameCheckbox="schedule"
                            id="schedule"
                        />
                        <FormCheckbox
                            label="Формат работы"
                            array={[
                                'Полная занятость',
                                'Частичная занятость',
                                'Стажировка',
                                'Проектная работа',
                            ]}
                            nameCheckbox="format"
                            id="format"
                        />
                    </div>
                    <FormButton
                        nameButtonBack="Назад"
                        nameButtonNext="Далее"
                        themeBack="none"
                        onClickNext={() => {
                            dispatch(turnPageNext());
                        }}
                    />
                </>
            ) : null}
            {page === 1 ? (
                <>
                    <div className={styles.imgbox}>
                        <div className={styles.imgwrap}>
                            <img src="#" alt="Photo" />
                        </div>
                        <div className={styles.formbox}>
                            <FormInput
                                id="name"
                                label="Имя"
                                type="text"
                                inputName="name"
                            />
                            <FormInput
                                id="surname"
                                label="Фамилия"
                                type="text"
                                inputName="surname"
                            />
                            <FormRadio
                                valueFirst="Женский"
                                valueSecond="Мужской"
                                nameRadio="sex"
                            />
                        </div>
                    </div>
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
        {page === 2 ? (
        // Контент для страницы 2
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
        {page === 3 ? (
        // Контент для страницы 3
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
        <>
          <div className={styles.aboutSection}>
            <h2 className={styles.title}>О себе</h2>
            <textarea
              className={styles.textarea}
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              placeholder="Введите не менее 50 символов"
            />
            <div className={styles.buttons}>
            <FormButton
                        nameButtonBack="Назад"
                        onClickBack={() => {
                            dispatch(turnPageBack());
                        }}
                    />
            </div>
          </div>
        </>
      ) : null}
        </form>
    );
};

export default ResumeForm;
