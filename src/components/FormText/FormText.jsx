'use client';
import styles from './FormText.module.scss';

function FormInput({ id, label, inputName, rows, min, max, placeholder }) {
  return (
    <div className={styles.box}>
      {label ? (
        <label className={styles.label} htmlFor={id}>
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
        placeholder={placeholder}
      />
    </div>
  );
}

export default FormInput;
