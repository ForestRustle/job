import React, { useState, useEffect, useCallback } from 'react';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import { useDispatch, useSelector } from 'react-redux';
import { updatePage6 } from '@/store/resumeDataSlice';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import styles from './PersonalInfo.module.scss';
import { regexLetterNumberSymbol } from '@/regex';
import { errorMaxSymbols, errorMinSymbols, errorSymbol } from '@/error';
import { postApplicantResume } from '@/store/API/resumeApiSlice';

const PersonalInfo = ({ about }) => {
    const dispatch = useDispatch();
    
  const allData = useSelector((state) => state.resumeData);
  console.log(allData);

    const storeData = useSelector((state) => state.resumeData.page6);
    
    // Состояние для данных формы
    const [formData, setFormData] = useState({
        personalInfo: storeData.personalInfo || '',
    });
    // Состояние для ошибок
    const [errors, setErrors] = useState([]);

    // Обработчик изменения ввода
    const handleInputChange = useCallback((e) => {
        const name = e.target.name;
        let value = e.target.value;

        // Удаляем предыдущие ошибки для этого поля
        const updatedErrors = errors.filter((error) => error.id !== name);
        setErrors(updatedErrors);

        // Условие для капитализации первого символа
        if (value.length > 0) {
            value = value[0].toUpperCase() + value.slice(1);
        }

        // Обновляем состояние формы с введенным значением
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    }, [errors]);

    // Валидация формы
    const validateForm = () => {
        const newErrors = [];

        if (!regexLetterNumberSymbol.test(formData.personalInfo)) {
            newErrors.push({
                id: 'about',
                text: errorSymbol,
            });
        }
        if (formData.personalInfo.length > 0 && formData.personalInfo.length < 50) {
            newErrors.push({
                id: 'about',
                text: errorMinSymbols(50),
            });
        }
        if (formData.personalInfo.length > 1000) {
            newErrors.push({
                id: 'about',
                text: errorMaxSymbols(1000),
            });
        }

        setErrors(newErrors);
        return newErrors.length === 0;
    };

    // Получение класса для ошибок
    const getErrorClass = (fieldId) => {
        return errors.some((error) => error.id === fieldId) ? styles.errorInput : '';
    };

    // Обработчик нажатия на кнопку "Далее"
    const handleNext = () => {
        console.log(formData);
        const isValid = validateForm();
        if (isValid) {
            
            dispatch(updatePage6(formData));
            dispatch(postApplicantResume(allData));
        }
        return isValid;
    };

    // Обработчик нажатия на кнопку "Назад"
    const handleBack = (e) => {
        if (e && e.preventDefault) {
            e.preventDefault();
        }
        dispatch(updatePage6(formData));
        return true;
    };

    // Отслеживание изменений в форме для отладки
    useEffect(() => {
        console.log(formData);
    }, [formData]);

    return (
        <div className={styles.aboutSection}>
            <h2 className={styles.title}>О себе</h2>
            <div className={styles.inputWrapper}>
                <textarea
                    className={`${styles.textarea} ${getErrorClass('about')}`}
                    placeholder="Введите не менее 50 символов"
                    name="personalInfo"
                    onFocus={(e) => e.target.classList.add(styles.focused)}
                    onBlur={(e) => e.target.classList.remove(styles.focused)}
                    id="about"
                    minLength={50} // Используйте minLength вместо min для textarea
                    value={formData.personalInfo}
                    onChange={handleInputChange}
                />
                {errors.find((error) => error.id === 'about') && (
                    <ErrorMessage
                        noimg={true}
                        text={errors.find((error) => error.id === 'about').text}
                    />
                )}
            </div>
            <FormButton onClickNext={handleNext} onClickBack={handleBack} />
        </div>
    );
};

export default PersonalInfo;


