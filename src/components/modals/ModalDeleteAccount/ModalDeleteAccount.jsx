import React, { useState, useRef } from 'react';
import Link from 'next/link';
import usePreventScroll from '../../../hooks/usePreventScroll';
import styles from './ModalDeleteAccount.module.scss';

const ModalDeleteAccount = ({ open, handleClose, handleNext }) => {
  usePreventScroll(open);
  
  const [currentPassword, setCurrentPassword] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const overlayRef = useRef(null); // Ref to the overlay

  if (!open) return null;

  const handleOverlayClick = (event) => {
    if (overlayRef.current && event.target === overlayRef.current) {
      handleClose();
    }
  };

  const handlePasswordChange = (event) => {
    setCurrentPassword(event.target.value);
  };

  const handleCheckboxChange = (event) => {
    setIsConfirmed(event.target.checked);
  };

  const isDeleteButtonEnabled = currentPassword !== '' && isConfirmed;

  return (
    <div 
      ref={overlayRef} 
      className={styles.modal_overlay} 
      onClick={handleOverlayClick}
    >
      <div className={styles.modal_company_info}>
        <h2 className={styles.modal_title}>Удалить аккаунт</h2>
        <div className={styles.modal_content}>
          <p className={styles.modal_content_text}>
            Вы можете решить Ваш вопрос через <a href="">поддержку</a> 
          </p>
          <div className={styles.modal_input_group}>
            <label htmlFor="currentPassword" className={styles.modal_label}>
              Текущий пароль:
            </label>
            <input
              type="password"
              id="currentPassword"
              value={currentPassword}
              onChange={handlePasswordChange}
              className={styles.modal_input}
              required
            />
          </div>
          <div className={styles.modal_checkbox_group}>
            <input
              type="checkbox"
              id="confirmCheckbox"
              checked={isConfirmed}
              onChange={handleCheckboxChange}
              className={styles.modal_checkbox}
            />
            <label htmlFor="confirmCheckbox" className={styles.modal_checkbox_label}>
              Подтверждаю удаление аккаунта
            </label>
          </div>
        </div>
        <div className={styles.modal_actions}>
          <Link href="/" passHref>
            <button
              className={`${styles.modal_dialog_button} ${styles.modal_back_btn}`}
              onClick={handleClose}
            >
              <span className={styles.first_letter}>Отмена</span>
            </button>
          </Link>
          <button
            onClick={handleNext}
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


