'use client';
import styles from './FormInput.module.scss';
import { useState, useEffect } from 'react';

function FormInput({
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
}) {
  return (
    <div className={styles.box}>
      {label ? (
        <label
          htmlFor={id}
          className={
            disabled ? `${styles.label} ${styles.disabled}` : styles.label
          }
        >
          {label}
        </label>
      ) : null}
      {limit ? (
        <div className={styles.container}>
          <input
            className={`${styles.input} ${styles.inputCustom}`}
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
          />
          <span className={styles.customPlaceholder}>{limit}</span>
        </div>
      ) : (
        <input
          className={styles.input}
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
        />
      )}
    </div>
  );
}

export default FormInput;
