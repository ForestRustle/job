'use client';
import { useState, useEffect } from 'react';
import FormButton from '../../UI/Form/FormButton/FormButton';
import FormInput from '../../UI/Form/FormInput/FormInput';
import FormCheckbox from '../../UI/Form/FormCheckbox/FormCheckbox';
import { useDispatch, useSelector } from 'react-redux';
import { updatePage1 } from '@/store/resumeDataSlice';
import styles from './Profession.module.scss';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';

const Profession = () => {
  const dispatch = useDispatch();
  const storeData = useSelector((state) => state.resumeData.page1);
  const [formData, setFormData] = useState({
    profession: storeData.profession || '',
    salary: storeData.salary || '',
    schedule: storeData.schedule || [],
    format: storeData.format || [],
  });
  const [errors, setErrors] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    let updatedValue = value;
    if (name === 'profession') {
      updatedValue = value.replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
      if (updatedValue.length > 0) {
        updatedValue =
          updatedValue[0].toUpperCase() + updatedValue.slice(1).toLowerCase();
      }
    }
    if (name === 'salary') {
      updatedValue = value.trim();
    }
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: updatedValue,
    }));
  };

  const handleCheckboxChange = (name, response) => {
    const value = response.target.value;
    setFormData((prevFormData) => {
      const currentValues = Array.isArray(prevFormData[name])
        ? prevFormData[name]
        : [];
      const updatedValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      return {
        ...prevFormData,
        [name]: updatedValues,
      };
    });
  };

  const validateForm = () => {
    let newErrors = [];

    // const regexProfession =
    //   /^[A-Za-zА-Яа-я0-9\s\-,.!@#$%^&*()_+=[\]{};:'"<>?]*$/;
    // const regexSalary = /^\d+$/;
    // // Профессия
    // if (formData.profession.trim() === '') {
    //   newErrors.push({
    //     id: 'prof',
    //     text: 'Поле профессии не может быть пустым',
    //   });
    // } else if (!regexProfession.test(formData.profession)) {
    //   newErrors.push({
    //     id: 'prof',
    //     text: 'Некорректное значение в поле профессии',
    //   });
    // }
    // if (formData.profession.length > 100) {
    //   newErrors.push({
    //     id: 'prof',
    //     text: 'Поле профессии не может содержать более 100 символов',
    //   });
    // }
    // // зарплата
    // if (formData.salary.trim() !== '') {
    //   if (
    //     !regexSalary.test(formData.salary) ||
    //     parseInt(formData.salary) > 2147483647 ||
    //     formData.salary.length > 10 ||
    //     parseInt(formData.salary) < 40000
    //   ) {
    //     newErrors.push({
    //       id: 'salary',
    //       text: 'Некорректное значение в поле зарплаты',
    //     });
    //   }
    // }

    setErrors(newErrors);

    return newErrors.length === 0;
  };

  const handleNext = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    const isValid = validateForm();

    if (isValid) {
      dispatch(updatePage1(formData));
    }
    return isValid;
  };

  const getErrorClass = (fieldId) => {
    return errors.some((error) => error.id === fieldId)
      ? styles.errorInput
      : '';
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  return (
    <div className={styles.form__page1}>
      <div className={styles.input}>
        <div className={styles.inputWrapper}>
          <FormInput
            id="prof"
            label="Профессия"
            type="text"
            inputName="profession"
            value={formData.profession}
            onChange={handleInputChange}
            className={getErrorClass('prof')}
          />
          {errors.find((error) => error.id === 'prof') && (
            <ErrorMessage
              text={errors.find((error) => error.id === 'prof').text}
            />
          )}
        </div>
        <div className={styles.inputWrapper}>
          <FormInput
            limit="от"
            id="salary"
            label="Заработная плата"
            type="text"
            inputName="salary"
            value={formData.salary}
            onChange={handleInputChange}
            className={getErrorClass('salary')}
          />
          {errors.find((error) => error.id === 'salary') && (
            <ErrorMessage
              text={errors.find((error) => error.id === 'salary').text}
            />
          )}
        </div>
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
            selectedValues={formData.schedule}
            onChange={(value) => handleCheckboxChange('schedule', value)}
            className={getErrorClass('schedule')}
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
            selectedValues={formData.format}
            onChange={(value) => handleCheckboxChange('format', value)}
            className={getErrorClass('format')}
          />
        </div>
      </div>
      <FormButton
        nameButtonBack="Назад"
        nameButtonNext="Далее"
        themeBack="none"
        onClickNext={handleNext}
      />
    </div>
  );
};

export default Profession;
