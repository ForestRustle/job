'use client';
import styles from './FormInput.module.scss';
import { useState, useEffect } from 'react';
import { addError, removeError, setErrorText } from '@/store/errorSlice';
import { useDispatch, useSelector } from 'react-redux';

function FormInput({
  value,
  limit,
  id,
  label,
  type,
  inputName,
  pattern,
  size,
  accept,
  min,
  max,
  placeholder,
  disabled,
  isCleanedInput,
}) {
  const dispatch = useDispatch();
  const isError = useSelector((state) => {
    state.calendar.isError;
  });
  const errorText = useSelector((state) => {
    const errorText = state.error.errorText;
    return errorText !== '' ? errorText : null;
  });

  const [inputValue, setInputValue] = useState(value);

  const [isClean, setIsClean] = useState(false);

  const handleChange = (e) => {
    setInputValue(e.target.value);
    if (e.target.value.trim() === '') {
      dispatch(addError());
    } else {
      dispatch(removeError());
    }
  };

  const clean = () => {
    setInputValue('');
    setIsClean(false);
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value.trim());
    setIsClean(e.target.value.trim() !== '' && isCleanedInput);
  };

  return (
    <div className={styles.box}>
      {label && (
        <label
          htmlFor={id}
          className={
            disabled ? `${styles.label} ${styles.disabled}` : styles.label
          }
        >
          {label}
        </label>
      )}
      {limit ? (
        <div className={styles.container}>
          <input
            className={
              isClean
                ? `${styles.input} ${styles.inputCustom} ${styles.padding}`
                : `${styles.input} ${styles.inputCustom}`
            }
            id={id}
            type={type}
            name={inputName}
            max={max}
            min={min}
            pattern={pattern}
            size={size}
            accept={accept}
            placeholder={placeholder}
            disabled={disabled}
            value={inputValue}
            onChange={handleInputChange}
          />
          <span className={styles.customPlaceholder}>{limit}</span>
          {isClean && (
            <button onClick={clean} className={styles.clean}>
              <img
                className={styles.clean__img}
                src="/images/form/clean-input.svg"
                alt="clean"
              />
            </button>
          )}
        </div>
      ) : (
        <div className={styles.container}>
          <input
            className={
              isClean ? `${styles.input} ${styles.padding}` : `${styles.input} `
            }
            id={id}
            type={type}
            name={inputName}
            max={max}
            min={min}
            pattern={pattern}
            size={size}
            accept={accept}
            placeholder={placeholder}
            disabled={disabled}
            value={inputValue}
            onChange={handleInputChange}
          />
          {isClean && (
            <button onClick={clean} className={styles.clean}>
              <img src="/images/form/clean-input.svg" alt="clean" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default FormInput;
