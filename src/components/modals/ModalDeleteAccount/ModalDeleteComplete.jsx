import React, { useState, useRef } from 'react';
import Link from 'next/link';
import usePreventScroll from '../../../hooks/usePreventScroll';
import styles from './ModalDeleteComplete.module.scss';

const ModalDeleteComplete = ({ open, handleClose, handleNext }) => {
  usePreventScroll(open);

  const [reason, setReason] = useState(''); // State for input reason
  const overlayRef = useRef(null);
  
  const handleModalClose = () => {
    setReason(''); // Clear reason input
    handleClose(); // Close the modal
  };

  if (!open) return null;

  const handleOverlayClick = (event) => {
    if (overlayRef.current && event.target === overlayRef.current) {
      handleModalClose(); // Use the new close handler
    }
  };

  const handleReasonChange = (event) => {
    setReason(event.target.value); // Update state on input change
  };

  const handleSendReason = () => {
    alert(`Reason sent: ${reason}`); // Replace this with actual logic
    handleModalClose(); // Close the modal after sending
    handleNext(); // Open the next modal if needed
  };

  return (
    <div ref={overlayRef} className={styles.modal_overlay} onClick={handleOverlayClick}>
      <div className={styles.modal_info}>
        <h2 className={styles.modal_title}>Ваш аккаунт удалён</h2>
        <div className={styles.modal_content}>
          <p className={styles.modal_content_text}>
            Расскажите о причинах удаления аккаунта:
          </p>

          <div className={styles.modal_input_group}>
            <textarea
              id="reason"
              value={reason}
              onChange={handleReasonChange}
              className={styles.modal_input}
              placeholder="Введите вашу причину здесь..."
              rows="4"
            />
          </div>
        </div>

        <div className={styles.modal_actions}>
          <Link href="/" passHref>
            <button
              className={`${styles.modal_dialog_button} ${styles.modal_back_btn}`}
              onClick={handleModalClose}
            >
              <span className={styles.first_letter}>Пропустить</span>
            </button>
          </Link>
          <button
            onClick={handleSendReason}
            className={`${styles.modal_dialog_button} ${styles.modal_next_btn} ${!reason ? styles.disabled_button : ''}`}
            disabled={!reason}
          >
            <span className={styles.first_letter}>Отправить</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalDeleteComplete;
