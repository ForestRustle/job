'use client';
import React from 'react';
import styles from './Additional.module.scss';
import FormButton from '../../FormButton/FormButton';
import FormInput from '../../FormInput/FormInput';
import { useDispatch, useSelector } from 'react-redux';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import {
    addCourse,
    deleteCourse,
    addPortfolio,
    deletePortfolio,
    addLanguage,
    deleteLanguage,
} from '@/store/formDataSlice';

const Additional = () => {
    const dispatch = useDispatch();
    const formData = useSelector(({ formData }) => formData);

    const languageLevels = ['Начальный', 'Средний', 'Продвинутый', 'Свободный'];

    return (
        <div className={styles.form__page4}>
            {/* Владение языками */}
            {formData.languages.map((language, index) => (
                <div key={index} className={styles.box}>
                    <div className={styles.label__wrap}>
                        <label>Владение языками</label>
                        <div className={styles.period__line}></div>
                        <button
                            className={styles.period__btnwrap}
                            onClick={() => {
                                dispatch(deleteLanguage(index));
                            }}
                        >
                            <img
                                className={styles.period__deletebtn}
                                src="/images/form/delete.svg"
                                alt="Delete"
                            />
                        </button>
                    </div>
                    <FormInput
                        id={`language-${index}`}
                        label="Язык"
                        type="text"
                        inputName={`language-${index}`}
                    />
                    <div className={styles.level}>
                        <label htmlFor={`level-${index}`} className={styles.level__label}>
                            Уровень
                        </label>
                        <select
                            className={styles.date}
                            id={`level-${index}`}
                            name={`level-${index}`}
                        >
                            {languageLevels.map((level, i) => (
                                <option key={i} value={level}>
                                    {level}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button
                        id="addLanguageButton"
                        onClick={() => {
                            dispatch(addLanguage());
                        }}
                        className={styles.addButton}
                    >
                        Добавить язык
                    </button>
                </div>
            ))}

            {/* Повышение квалификации и курсы */}
            {formData.courses.map((course, index) => (
                <div key={index} className={styles.box}>
                    <div className={styles.label__wrap}>
                        <label>Повышение квалификации и курсы</label>
                        <div className={styles.period__line}></div>
                        <button
                            className={styles.period__btnwrap}
                            onClick={() => {
                                dispatch(deleteCourse(index));
                            }}
                        >
                            <img
                                className={styles.period__deletebtn}
                                src="/images/form/delete.svg"
                                alt="Delete"
                            />
                        </button>
                    </div>
                    <FormInput
                        id={`institute-${index}`}
                        label="Учебное заведение"
                        type="text"
                        inputName={`institute-${index}`}
                    />
                    <FormInput
                        id={`faculty-${index}`}
                        label="Факультет"
                        type="text"
                        inputName={`faculty-${index}`}
                    />
                    <FormInput
                        id={`speciality-${index}`}
                        label="Специальность"
                        type="text"
                        inputName={`speciality-${index}`}
                    />
                    <div className={styles.year}>
                        <label htmlFor={`year-${index}`} className={styles.year__label}>
                            Год окончания
                        </label>
                        <div className={styles.year__box}>
                            <select className={styles.date} id={`year-${index}`}>
                                {Array.from({ length: 53 }, (_, i) => new Date().getFullYear() - i).map(
                                    (year, i) => (
                                        <option key={i} value={year}>
                                            {year}
                                        </option>
                                    )
                                )}
                            </select>
                            <img src="/images/form/info_16_16.svg" alt="info" />
                        </div>
                    </div>
                    <button
                        id="addCourseButton"
                        onClick={() => {
                            dispatch(addCourse());
                        }}
                        className={styles.addButton}
                    >
                        Добавить курс
                    </button>
                </div>
            ))}

            {/* Портфолио */}
            {formData.portfolios.map((portfolio, index) => (
                <div key={index} className={styles.box}>
                    <div className={styles.label__wrap}>
                        <label>Портфолио</label>
                        <div className={styles.period__line}></div>
                        <button
                            className={styles.period__btnwrap}
                            onClick={() => {
                                dispatch(deletePortfolio(index));
                            }}
                        >
                            <img
                                className={styles.period__deletebtn}
                                src="/images/form/delete.svg"
                                alt="Delete"
                            />
                        </button>
                    </div>
                    <FormInput
                        id={`portfolio-link-${index}`}
                        label="Ссылка"
                        type="text"
                        inputName={`portfolio-link-${index}`}
                    />
                    <FormInput
                        id={`portfolio-description-${index}`}
                        label="Описание"
                        type="text"
                        inputName={`portfolio-description-${index}`}
                    />
                    <button
                        id="addPortfolioButton"
                        onClick={() => {
                            dispatch(addPortfolio());
                        }}
                        className={styles.addButton}
                    >
                        Добавить портфолио
                    </button>
                </div>
            ))}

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
        </div>
    );
};

export default Additional;
