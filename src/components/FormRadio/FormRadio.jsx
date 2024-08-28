import styles from './FormRadio.module.scss';

function FormRadio({ label, nameRadio, value, idRadio }) {
  return (
    <div className={styles.container}>
      <div className={styles.radio}>
        <input
          className={styles.input}
          name={nameRadio}
          type="radio"
          value={value}
          id={idRadio}
        />
        <label className={styles.label} htmlFor={idRadio}></label>
      </div>
      <label className={styles.label} htmlFor={idRadio}>
        {label}
      </label>
    </div>
  );
}

export default FormRadio;
