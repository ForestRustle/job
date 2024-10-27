import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Notification from '@/components/UI/Notification/Notification';
import { updatePageApplicant } from '@/store/accountApplicantDataSlice';
import styles from './About.module.scss';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import { regexEmail, regexNameSurname, regexPhone } from '@/regex';
import {
  errorEmailFormat,
  errorEmpty,
  errorMaxSalary,
  errorMaxSymbols,
  errorMinSymbols,
  errorPhoneFormat,
  errorSymbol,
} from '@/error';

const About = () => {
  // const applicantDataFromResume = useSelector((state) => state.resumeData);
  const applicantDataFromAccount = useSelector(
    (state) => state.accountApplicantData
  );

  const dispatch = useDispatch();
  const dataForThisForm = {
    name: applicantDataFromAccount.page0.name,
    surname: applicantDataFromAccount.page0.surname,
    email: applicantDataFromAccount.page0.email,
    phone: applicantDataFromAccount.page0.phone,
  };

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
    if (name === 'email') {
      updatedValue = updatedValue.trim();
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

    // if (!formData.name) newErrors.name = errorEmpty;
    if (!formData.name) {
      newErrors.name = errorEmpty;
    } else if (!regexNameSurname.test(formData.name)) {
      newErrors.name = errorSymbol;
    } else if (formData.name.startsWith('-') || formData.name.endsWith('-')) {
      newErrors.name = errorSymbol + ': дефис вначале или конце строки';
    } else if (formData.name.length > 30) {
      newErrors.name = errorMaxSymbols(30);
    }
    // if (!formData.surname) newErrors.surname = errorEmpty;
    if (!formData.surname) {
      newErrors.surname = errorEmpty;
    } else if (!regexNameSurname.test(formData.surname)) {
      newErrors.surname = errorSymbol;
    } else if (
      formData.surname.startsWith('-') ||
      formData.surname.endsWith('-')
    ) {
      newErrors.surname = errorSymbol + ': дефис вначале или конце строки';
    } else if (formData.surname.length > 30) {
      newErrors.surname = errorMaxSymbols(30);
    }
    if (!formData.email) {
      newErrors.email = errorEmpty;
    } else if (!regexEmail.test(formData.email)) {
      newErrors.email = errorEmailFormat;
    } else if (formData.email.length > 254) {
      newErrors.email = errorMaxSymbols(254);
    }
    if (formData.email.length < 6) {
      newErrors.email = errorMinSymbols(6);
    }

    if (formData.email.trim() === '') {
      newErrors.email = errorEmpty;
    } else if (formData.email.includes('--')) {
      newErrors.email = errorSymbol + ': подряд два дефиса';
    } else if (formData.email.includes('——') || formData.email.includes('––')) {
      newErrors.email = errorSymbol + ': подряд два тире';
    } else if (formData.email.includes('..')) {
      newErrors.email = errorSymbol + ': подряд две точки';
    } else if (formData.email.includes('__')) {
      newErrors.email = errorSymbol + ': подряд два __';
    } else if (!regexEmail.test(formData.email)) {
      newErrors.email = errorEmailFormat;
    }
    if (formData.email.length < 6) {
      newErrors.email = errorMinSymbols(6);
    }
    if (formData.email.length > 254) {
      newErrors.email = errorMaxSymbols(254);
    }

    // добавить форму для автозаполнения для номера + что решат дизайнеры и команда, так как есть конфликт между спецификацией и дизайном
    if (!formData.phone) {
      newErrors.phone = errorEmpty;
    } else if (formData.phone.length < 18) {
      newErrors.phone = errorMinSymbols(11);
    } else if (formData.phone.length > 18) {
      newErrors.phone = errorMinSymbols(11);
    } else if (!regexPhone.test(formData.phone)) {
      newErrors.phone = errorPhoneFormat;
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
            {/* <label htmlFor="name" className={styles.label}>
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
            /> */}
            <FormInput
              label="Имя"
              type="text"
              id="name"
              inputName="name"
              value={formData.name}
              onChange={handleChange}
              className={`${styles.input} ${
                errors.name ? styles.errorBorder : ''
              }`}
            />
            {errors.name && (
              <ErrorMessage
                text={errors.name === errorEmpty ? '' : errors.name}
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
            {/* <label htmlFor="surname" className={styles.label}>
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
            /> */}

            <FormInput
              id="surname"
              label="Фамилия"
              type="text"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              className={`${styles.input} ${
                errors.surname ? styles.errorBorder : ''
              }`}
            />
            {errors.surname && (
              <ErrorMessage
                text={errors.surname === errorEmpty ? '' : errors.surname}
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
            {/* <label htmlFor="email" className={styles.label}>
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
            />{' '} */}
            <FormInput
              className={`${styles.formInput} ${
                showErrors && errors.email ? styles.errorBorder : ''
              }`}
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              id="email"
              label="Email"
              inputName="email"
            />
            {errors.email && (
              <ErrorMessage
                text={errors.email === errorEmpty ? '' : errors.email}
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
              type="tel"
              inputName="phone"
              placeholder="+7 (777) 777 77 77"
              value={formData.phone}
              onChange={handleChange}
              className={`${styles.input} ${
                errors.phone ? styles.errorBorder : ''
              }`}
            />
            {errors.phone && (
              <ErrorMessage
                text={errors.phone === errorEmpty ? '' : errors.phone}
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
