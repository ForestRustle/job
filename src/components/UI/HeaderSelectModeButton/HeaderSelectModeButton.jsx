import { usePathname } from 'next/navigation';
import styles from './HeaderSelectModeButton.module.scss';
import { useState, useEffect, useRef } from 'react';
import { useCookie } from '@/hooks/useCookie';
import { useDispatch } from 'react-redux';
import { switchToApplicant, switchToEmployer } from '@/store/modeSlice';

function HeaderSelectModeButton({
  id,
  label,
  array,
  valueName,
  disabled,
  disabledTime,
  onChange,
  className,
  bottom,
  value,
  isNumber,
}) {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const [mode, setMode] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const selectWrapperRef = useRef(null);
  const modeCurrent = useCookie('user_mode');
  const modes = [
    {
      value: 'employer',
      label: 'Работодатель',
    },
    {
      value: 'applicant',
      label: 'Соискатель',
    },
  ];
  useEffect(() => {
    const shouldSetModeToSecond =
      modeCurrent === modes[0].value ||
      pathname.includes('resumes') ||
      pathname.includes('employer');
    const shouldSetModeToFirst =
      modeCurrent === modes[1].value ||
      pathname.includes('vacancies') ||
      pathname.includes('applicant');

    if (shouldSetModeToFirst) {
      setMode(modes[0].label);
    } else if (shouldSetModeToSecond) {
      setMode(modes[1].label);
    }
  }, [modeCurrent, pathname]);

  const handleChange = (selectedItem, index) => {
    setIsOpen(false);
    setMode(selectedItem);
    if (selectedMode === modes[0].label) {
      // dispatch(switchToEmployer);
    }
    if (selectedMode === modes[1].label) {
      // dispatch(switchToApplicant);
    }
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

  return (
    <div
      ref={selectWrapperRef}
      className={`${styles.select_wrap}`}
    >
      <div
        className={
          isOpen
            ? `${styles.select} ${className} ${styles.active}`
            : `${styles.select} ${className}`
        }
      >
        {mode}
      </div>
      {isOpen ? (
        <div className={`${styles.menu__wrap}`}>
          <div className={styles.menu}>
            {modes.map((item, index) => (
              <div
                key={index}
                id={index}
                className={styles.option}
                onClick={() => handleChange(item.label, index)}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>
      ) : null}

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

export default HeaderSelectModeButton;
