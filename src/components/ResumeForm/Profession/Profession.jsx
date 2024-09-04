'use client';
import { useState, useEffect } from 'react';
import FormButton from '../../UI/Form/FormButton/FormButton';
import FormInput from '../../UI/Form/FormInput/FormInput';
import FormCheckbox from '../../UI/Form/FormCheckbox/FormCheckbox';
import { useDispatch, useSelector } from 'react-redux';
import { turnPageNext } from '@/store/pageSlice';
import { updatePage1 } from '@/store/resumeDataSlice';
import styles from './Profession.module.scss';

const Profession = () => {
  const dispatch = useDispatch();
  const storeData = useSelector((state) => state.resumeData.page1);

  const [formData, setFormData] = useState({
    profession: storeData.profession || '',
    salary: storeData.salary || '',
    schedule: storeData.schedule || [],
    format: storeData.format || [],
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    let updatedValue = value;

    if (name === 'profession') {
      updatedValue = value
        .replace(/\s{2,}/g, ' ')
        .trim()
        .replace(/^\w/, (c) => c.toUpperCase());
    }

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: updatedValue,
    }));
  };

  const handleCheckboxChange = (name, value) => {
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
    const regexProfession =
      /^[A-Za-zА-Яа-я0-9\s\-,.!@#$%^&*()_+=[\]{};:'"<>?]*$/;
    if (
      formData.profession.trim() === '' ||
      formData.salary.trim() === '' ||
      formData.schedule.length === 0 ||
      formData.format.length === 0
    ) {
      alert('Пожалуйста, заполните все поля');
    }
    if (!regexProfession.test(formData.profession)) {
      document.getElementById('prof').className = 'error';
    } else {
      console.log(formData);
    }
  };

  const handleNext = () => {
    const updatedProfession = formData.profession
      .replace(/\s{2,}/g, ' ')
      .trim()
      .replace(/^\w/, (c) => c.toUpperCase());

    const updatedFormData = {
      ...formData,
      profession: updatedProfession,
    };

    setFormData(updatedFormData);
    validateForm();
    console.log(updatedFormData);
    dispatch(updatePage1(updatedFormData));
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);
  useEffect(() => {
    console.log(storeData);
  }, [storeData]);
  return (
    <div className={styles.form__page1}>
      <div className={styles.input}>
        <FormInput
          id="prof"
          label="Профессия"
          type="text"
          inputName="profession"
          value={formData.profession}
          onChange={handleInputChange}
        />
        <FormInput
          limit="от"
          id="salary"
          label="Заработная плата"
          type="text"
          inputName="salary"
          value={formData.salary}
          onChange={handleInputChange}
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
            selectedValues={formData.schedule}
            onChange={(value) => handleCheckboxChange('schedule', value)}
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
