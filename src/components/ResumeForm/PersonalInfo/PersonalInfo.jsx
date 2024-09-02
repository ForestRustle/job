'use client';
import React from 'react';
import FormButton from '../../UI/Form/FormButton/FormButton';
import styles from './PersonalInfo.module.scss';

const PersonalInfo = ({ about, setAbout }) => {
  return (
    <div className={styles.aboutSection}>
      <h2 className={styles.title}>О себе</h2>
      <textarea
        className={styles.textarea}
        value={about}
        onChange={(e) => setAbout(e.target.value)}
        placeholder="Введите не менее 50 символов"
        onFocus={(e) => e.target.classList.add(styles.focused)}
        onBlur={(e) => e.target.classList.remove(styles.focused)}
      />
      <FormButton />
    </div>
  );
};

export default PersonalInfo;
