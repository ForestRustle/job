'use client';
import styles from './FormPassword.module.scss';
import { useState, useEffect } from 'react';
import Tooltip from '@/components/UI/Tooltip/Tooltip';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';

function FormPassword({
  value,
  id,
  label,
  inputName,
  placeholder,
  onChange,
  onError,
  className,
  forModalSign,
  biggerErrorText,
}) {
  const [inputValue, setInputValue] = useState(value || '');
  const [errors, setErrors] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [hiddenInput, setHiddenInput] = useState('');

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleHiddenChange = (e) => {
    const value = e.target.value.trim();
    setHiddenInput('*'.repeat(value.length));
  };

  const handleInputChange = (e) => {
    let newValue = e.target.value.trim();
    setHiddenInput(newValue);
    const trimmedValue = newValue.trim();
    if (trimmedValue === '') {
      newValue = newValue.trim();
    }

    setInputValue(newValue);
    validatePassword(newValue);

    if (typeof onChange === 'function') {
      onChange({
        target: {
          name: inputName,
          value: newValue,
        },
      });
    }
  };

  const validatePassword = (password) => {
    const validationErrors = [];
    if (password.length < 8) {
      validationErrors.push('Пароль должен содержать минимум 8 символов');
    }
    if (!/^[A-Za-z\d!@#$%^&*]+$/.test(password)) {
      validationErrors.push('Допустима только латиница');
    }
    if (!(/\d/.test(password) || /[!@#$%^&*]/.test(password))) {
      validationErrors.push(
        'Пароль должен содержать хотя бы одну цифру или специальный символ'
      );
    }
    if (/\s/.test(password)) {
      validationErrors.push('Пароль не может содержать пробелы');
    }
    setErrors(validationErrors);
    onError(validationErrors);
    return validationErrors.length === 0;
  };

  useEffect(() => {
    console.log(inputValue, hiddenInput);
  }, [inputValue, hiddenInput]);

  return (
    <div className={styles.box}>
      <label
        htmlFor={id}
        className={`${styles.label} ${forModalSign && styles.labelModal}`}
      >
        {label}
      </label>
      <div className={styles.inputWrapper}>
        <div className={styles.container}>
          <input
            id={id}
            minLength={8}
            maxLength={50}
            // type={'text'}
            type={showPassword ? 'text' : 'password'}
            // value={showPassword ? inputValue : hiddenInput}
            value={inputValue}
            onChange={(e) => {
              handleInputChange(e);
              handleHiddenChange(e);
            }}
            placeholder={placeholder}
            className={`${styles.input} ${
              errors.length > 0 ? styles.errorBorder : ''
            } ${className}`}
          />

          {inputValue.length > 0 && (
            <div className={styles.icon_wrap}>
              <img
                src={
                  showPassword
                    ? '/images/form/visibility_on.svg'
                    : '/images/form/visibility_off.svg'
                }
                alt="toggle visibility"
                className={styles.icon}
                onClick={togglePasswordVisibility}
              />
              <Tooltip
                text={
                  <ul>
                    <li>Минимум 8 символов</li>
                    <li>Содержит цифру или символ</li>
                  </ul>
                }
                size="large"
                tooltipStyle={styles.customTooltip}
                textStyle={styles.customTextTooltip}
                imgStyle={styles.customImgTooltip}
              />
            </div>
          )}
        </div>
        {errors.length > 0 && (
          <div className={styles.errors_wrap}>
            {errors.map((item, index) => (
              <ErrorMessage
                text={item}
                key={index}
                biggerText={biggerErrorText}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FormPassword;
