'use client';
import React, { useState } from 'react';
import styles from './Additional.module.scss';
import FormButton from '../../FormButton/FormButton';
import FormInput from '../../FormInput/FormInput';
import { useDispatch, useSelector } from 'react-redux';
import {
    addCourse,
    deleteCourse,
    addPortfolio,
    deletePortfolio,
    addLanguage,
    deleteLanguage,
    updateLanguage,
    updateCourse,
    updatePortfolio,
} from '@/store/formDataSlice';

const Additional = () => {
    const dispatch = useDispatch();
    const formData = useSelector(({ formData }) => formData);

    const [certificateFile, setCertificateFile] = useState(null);
    const [portfolioFile, setPortfolioFile] = useState(null);

    const languages = ['Язык', 'Английский', 'Русский', 'Китайский', 'Немецкий'];
    const languageLevels = ['Уровень', 'Средний', 'Продвинутый', 'Свободный'];

    const handleAddLanguage = (e) => {
        e.preventDefault();
        dispatch(addLanguage());
    };

    const handleAddCourse = (e) => {
        e.preventDefault();
        dispatch(addCourse());
    };

    const handleAddPortfolio = (e) => {
        e.preventDefault();
        dispatch(addPortfolio());
    };

    const handleDeleteLanguage = (index) => {
        if (formData.languages.length > 1) {
            dispatch(deleteLanguage(index));
        }
    };

    const handleDeleteCourse = (index) => {
        if (formData.courses.length > 1) {
            dispatch(deleteCourse(index));
        }
    };

    const handleDeletePortfolio = (index) => {
        if (formData.portfolios.length > 1) {
            dispatch(deletePortfolio(index));
        }
    };

    const handleFileChange = (event, type) => {
        const file = event.target.files[0];
        if (type === 'certificate') {
            setCertificateFile(file);
        } else if (type === 'portfolio') {
            setPortfolioFile(file);
        }
    };

    const handleClickFileInput = (event, id) => {
        event.preventDefault(); // Prevent default button behavior
        document.getElementById(id)?.click();
    };

    const handleRemoveFile = (type, event) => {
        event.preventDefault(); // Prevent default button behavior
        event.stopPropagation(); // Prevent triggering file input
        if (type === 'certificate') {
            setCertificateFile(null);
        } else if (type === 'portfolio') {
            setPortfolioFile(null);
        }
    };

    return (
        <div className={styles.form__page4}>
            {formData.languages.map((language, index) => (
                <div key={index} className={`${styles.box} ${formData.languages.length > 1 ? styles.showDelete : ''}`}>
                    <div className={styles.label__wrap}>
                        <label>Владение языками</label>
                        <div className={styles.period__line}></div>
                        {formData.languages.length > 1 && (
                            <button
                                className={styles.period__btnwrap}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleDeleteLanguage(index);
                                }}
                            >
                                <img
                                    className={styles.period__deletebtn}
                                    src="/images/form/delete.svg"
                                    alt="Delete"
                                />
                            </button>
                        )}
                    </div>
                    <div className={styles.languageContainer}>
                        <div className={styles.language}>
                            <select
                                className={styles.date}
                                id={`language-${index}`}
                                name={`language-${index}`}
                                value={language.language}
                                onChange={(e) =>
                                    dispatch(updateLanguage({ index, key: 'language', value: e.target.value }))
                                }
                            >
                                {languages.map((languageOption, i) => (
                                    <option key={i} value={languageOption}>
                                        {languageOption}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className={styles.level}>
                            <select
                                className={styles.date}
                                id={`level-${index}`}
                                name={`level-${index}`}
                                value={language.level}
                                onChange={(e) =>
                                    dispatch(updateLanguage({ index, key: 'level', value: e.target.value }))
                                }
                            >
                                {languageLevels.map((levelOption, i) => (
                                    <option key={i} value={levelOption}>
                                        {levelOption}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <button
                        id="addLanguageButton"
                        onClick={handleAddLanguage}
                        className={styles.addButton}
                    >
                        Добавить язык
                    </button>
                </div>
            ))}

            {/* Повышение квалификации и курсы */}
            {formData.courses.map((course, index) => (
                <div key={index} className={`${styles.box} ${formData.courses.length > 1 ? styles.showDelete : ''}`}>
                    <div className={styles.label__wrap}>
                        <label>Повышение квалификации и курсы</label>
                        <div className={styles.period__line}></div>
                        {formData.courses.length > 1 && (
                            <button
                                className={styles.period__btnwrap}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleDeleteCourse(index);
                                }}
                            >
                                <img
                                    className={styles.period__deletebtn}
                                    src="/images/form/delete.svg"
                                    alt="Delete"
                                />
                            </button>
                        )}
                    </div>
                    <FormInput
                        id={`institute-${index}`}
                        label="Учебное заведение"
                        type="text"
                        inputName={`institute-${index}`}
                        value={course.institute}
                        onChange={(e) =>
                            dispatch(updateCourse({ index, key: 'institute', value: e.target.value }))
                        }
                    />
                    <FormInput
                        id={`faculty-${index}`}
                        label="Факультет"
                        type="text"
                        inputName={`faculty-${index}`}
                        value={course.faculty}
                        onChange={(e) =>
                            dispatch(updateCourse({ index, key: 'faculty', value: e.target.value }))
                        }
                    />
                    <FormInput
                        id={`speciality-${index}`}
                        label="Специальность"
                        type="text"
                        inputName={`speciality-${index}`}
                        value={course.speciality}
                        onChange={(e) =>
                            dispatch(updateCourse({ index, key: 'speciality', value: e.target.value }))
                        }
                    />
                    <div className={styles.year}>
                        <label htmlFor={`year-${index}`} className={styles.year__label}>
                            Год окончания
                        </label>
                        <div className={styles.year__box}>
                            <select
                                className={styles.date}
                                id={`year-${index}`}
                                value={course.year}
                                onChange={(e) =>
                                    dispatch(updateCourse({ index, key: 'year', value: e.target.value }))
                                }
                            >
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
                        {/* Прикрепить сертификат */}
                        <button
                            onClick={(e) => handleClickFileInput(e, `certificate-upload-${index}`)}
                            className={styles.attachmentButton}
                        >
                            <img src="/images/form/clip.svg" alt="Attachment"/>
                            {certificateFile ? (
                                <span className={styles.fileInfo}>
                                    {certificateFile.name}
                                    <button
                                        type="button"
                                        className={styles.removeFileButton}
                                        onClick={(e) => handleRemoveFile('certificate', e)}
                                    >
                                        <img
                                            className={styles.removeFileIcon}
                                            src="/images/form/cleanInput.svg"
                                            alt="Remove"
                                        />
                                    </button>
                                </span>
                            ) : 'Прикрепить сертификат'}
                        </button>
                        <input
                            id={`certificate-upload-${index}`}
                            type="file"
                            accept=".pdf,.doc,.docx,.jpg,.png"
                            style={{ display: 'none' }}
                            onChange={(e) => handleFileChange(e, 'certificate')}
                        />
                    </div>
                    <button
                        id="addCourseButton"
                        onClick={handleAddCourse}
                        className={styles.addButton}
                    >
                        Добавить курс
                    </button>
                </div>
            ))}

            {/* Портфолио */}
            {formData.portfolios.map((portfolio, index) => (
                <div key={index} className={`${styles.box} ${formData.portfolios.length > 1 ? styles.showDelete : ''}`}>
                    <div className={styles.label__wrap}>
                        <label>Портфолио</label>
                        <div className={styles.period__line}></div>
                        {formData.portfolios.length > 1 && (
                            <button
                                className={styles.period__btnwrap}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleDeletePortfolio(index);
                                }}
                            >
                                <img
                                    className={styles.period__deletebtn}
                                    src="/images/form/delete.svg"
                                    alt="Delete"
                                />
                            </button>
                        )}
                    </div>
                    <FormInput
                        id={`portfolio-link-${index}`}
                        label="Ссылка"
                        type="text"
                        inputName={`portfolio-link-${index}`}
                        value={portfolio.link}
                        onChange={(e) =>
                            dispatch(updatePortfolio({ index, key: 'link', value: e.target.value }))
                        }
                    />
                    <FormInput
                        id={`portfolio-description-${index}`}
                        label="Описание"
                        type="text"
                        inputName={`portfolio-description-${index}`}
                        value={portfolio.description}
                        onChange={(e) =>
                            dispatch(updatePortfolio({ index, key: 'description', value: e.target.value }))
                        }
                    />
                    {/* Прикрепить файл */}
                    <button
                        onClick={(e) => handleClickFileInput(e, `portfolio-upload-${index}`)}
                        className={styles.attachmentButton}
                    >
                        <img src="/images/form/clip.svg" alt="Attachment" />
                        {portfolioFile ? (
                            <span className={styles.fileInfo}>
                                {portfolioFile.name}
                                <button
                                    type="button"
                                    className={styles.removeFileButton}
                                    onClick={(e) => handleRemoveFile('portfolio', e)}
                                >
                                    <img
                                        className={styles.removeFileIcon}
                                        src="/images/form/cleanInput.svg"
                                        alt="Remove"
                                    />
                                </button>
                            </span>
                        ) : 'Файл'}
                    </button>
                    <input
                        id={`portfolio-upload-${index}`}
                        type="file"
                        accept=".pdf,.doc,.docx,.jpg,.png"
                        style={{ display: 'none' }}
                        onChange={(e) => handleFileChange(e, 'portfolio')}
                    />
                    <button
                        id="addPortfolioButton"
                        onClick={handleAddPortfolio}
                        className={styles.addButton}
                    >
                        Добавить портфолио
                    </button>
                </div>
            ))}

            <div>
                <FormButton />
            </div>
        </div>
    );
};

export default Additional;















