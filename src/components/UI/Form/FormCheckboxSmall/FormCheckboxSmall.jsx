import styles from './FormCheckboxSmall.module.scss';

function FormCheckboxSmall({ label, array, nameCheckbox, id, onChange, disabled }) {
  return (
    <div className={styles.box}>
      <label className={styles.label}>{label}</label>
      {/* <div className={styles.container}> */}
        {array.map((item, index) => (
          <div key={`${id}-${index}`} className={styles.checkbox}>
            <div className={styles.customCheckbox}>
              <input
                id={`${id}-${index}`}
                className={styles.input}
                type="checkbox"
                name={nameCheckbox}
                value={item}
                onChange={onChange}
                disabled={disabled}
              />
              <label
                htmlFor={`${id}-${index}`}
                className={styles.customCheckboxLabel}
              ></label>
            </div>
            <label
              htmlFor={`${id}-${index}`}
              className={
                disabled
                  ? `${styles.labelItem} ${styles.disabled}`
                  : styles.labelItem
              }
            >
              {item}
            </label>
          </div>
        ))}
      {/* </div> */}
    </div>
  );
}

export default FormCheckboxSmall;
