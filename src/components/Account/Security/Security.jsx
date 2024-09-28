'use client';

import React, { useState } from 'react'; // Импортируем useState для управления состоянием
import styles from './Security.module.scss';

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
  const [password, setPassword] = useState(''); // Текущий пароль
  const [newPassword, setNewPassword] = useState(''); // Новый пароль
  const [error, setError] = useState(''); // Ошибка валидации
  const [isChangingPassword, setIsChangingPassword] = useState(false); // Флаг изменения пароля

  const handleChange = (e) => {
    setPassword(e.target.value);
    const validationResult = validatePassword(e.target.value);
    setError(validationResult);
  };

  const handleChangePasswordClick = () => {
    setIsChangingPassword(true); // Показываем поле для нового пароля
  };

  const handleNewPasswordChange = (e) => {
    setNewPassword(e.target.value); // Обновляем значение нового пароля
    const validationResult = validatePassword(e.target.value); // Проверяем валидность нового пароля
    setError(validationResult);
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

  return (
    <div className={styles.formGroup}>
      <label className={styles.label} htmlFor="password">Текущий пароль</label>
      <div className={styles.inputContainer}>
        <input
          id="password"
          type="password"
          value={password}
          onChange={handleChange}
          placeholder="********"
          className={`${styles.input} ${error ? styles.error : ''}`}
        />
        {!isChangingPassword && (
          <a href="#" className={styles.changePasswordLink} onClick={handleChangePasswordClick}>
            Изменить пароль
          </a>
        )}
      </div>
      {error && (
        <div className={styles.errorMessage}>
          <div className={styles.errorIcon}>
            <span role="img" aria-label="error">❌</span>
          </div>
          <div className={styles.errorText}>{error}</div>
        </div>
      )}
      
      {isChangingPassword && (
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="newPassword">Новый пароль</label>
          <input
            id="newPassword"
            type="password"
            value={newPassword}
            onChange={handleNewPasswordChange}
            placeholder="Введите новый пароль"
            className={`${styles.input} ${error ? styles.error : ''}`}
          />
          <button className={styles.saveButton} onClick={handleSaveClick}>
            Сохранить
          </button>
        </div>
      )}
    </div>
  );
};

export default Security;

















