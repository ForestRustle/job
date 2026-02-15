'use client';
import React from 'react';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import styles from './Vacancy.module.scss';
import { useEditVacancy } from '@/contexts/EditVacancyContext';

const Vacancy = ({ id_vacancy }) => {
    // Получаем все данные и методы из контекста
    const { vacancyInfo } = useEditVacancy();
    const {
        formData,
        errors,
        handleChange,
        handleBlur,
        handleKeyDown,
        handleNext,
        handleBack,
        getErrorClass,
    } = vacancyInfo;

    return (
        <div className={styles.vacancyForm}>
            <div className={styles.formWrap}>
                {/* Поле ввода для описания вакансии */}
                <div className={styles.inputWrapper}>
                    <div className={styles.formGroup}>
                        <label className={styles.title} htmlFor="description">
                            Описание вакансии
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Введите не менее 50 символов"
                            onKeyDown={handleKeyDown}
                            className={`${styles.textarea} ${getErrorClass('description') ? styles.errorInput : ''}`}
                        />
                    </div>
                    {errors.find((error) => error.id === 'description') && (
                        <ErrorMessage
                            noimg={true}
                            text={errors.find((error) => error.id === 'description').text}
                        />
                    )}
                </div>

                {/* Поле ввода для требований */}
                <div className={styles.inputWrapper}>
                    <div className={styles.formGroup}>
                        <label className={styles.title} htmlFor="qualification_requirements">
                            Требования
                        </label>
                        <textarea
                            id="qualification_requirements"
                            name="qualification_requirements"
                            value={formData.qualification_requirements}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Введите не менее 50 символов"
                            onKeyDown={handleKeyDown}
                            className={`${styles.textarea} ${getErrorClass('qualification_requirements') ? styles.errorInput : ''}`}
                        />
                    </div>
                    {errors.find((error) => error.id === 'qualification_requirements') && (
                        <ErrorMessage
                            noimg={true}
                            text={
                                errors.find((error) => error.id === 'qualification_requirements')
                                    .text
                            }
                        />
                    )}
                </div>

                {/* Поле ввода для обязанностей */}
                <div className={styles.inputWrapper}>
                    <div className={styles.formGroup}>
                        <label className={styles.title} htmlFor="responsibilities">
                            Обязанности
                        </label>
                        <textarea
                            id="responsibilities"
                            name="responsibilities"
                            value={formData.responsibilities}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Введите не менее 50 символов"
                            onKeyDown={handleKeyDown}
                            className={`${styles.textarea} ${getErrorClass('responsibilities') ? styles.errorInput : ''}`}
                        />
                    </div>
                    {errors.find((error) => error.id === 'responsibilities') && (
                        <ErrorMessage
                            noimg={true}
                            text={errors.find((error) => error.id === 'responsibilities').text}
                        />
                    )}
                </div>

                {/* Поле ввода для условий */}
                <div className={styles.inputWrapper}>
                    <div className={styles.formGroup}>
                        <label className={styles.title} htmlFor="conditions">
                            Условия
                        </label>
                        <textarea
                            id="conditions"
                            name="conditions"
                            value={formData.conditions}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Введите не менее 50 символов"
                            onKeyDown={handleKeyDown}
                            className={`${styles.textarea} ${getErrorClass('conditions') ? styles.errorInput : ''}`}
                        />
                    </div>
                    {errors.find((error) => error.id === 'conditions') && (
                        <ErrorMessage
                            noimg={true}
                            text={errors.find((error) => error.id === 'conditions').text}
                        />
                    )}
                </div>
            </div>

            {/* Кнопки "Назад" и "Далее" */}
            <FormButton
                // добавить вызов функции проверки и записи
                onClickNext={handleNext}
                onClickBack={handleBack}
            />
        </div>
    );
};

export default Vacancy;
