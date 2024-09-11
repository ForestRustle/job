import styles from './FormSelect.module.scss';
import { useState, useEffect, useRef } from 'react';

function FormSelect({
  id,
  label,
  array,
  valueName,
  disabled,
  disabledTime,
  onChange,
  className,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selectWrapperRef = useRef(null);

  const handleChange = (event) => {
    setIsOpen(false);
    onChange(event);
    // проблема с стрелкой - не вовращается пока выбран input
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        selectWrapperRef.current &&
        !selectWrapperRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectWrapperRef]);

  const handleSelectClick = () => {
    if (!disabled && !disabledTime) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div
      ref={selectWrapperRef}
      className={styles.select__wrapper}
      onClick={handleSelectClick}
    >
      <select
        className={`${styles.select} ${className}`}
        disabled={disabled || disabledTime}
        value={valueName}
        onChange={handleChange}
        id={id}
      >
        <option value="" disabled hidden className={styles.placeholder}>
          {label}
        </option>
        {array.map((item, index) => (
          <option key={index} value={item} className={styles.option}>
            {item}
          </option>
        ))}
      </select>
      <div
        className={
          isOpen
            ? `${styles.select__arrow} ${styles.open}`
            : `${styles.select__arrow}`
        }
      ></div>
    </div>
  );
}

export default FormSelect;
