import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Notification from '@/components/UI/Notification/Notification';
import { updatePageApplicant } from '@/store/accountApplicantDataSlice';
import styles from './About.module.scss';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import { regexNameSurname, regexPhone } from '@/regex';

const About = () => {
  const applicantDataFromResume = useSelector((state) => state.resumeData);
  const dispatch = useDispatch();
  const dataForThisForm = {
    name: applicantDataFromResume.page2.nameApplicant,
    surname: applicantDataFromResume.page2.surnameApplicant,
    email: applicantDataFromResume.page2.email,
    phone: applicantDataFromResume.page2.phone,
  };
  dispatch(updatePageApplicant({ pageIndex: 0, data: dataForThisForm }));
  const [showNotification, setShowNotification] = useState(false);

  const [formData, setFormData] = useState({
    name: dataForThisForm.name || 'Анастасия',
    surname: dataForThisForm.surname || 'Алексеева',
    email: dataForThisForm.email || 'example@gmail.com',
    phone: dataForThisForm.phone || '+7 (777) 777 77 77',
  });

  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedValue = value;

    if (name === 'name' || name === 'surname') {
      let updatedValue = value
        .replace(/\s{2,}/g, ' ')
        .replace(/^\s+|\s+$/g, '');
      if (updatedValue.length > 0) {
        updatedValue = updatedValue
          .split(' ')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
      }
      if (updatedValue.length > 0) {
        updatedValue = updatedValue
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join('-');
      }
    }

    setFormData((prevData) => ({
      ...prevData,
      [name]: updatedValue,
    }));
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));
    }
  };

  const validateForm = () => {
    let newErrors = {};

    // if (!formData.name) newErrors.name = 'Поле не заполнено';
    if (!formData.name) {
      newErrors.name = 'Поле не заполнено';
    } else if (!regexNameSurname.test(formData.name)) {
      newErrors.name = 'Некорректное значение в поле';
    } else if (formData.name.startsWith('-') || formData.name.endsWith('-')) {
      newErrors.name = 'Удалите дефисы в начале и конце строки';
    } else if (formData.name.length > 30) {
      newErrors.name = 'Введите не более 30 символов';
    }
    // if (!formData.surname) newErrors.surname = 'Поле не заполнено';
    if (!formData.surname) {
      newErrors.surname = 'Поле не заполнено';
    } else if (!regexNameSurname.test(formData.surname)) {
      newErrors.surname = 'Некорректное значение в поле';
    } else if (
      formData.surname.startsWith('-') ||
      formData.surname.endsWith('-')
    ) {
      newErrors.surname = 'Удалите дефисы в начале и конце строки';
    } else if (formData.surname.length > 30) {
      newErrors.surname = 'Введите не более 30 символов';
    }
    if (!formData.email) {
      newErrors.email = 'Поле не заполнено';
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = 'Неверный формат email';
    } else if (formData.email.length > 254 || formData.email.length < 6) {
      newErrors.email = 'Введите не менее 6 и не более 254 символов';
    }

    // добавить форму для автозаполнения для номера + что решат дизайнеры и команда, так как есть конфликт между спецификацией и дизайном
    if (!formData.phone) {
      newErrors.phone = 'Поле не заполнено';
    } else if (!regexPhone.test(formData.phone)) {
      newErrors.phone = 'Формат: +7 (XXX) XXX XX XX';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSaving(true);

      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSaving(false);
      setShowNotification(true);
      dispatch(updatePageApplicant({ pageIndex: 0, data: formData }));
    }
  };

  return (
    <div className={styles.container}>
      {showNotification && (
        <div className={styles.notification}>
          <Notification
            text="Изменения сохранены"
            onClose={() => setShowNotification(false)}
          />
        </div>
      )}
      <div onSubmit={handleSubmit} className={`${styles.form}`} role="form">
        <div className={styles.formCard}>
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Имя
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`${styles.input} ${
                errors.name ? styles.errorBorder : ''
              }`}
            />
            {errors.name && (
              <ErrorMessage
                text={errors.name === 'Поле не заполнено' ? '' : errors.name}
              />
              // <div className={styles.errorMessage}>
              //   <img
              //     src="/images/modals/error.svg"
              //     alt="Ошибка"
              //     className={styles.errorIcon}
              //   />
              //   <span className={styles.errorText}>{errors.name}</span>
              // </div>
            )}
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="surname" className={styles.label}>
              Фамилия
            </label>
            <input
              type="text"
              id="surname"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              className={`${styles.input} ${
                errors.surname ? styles.errorBorder : ''
              }`}
            />
            {errors.surname && (
              <ErrorMessage
                text={
                  errors.surname === 'Поле не заполнено' ? '' : errors.surname
                }
              />
              // <div className={styles.errorMessage}>
              //   <img
              //     src="/images/modals/error.svg"
              //     alt="Ошибка"
              //     className={styles.errorIcon}
              //   />
              //   <span className={styles.errorText}>{errors.surname}</span>
              // </div>
            )}
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email" className={styles.label}>
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`${styles.input} ${
                errors.email ? styles.errorBorder : ''
              }`}
            />
            {errors.email && (
              <ErrorMessage
                text={errors.email === 'Поле не заполнено' ? '' : errors.email}
              />
              // <div className={styles.errorMessage}>
              //   <img
              //     src="/images/modals/error.svg"
              //     alt="Ошибка"
              //     className={styles.errorIcon}
              //   />
              //   <span className={styles.errorText}>{errors.email}</span>
              // </div>
            )}
          </div>
          <div className={styles.formGroup}>
            {/* <label htmlFor="phone" className={styles.label}>
              Номер телефона
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`${styles.input} ${
                errors.phone ? styles.errorBorder : ''
              }`}
              placeholder="+7 (XXX) XXX XX XX"
            /> */}
            <FormInput
              id="phone"
              label="Номер телефона"
              type="phone"
              inputName="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`${styles.input} ${
                errors.phone ? styles.errorBorder : ''
              }`}
              placeholder="+7 (XXX) XXX XX XX"
            />
            {errors.phone && (
              <ErrorMessage
                text={errors.phone === 'Поле не заполнено' ? '' : errors.phone}
              />
              // <div className={styles.errorMessage}>
              //   <img
              //     src="/images/modals/error.svg"
              //     alt="Ошибка"
              //     className={styles.errorIcon}
              //   />
              //   <span className={styles.errorText}>{errors.phone}</span>
              // </div>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={handleSubmit}
          className={styles.button}
          disabled={isSaving}
        >
          {'Сохранить'}
        </button>
      </div>
    </div>
  );
};

export default About;
