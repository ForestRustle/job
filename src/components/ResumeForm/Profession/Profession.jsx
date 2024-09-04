'use client';
import { useState, useEffect } from 'react';
import FormButton from '../../UI/Form/FormButton/FormButton';
import FormInput from '../../UI/Form/FormInput/FormInput';
import FormCheckbox from '../../UI/Form/FormCheckbox/FormCheckbox';
import { useDispatch, useSelector } from 'react-redux';
import { turnPageNext } from '@/store/pageSlice';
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
    // const { name, value } = e.target;
    const value = e.target.value;
    const name = e.target.name;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (name, value) => {
    setFormData((prevFormData) => {
      const updatedCheckbox = prevFormData[name].includes(value)
        ? prevFormData[name].filter((item) => item !== value)
        : [...prevFormData[name], value];
      return {
        ...prevFormData,
        [name]: updatedCheckbox,
      };
    });
  };
  const handleNext = () => {
    dispatch(updatePage1(formData));
  };
  useEffect(() => {
    console.log(formData);
  }, [formData]);

  return (
    <div className={styles.form__page1}>
      <div className={styles.input}>
        <FormInput
          id="prof"
          label="Профессия"
          type="text"
          inputName="profession"
          value={formData.profession}
          onChange={handleInputChange} // Добавьте это свойство
        />
        <FormInput
          limit="от"
          id="salary"
          label="Заработная плата"
          type="text"
          inputName="salary"
          value={formData.salary}
          onChange={handleInputChange} // И это свойство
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
