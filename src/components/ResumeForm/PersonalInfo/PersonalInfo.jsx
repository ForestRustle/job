import React from 'react';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updatePage6 } from '@/store/resumeDataSlice';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import styles from './PersonalInfo.module.scss';
import { regexLetterNumberSymbol } from '@/regex';
import { errorMaxSymbols, errorMinSymbols, errorSymbol } from '@/error';

const PersonalInfo = ({ about }) => {
  const dispatch = useDispatch();
  const handleFocus = (e) => {
    e.target.classList.add(styles.focused);
  };

  const handleBlur = (e) => {
    e.target.classList.remove(styles.focused);
  };

  const storeData = useSelector((state) => state.resumeData.page6);
  const [formData, setFormData] = useState({
    personalInfo: storeData.personalInfo || '',
  });
  const [errors, setErrors] = useState([]);

  const handleInputChange = (e) => {
    const name = e.target.name;
    let value = e.target.value;

    const updatedErrors = errors.filter((error) => error.id !== name);
    setErrors(updatedErrors);

    value = value.replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
    if (value.length > 0) {
      value = value[0].toUpperCase() + value.slice(1);
    }

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };
  const validateForm = () => {
    const newErrors = [];

    // const regex = /^[A-Za-zА-Яа-я0-9\s\-,.!@#$%^&*()_+=[\]{};:'"<>?]*$/;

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

  const getErrorClass = (fieldId) => {
    return errors.some((error) => error.id === fieldId)
      ? styles.errorInput
      : '';
  };

  const handleNext = () => {
    // const isValid = true;
    const isValid = validateForm();
    if (isValid) {
      dispatch(updatePage6(formData));
    }
    return isValid;
  };

  const handleBack = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    dispatch(updatePage6(formData));
    return true;
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  return (
    <div className={styles.aboutSection}>
      <h2 className={styles.title}>О себе</h2>
      <div className={styles.inputWrapper}>
        <textarea
          className={`${styles.textarea} ${getErrorClass('about')}`}
          // value={about}
          placeholder="Введите не менее 50 символов"
          name="personalInfo"
          onFocus={handleFocus}
          onBlur={handleBlur}
          id="about"
          min={50}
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
