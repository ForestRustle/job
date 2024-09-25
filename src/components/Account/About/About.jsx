import { useState, useEffect } from 'react';
import Notification from '@/components/UI/Notification/Notification';
import styles from './About.module.scss';

const About = () => {
  const [showNotification, setShowNotification] = useState(false);

  const [formData, setFormData] = useState({
    name: 'Анастасия',
    surname: 'Алексеева',
    email: 'example@gmail.com',
    phone: '+7 (777) 777 77 77',
  });
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));
    }
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = 'Имя обязательно';
    if (!formData.surname) newErrors.surname = 'Фамилия обязательна';
    if (!formData.email) {
      newErrors.email = 'Email обязателен';
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = 'Неверный формат email';
    }
    if (!formData.phone) {
      newErrors.phone = 'Номер телефона обязателен';
    } else if (!/^\+7 \(\d{3}\) \d{3} \d{2} \d{2}$/.test(formData.phone)) {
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
              <div className={styles.errorMessage}>
                <img
                  src="/images/modals/error.svg"
                  alt="Ошибка"
                  className={styles.errorIcon}
                />
                <span className={styles.errorText}>{errors.name}</span>
              </div>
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
              <div className={styles.errorMessage}>
                <img
                  src="/images/modals/error.svg"
                  alt="Ошибка"
                  className={styles.errorIcon}
                />
                <span className={styles.errorText}>{errors.surname}</span>
              </div>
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
              <div className={styles.errorMessage}>
                <img
                  src="/images/modals/error.svg"
                  alt="Ошибка"
                  className={styles.errorIcon}
                />
                <span className={styles.errorText}>{errors.email}</span>
              </div>
            )}
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="phone" className={styles.label}>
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
            />
            {errors.phone && (
              <div className={styles.errorMessage}>
                <img
                  src="/images/modals/error.svg"
                  alt="Ошибка"
                  className={styles.errorIcon}
                />
                <span className={styles.errorText}>{errors.phone}</span>
              </div>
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
