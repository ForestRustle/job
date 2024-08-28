'use client';
import styles from './FormText.module.scss';

function FormInput({
  id,
  label,
  inputName,
  rows,
  min,
  max,
  placeholder,
  disabled,
}) {
  return (
    <div className={styles.box}>
      {label ? (
        <label
          className={styles.label}
          htmlFor={id}
          className={
            disabled ? `${styles.label} ${styles.disabled}` : styles.label
          }
        >
          {label}
        </label>
      ) : null}

      <textarea
        className={styles.input}
        id={id}
        name={inputName}
        maxLength={max}
        minLength={min}
        rows={rows}
        disabled={disabled}
        placeholder={placeholder}
      />
    </div>
  );
}

export default FormInput;
