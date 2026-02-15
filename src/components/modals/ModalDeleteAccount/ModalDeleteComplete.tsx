'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import usePreventScroll from '../../../hooks/usePreventScroll';
import { BASE_URL } from '@/store/API/path';
import styles from './ModalDeleteComplete.module.scss';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import { errorMaxSymbols, errorMinSymbols } from '@/error';

const ModalDeleteComplete = ({ open, handleClose, handleNext, handleSkip }) => {
    usePreventScroll(open);

    const [reason, setReason] = useState('');
    const [error, setError] = useState([]);
    const [isSending, setIsSending] = useState(false);
    const overlayRef = useRef(null);

    const handleModalClose = () => {
        setReason('');
        setError([]);
        handleClose();
    };

    if (!open) return null;

    const handleOverlayClick = (event) => {
        if (overlayRef.current && event.target === overlayRef.current) {
            handleModalClose();
        }
    };

    const handleReasonChange = (event) => {
        setReason(event.target.value);
    };

    const validateMessage = (text) => {
        const validationErrors = [];
        if (text.length > 1000) {
            validationErrors.push({
                id: 'text length',
                text: errorMaxSymbols(1000),
            });
        }
        return validationErrors;
    };

    const sendFeedback = async () => {
        setIsSending(true);
        setError([]);

        const validationErrors = validateMessage(reason);
        if (validationErrors.length > 0) {
            setError(validationErrors);
            setIsSending(false);
            return false;
        }

        try {
            const response = await fetch(`${BASE_URL}/send_feedback/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: reason }),
            });

            if (!response.ok) {
                throw new Error('Ошибка при отправке данных. Попробуйте позже.');
            }

            const data = await response.json();
            console.log('Feedback sent successfully:', data);
            return true;
        } catch (err) {
            console.error(err);
            setError([
                {
                    id: 'send',
                    text: 'Ошибка при отправке данных. Попробуйте позже.',
                },
            ]);
            return false;
        } finally {
            setIsSending(false);
        }
    };

    const handleSendReason = async () => {
        const res = await sendFeedback();
        if (!res) return;
        handleModalClose();
        handleNext();
    };

    return (
        <div ref={overlayRef} className={styles.modal_overlay} onClick={handleOverlayClick}>
            <div className={styles.modal_info}>
                <h2 className={styles.modal_title}>Ваш аккаунт удалён</h2>
                <div className={styles.modal_content}>
                    <p className={styles.modal_content_text}>
                        Расскажите о причинах удаления аккаунта
                    </p>

                    <div className={styles.modal_input_group}>
                        <textarea
                            id="reason"
                            value={reason}
                            onChange={handleReasonChange}
                            className={styles.modal_input}
                            rows="4"
                            placeholder="Введите причину (необязательно)"
                            disabled={isSending}
                        />
                    </div>

                    {error.length > 0 &&
                        error.map((error) => (
                            <ErrorMessage key={error.id} noimg={true} text={error.text} />
                        ))}
                </div>

                <div className={styles.modal_actions}>
                    <button
                        className={`${styles.modal_dialog_button} ${styles.modal_back_btn}`}
                        onClick={() => {
                            handleSkip(); // Open goodbye modal
                            handleModalClose(); // Close the current modal
                        }}
                        disabled={isSending}
                    >
                        <span className={styles.first_letter}>Пропустить</span>
                    </button>
                    <button
                        onClick={handleSendReason}
                        className={`${styles.modal_dialog_button} ${styles.modal_next_btn}`}
                        disabled={isSending || !reason.trim()}
                    >
                        {isSending ? (
                            'Отправка...'
                        ) : (
                            <span className={styles.first_letter}>Отправить</span>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ModalDeleteComplete;
