import React from 'react';
import FormButton from '../../UI/Form/FormButton/FormButton';
import styles from './PersonalInfo.module.scss';

const PersonalInfo = ({ about }) => {
  const handleFocus = (e) => {
    e.target.classList.add(styles.focused);
  };

  const handleBlur = (e) => {
    e.target.classList.remove(styles.focused);
  };

  return (
    <div className={styles.aboutSection}>
      <h2 className={styles.title}>О себе</h2>
      <textarea
        className={styles.textarea}
        value={about}
        placeholder="Введите не менее 50 символов"
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
      <FormButton />
    </div>
  );
};

export default PersonalInfo;
