import styles from './FormSelect.module.scss';

function FormSelect({
  label,
  array,
  valueName,
  disabled,
  disabledTime,
  onChange,
}) {
  return (
    <select
      className={styles.select}
      disabled={disabled ? disabled : disabledTime}
      value={valueName}
      onChange={onChange}
    >
      <option value="" disabled hidden>
        {label}
      </option>
      {array.map((item, index) => (
        <option key={index} value={item} className={styles.option}>
          {item}
        </option>
      ))}
    </select>
  );
}

export default FormSelect;
