'use client';

import React, { useState } from 'react';
import usePreventScroll from '../../../hooks/usePreventScroll';
import FormCheckbox from '../../UI/Form/FormCheckbox/FormCheckbox'; 
import styles from './ModalDeleteAccount.module.scss';

const ModalDeleteAccount = ({ open, handleClose, handleNext, mode, goToSupport }) => {
  usePreventScroll(open);

  const [currentPassword, setCurrentPassword] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [error, setError] = useState('');
  const correctPassword = 'testPassword123';

  const handleModalClose = () => {
    setShowNewPassword(false);
    setCurrentPassword('');
    setError('');
    handleClose();
  };

  const handlePasswordChange = (event) => {
    setCurrentPassword(event.target.value);
    setError('');
  };

  const handleCheckboxChange = (event) => {
    setIsConfirmed(event.target.checked);
  };

  const toggleNewPasswordVisibility = () => {
    setShowNewPassword(!showNewPassword);
  };

  const isDeleteButtonEnabled = currentPassword !== '' && isConfirmed;

  const handleDeleteAccount = () => {
    if (currentPassword === correctPassword) {
      setError('');
      handleModalClose();
      handleNext();
    } else {
      setError('Неверный пароль');
    }
  };

  const handleSupportClick = (e) => {
    e.preventDefault();
    handleModalClose();
    goToSupport(); 
  };

  if (!open) return null;

  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal_info}>
        <h2 className={styles.modal_title}>Удалить аккаунт</h2>
        <div className={styles.modal_content}>
          <p className={styles.modal_content_text}>
            Вы можете решить Ваш вопрос через <a href="" onClick={handleSupportClick}>поддержку</a>
          </p>

          <div className={styles.modal_input_group}>
            <label htmlFor="currentPassword" className={styles.modal_label}>Текущий пароль:</label>
            <div className={styles.inputContainer}>
              <input
                type={showNewPassword ? "text" : "password"}
                id="currentPassword"
                value={currentPassword}
                onChange={handlePasswordChange}
                className={`${styles.modal_input} ${!showNewPassword && styles.hiddenPassword}`}
                autoComplete="new-password"
              />
              <img
                src="/images/form/visibility_off.svg"
                alt="toggle visibility"
                className={styles.icon}
                onClick={toggleNewPasswordVisibility}
              />
            </div>
            {error && <p className={styles.error_message}>{error}</p>}
          </div>

          <FormCheckbox
            label={null}
            array={['Вы подтверждаете, что все Ваши данные будут удалены без возможности восстановления']}
            nameCheckbox="confirmCheckbox"
            id="confirmCheckbox"
            onChange={handleCheckboxChange}
            disabled={false}
          />
        </div>

        <div className={styles.modal_actions}>
          <button
            className={`${styles.modal_dialog_button} ${styles.modal_back_btn}`}
            onClick={handleModalClose}
          >
            <span className={styles.first_letter}>Отмена</span>
          </button>
          <button
            onClick={handleDeleteAccount}
            className={`${styles.modal_dialog_button} ${styles.modal_next_btn} ${!isDeleteButtonEnabled ? styles.disabled_button : ''}`}
            disabled={!isDeleteButtonEnabled}
          >
            <span className={styles.first_letter}>Удалить аккаунт</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalDeleteAccount;
