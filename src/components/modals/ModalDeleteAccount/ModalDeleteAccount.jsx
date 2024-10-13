import React, { useState, useRef } from 'react';
import Link from 'next/link';
import usePreventScroll from '../../../hooks/usePreventScroll';
import FormCheckbox from '../../UI/Form/FormCheckbox/FormCheckbox'; // Ensure import is correct
import styles from './ModalDeleteAccount.module.scss';

const ModalDeleteAccount = ({ open, handleClose, handleNext }) => {
  usePreventScroll(open);

  const [currentPassword, setCurrentPassword] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const overlayRef = useRef(null);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [error, setError] = useState(''); // State for error messages
  const correctPassword = 'testPassword123'; // Hardcoded password

  const handleModalClose = () => {
    setShowNewPassword(false); // Hide the password on close
    setCurrentPassword(''); // Optionally reset the password input
    setError(''); // Clear any error message
    handleClose(); // Close the modal
  };

  if (!open) return null;

  const handleOverlayClick = (event) => {
    if (overlayRef.current && event.target === overlayRef.current) {
      handleModalClose(); // Use the new close handler
    }
  };

  const handlePasswordChange = (event) => {
    setCurrentPassword(event.target.value);
    setError(''); // Reset error when user types
  };

  const handleCheckboxChange = (event) => {
    setIsConfirmed(event.target.checked); // Update state on click
  };

  const toggleNewPasswordVisibility = () => {
    setShowNewPassword(!showNewPassword);
  };

  const isDeleteButtonEnabled = currentPassword !== '' && isConfirmed;

  const handleDeleteAccount = () => {
    if (currentPassword === correctPassword) {
      setError('');
      handleModalClose(); // Close the delete account modal
      handleNext(); // Open the next modal
    } else {
      setError('Пароль не подходит. Пожалуйста, попробуйте снова.'); // "Password does not match. Please try again."
    }
  };

  return (
    <div ref={overlayRef} className={styles.modal_overlay} onClick={handleOverlayClick}>
      <div className={styles.modal_info}>
        <h2 className={styles.modal_title}>Удалить аккаунт</h2>
        <div className={styles.modal_content}>
          <p className={styles.modal_content_text}>
            Вы можете решить Ваш вопрос через <a href="">поддержку</a>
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
          <Link href="/" passHref>
            <button
              className={`${styles.modal_dialog_button} ${styles.modal_back_btn}`}
              onClick={handleModalClose}
            >
              <span className={styles.first_letter}>Отмена</span>
            </button>
          </Link>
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
