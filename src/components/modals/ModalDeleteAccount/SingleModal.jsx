'use client';

import React, { useState } from 'react';
import styles from './SingleModal.module.scss';

const SingleModal = ({ state, onClose }) => {
  const [reason, setReason] = useState('');
  const [error, setError] = useState(null);

  const handleSendReason = async () => {
    try {
      const response = await fetch('https://api.test.job.akatosphere.ru/send_feedback/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: reason }),
      });

      if (!response.ok) {
        throw new Error('Ошибка при отправке данных. Попробуйте позже.');
      }

      const data = await response.json();
      console.log('Feedback sent successfully:', data);
      onClose(); // Закрыть модальное окно после успешной отправки
    } catch (err) {
      setError('Ошибка при отправке данных. Попробуйте позже.');
    }
  };

  if (!state) return null;

  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal_info}>
        <h2 className={styles.modal_title}>
          {state === 'delete' && 'Удалить аккаунт'}
          {state === 'complete' && 'Ваш аккаунт удалён'}
          {state === 'goodbye' && 'Спасибо!'}
        </h2>

        <div className={styles.modal_content}>
          {state === 'delete' && (
            <p>Вы уверены, что хотите удалить аккаунт? Все данные будут безвозвратно потеряны.</p>
          )}
          {state === 'complete' && (
            <>
              <p>Расскажите о причинах удаления аккаунта</p>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Введите причину (необязательно)"
                className={styles.modal_input}
              />
              {error && <p className={styles.error_text}>{error}</p>}
            </>
          )}
          {state === 'goodbye' && <p>Будем рады видеть Вас снова</p>}
        </div>

        <div className={styles.modal_actions}>
          {state === 'delete' && (
            <button onClick={onClose} className={styles.modal_dialog_button}>
              Отмена
            </button>
          )}
          {state === 'complete' && (
            <>
              <button onClick={onClose} className={styles.modal_dialog_button}>
                Пропустить
              </button>
              <button onClick={handleSendReason} className={styles.modal_dialog_button}>
                Отправить
              </button>
            </>
          )}
          {state === 'goodbye' && (
            <button onClick={onClose} className={styles.modal_dialog_button}>
              Закрыть
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SingleModal;