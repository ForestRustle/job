import styles from './FormAddress.module.scss';
import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';

function FormAddress({
  id,
  label,
  arrays,
  valueName,
  disabled,
  disabledTime,
  onChange,
  className,
}) {
  //работа стрелки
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

  //стор с адресами

  const storeData = useSelector((state) => state.addresses);

  return (
    <div className={styles.addressBlock}>
      <label className={styles.label} htmlFor="address">
        Адрес
      </label>
      <div className={styles.address__selectbox}>
        <div
          ref={selectWrapperRef}
          className={styles.select__wrapper}
          onClick={handleSelectClick}
          id="address"
        >
          <div
            className={`${styles.select} ${className}`}
            disabled={disabled || disabledTime}
            value={valueName}
            onChange={handleChange}
            id={id}
          >
            {isOpen ? (
              <div className={styles.menu__wrap}>
                {storeData.map((item, index) => (
                  <div key={index} id={index} className={styles.option}>
                    {item}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          <div
            className={
              isOpen
                ? `${styles.select__arrow} ${styles.open}`
                : `${styles.select__arrow}`
            }
          ></div>
        </div>
        <button className={styles.addButton}>Добавить адрес</button>
      </div>
    </div>
  );
}

export default FormAddress;
