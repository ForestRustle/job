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

const validatePassword = (password) => {
  // Проверяем длину пароля
  if (password.length < 8 || password.length > 50) {
    return 'Пароль должен содержать от 8 до 50 символов.';
  }

  // Проверяем, содержит ли пароль только латиницу, цифры и специальные символы
  const validCharacters = /^[A-Za-z0-9!@#$%^&*()_+={}\[\]:;"'<>,.?/~`-]*$/;
  if (!validCharacters.test(password)) {
    return 'Пароль может содержать только латинские буквы, цифры и специальные символы.';
  }

  // Проверяем, содержит ли пароль хотя бы одну цифру
  const hasNumber = /[0-9]/;
  if (!hasNumber.test(password)) {
    return 'Пароль должен содержать хотя бы одну цифру.';
  }

  // Проверяем, содержит ли пароль хотя бы один специальный символ
  const hasSpecialCharacter = /[!@#$%^&*()_+={}\[\]:;"'<>,.?/~`-]/;
  if (!hasSpecialCharacter.test(password)) {
    return 'Пароль должен содержать хотя бы один специальный символ.';
  }

  // Проверяем, содержит ли пароль пробелы
  const hasSpaces = /\s/;
  if (hasSpaces.test(password)) {
    return 'Пароль не должен содержать пробелы.';
  }

  // Если все проверки пройдены, возвращаем null
  return null;
};

const PasswordInput = () => {
  const [password, setPassword] = useState(''); // Храним значение пароля
  const [error, setError] = useState(''); // Храним сообщение об ошибке

  const handleChange = (e) => {
    setPassword(e.target.value); // Обновляем значение пароля
    const validationResult = validatePassword(e.target.value); // Проверяем валидность пароля
    setError(validationResult); // Устанавливаем сообщение об ошибке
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
          className={`${styles.input} ${error ? styles.error : ''}`} // Добавляем класс ошибки, если нужно
        />
        <a href="#" className={styles.changePasswordLink}>Изменить пароль</a> {/* Ссылка для изменения пароля */}
      </div>
      {error && (
        <div className={styles.errorMessage}>
          <div className={styles.errorIcon}>
            {/* Замените на иконку ошибки, если нужно */}
            <span role="img" aria-label="error">❌</span>
          </div>
          <div className={styles.errorText}>{error}</div>
        </div>
      )}
    </div>
  );
};

export default Security;





