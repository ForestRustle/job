'use client';

import React, { useState } from 'react';
import styles from './Security.module.scss';
import Tooltip from '@/components/UI/Tooltip/Tooltip';

const Security = () => {
  return (
    <div className={styles.container}>
      <PasswordInput />
    </div>
  );
};

// Валидация пароля
const validatePassword = (password) => {
  if (password.length < 8 || password.length > 50) {
    return 'Пароль должен содержать от 8 до 50 символов.';
  }

  const validCharacters = /^[A-Za-z0-9!@#$%^&*()_+={}\[\]:;"'<>,.?/~`-]*$/;
  if (!validCharacters.test(password)) {
    return 'Пароль может содержать только латинские буквы, цифры и специальные символы.';
  }

  const hasNumber = /[0-9]/;
  if (!hasNumber.test(password)) {
    return 'Пароль должен содержать хотя бы одну цифру.';
  }

  const hasSpecialCharacter = /[!@#$%^&*()_+={}\[\]:;"'<>,.?/~`-]/;
  if (!hasSpecialCharacter.test(password)) {
    return 'Пароль должен содержать хотя бы один специальный символ.';
  }

  const hasSpaces = /\s/;
  if (hasSpaces.test(password)) {
    return 'Пароль не должен содержать пробелы.';
  }

  return null;
};

const PasswordInput = () => {
  const [currentPassword, setCurrentPassword] = useState(''); // Текущий пароль (недоступен для редактирования)
  const [newPassword, setNewPassword] = useState(''); // Новый пароль
  const [error, setError] = useState(''); // Ошибка валидации
  const [isChangingPassword, setIsChangingPassword] = useState(false); // Флаг изменения пароля
  const [showNewPassword, setShowNewPassword] = useState(false); // Состояние для показа/скрытия нового пароля

  const handleChangePasswordClick = () => {
    setIsChangingPassword(true); // Показываем поле для нового пароля
  };

  const handleNewPasswordChange = (e) => {
    setNewPassword(e.target.value); // Обновляем значение нового пароля
    const validationResult = validatePassword(e.target.value); // Проверяем валидность нового пароля
    setError(validationResult); // Устанавливаем сообщение об ошибке
  };

  const handleSaveClick = () => {
    const validationResult = validatePassword(newPassword);
    if (!validationResult) {
      console.log('Новый пароль сохранён:', newPassword);
      // Здесь можно добавить логику для сохранения нового пароля, например, отправить на сервер
      setNewPassword(''); // Сброс поля нового пароля
      setIsChangingPassword(false); // Скрываем поле нового пароля
    } else {
      setError(validationResult); // Устанавливаем сообщение об ошибке
    }
  };

  const toggleNewPasswordVisibility = () => {
    setShowNewPassword(!showNewPassword); // Переключаем состояние показа/скрытия нового пароля
  };

  return (
    <div className={styles.formGroup}>
      <label className={styles.label} htmlFor="currentPassword">Текущий пароль</label>
      <div className={styles.buttonContainer}>
        <input
          id="currentPassword"
          type="password"
          value={currentPassword}
          placeholder="********"
          readOnly // Поле недоступно для редактирования
          className={styles.input}
        />
        {/* Кнопка для изменения пароля */}
        {!isChangingPassword && (
          <button className={styles.changePasswordLink} onClick={handleChangePasswordClick}>
            Изменить пароль
          </button>
        )}
      </div>

      {isChangingPassword && (
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="newPassword">Новый пароль</label>
          <div className={styles.inputContainer}>
            <input
              id="newPassword"
              type={showNewPassword ? 'text' : 'password'}
              value={newPassword}
              onChange={handleNewPasswordChange}
              placeholder="Введите новый пароль"
              className={`${styles.input} ${error ? styles.error : ''}`}
            />
            {/* Иконка для показа/скрытия нового пароля */}
            <img
              src="/images/form/visibility_off.svg" // Путь к иконке показать/скрыть пароль
              alt="toggle visibility"
              className={styles.icon}
              onClick={toggleNewPasswordVisibility} // Переключение видимости пароля
            />
            <Tooltip 
              text="&#8226; Минимум 8 символов&#8226; Содержит цифру или символ"
              size="large" // Указываем размер изображения
              tooltipStyle={styles.customTooltip} // Кастомные стили для тултипа
              textStyle={styles.customTextTooltip} // Кастомные стили для текста
              imgStyle={styles.customImgTooltip} // Кастомные стили для изображения
            />
          </div>
          {error && (
            <div className={styles.errorMessage}>
              <div className={styles.errorIcon}>
                <span role="img" aria-label="error">❌</span>
              </div>
              <div className={styles.errorText}>{error}</div>
            </div>
          )}
          <button className={styles.saveButton} onClick={handleSaveClick}>
            Сохранить
          </button>
        </div>
      )}
    </div>
  );
};

export default Security;
