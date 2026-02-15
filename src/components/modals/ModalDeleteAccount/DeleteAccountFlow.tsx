'use client';
import React, { useState } from 'react';
import FormCheckbox from '../../UI/Form/FormCheckbox/FormCheckbox';
import { useUserId } from '../../../hooks/useUserId';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useCookie } from '@/hooks/useCookie';
import { BASE_URL } from '@/store/API/path';
import styles from './DeleteAccountFlow.module.scss';

const DeleteAccountFlow = ({ goToSupport, onCancel }) => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [error, setError] = useState('');
    const [step, setStep] = useState(1);
    const userId = useUserId('access_token');
    const accessToken = useCookie('access_token');
    const mode = useSelector((state) => state.mode);
    const router = useRouter();

    const isDeleteButtonEnabled = currentPassword !== '' && isConfirmed;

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

    const deleteAccount = async () => {
        if (!userId) {
            setError('Ошибка: Идентификатор пользователя не установлен.');
            return;
        }
        if (!accessToken) {
            setError('Ошибка: Токен авторизации отсутствует.');
            return;
        }
        const userType = mode === true ? 'applicant' : 'employer';
        const deleteUrl = `${BASE_URL}/${userType}/${userId}/delete/`;
        const requestBody = {
            password: currentPassword,
            is_confirm: isConfirmed,
        };
        try {
            const response = await fetch(deleteUrl, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`,
                },
                body: JSON.stringify(requestBody),
            });
            if (response.status === 204) {
                document.cookie = 'access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
                document.cookie = 'refresh_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
                setError('');
                setStep(2);
            } else {
                let errorMessage = 'Неверный пароль';
                const responseText = await response.text();
                try {
                    const errorData = JSON.parse(responseText);
                    errorMessage = errorData.detail || errorData.message || errorMessage;
                } catch (e) {
                    errorMessage = responseText || errorMessage;
                }
                setError(errorMessage);
            }
        } catch (error) {
            console.error('Network error:', error);
            setError(`Ошибка сети: ${error.message}`);
        }
    };

    const handleDeleteAccount = () => {
        if (currentPassword) {
            deleteAccount();
        } else {
            setError('Неверный пароль');
        }
    };

    const [reason, setReason] = useState('');
    const [feedbackError, setFeedbackError] = useState(null);
    const [isSending, setIsSending] = useState(false);

    const handleReasonChange = (event) => {
        setReason(event.target.value);
    };

    const sendFeedback = async () => {
        setIsSending(true);
        setFeedbackError(null);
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
        } catch (err) {
            console.error(err);
            setFeedbackError('Ошибка при отправке данных. Попробуйте позже.');
        } finally {
            setIsSending(false);
        }
    };

    const handleSendReason = async () => {
        await sendFeedback();
        setStep(3);
    };

    const handleSkip = () => {
        setStep(3);
    };

    const handleGoHome = () => {
        router.push('/');
        router.refresh();
    };

    const handleSupportClick = (e) => {
        e.preventDefault();

        if (typeof goToSupport === 'function') {
            onCancel();
            setTimeout(() => {
                goToSupport();
            }, 300);
        } else {
        }
    };

    return (
        <div className="delete-account-flow">
            {step === 1 && (
                <div className={styles.modal_info}>
                    <h2 className={styles.modal_title}>Удалить аккаунт</h2>
                    <div className={styles.modal_content}>
                        <p className={styles.modal_content_text}>
                            Вы можете решить Ваш вопрос через{' '}
                            <a href="#" onClick={handleSupportClick}>
                                поддержку
                            </a>
                        </p>

                        <div className={styles.modal_input_group}>
                            <label htmlFor="currentPassword" className={styles.modal_label}>
                                Текущий пароль
                            </label>
                            <div className={styles.inputContainer}>
                                <input
                                    type={showNewPassword ? 'text' : 'password'}
                                    id="currentPassword"
                                    value={currentPassword}
                                    onChange={handlePasswordChange}
                                    className={`${styles.modal_input} ${
                                        !showNewPassword && styles.hiddenPassword
                                    }`}
                                />
                                <img
                                    src={
                                        showNewPassword
                                            ? '/images/form/visibility_on.svg'
                                            : '/images/form/visibility_off.svg'
                                    }
                                    alt="toggle visibility"
                                    className={styles.icon}
                                    onClick={toggleNewPasswordVisibility}
                                />
                            </div>
                            {error && (
                                <div className={styles.error_container}>
                                    <img
                                        src="/images/form/state-error.svg"
                                        alt="Ошибка"
                                        className={styles.error_icon}
                                    />
                                    <p className={styles.error_message}>{error}</p>
                                </div>
                            )}
                        </div>

                        <FormCheckbox
                            label={null}
                            array={['Все Ваши данные будут удалены без возможности восстановления']}
                            nameCheckbox="confirmCheckbox"
                            id="confirmCheckbox"
                            onChange={handleCheckboxChange}
                            disabled={false}
                        />
                    </div>

                    <div className={styles.modal_actions}>
                        <button
                            onClick={handleDeleteAccount}
                            className={`${styles.modal_dialog_button} ${
                                styles.modal_next_btn
                            } ${!isDeleteButtonEnabled ? styles.disabled_button : ''}`}
                            disabled={!isDeleteButtonEnabled}
                        >
                            <span className={styles.first_letter}>Удалить аккаунт</span>
                        </button>
                        <button
                            onClick={onCancel}
                            className={`${styles.modal_dialog_button} ${styles.modal_back_btn}`}
                        >
                            <span className={styles.first_letter}>Отмена</span>
                        </button>
                    </div>
                </div>
            )}

            {step === 2 && (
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
                                className={styles.modal_input_textarea}
                                rows="4"
                                disabled={isSending}
                            />
                        </div>

                        {feedbackError && <p className={styles.error_text}>{feedbackError}</p>}
                    </div>

                    <div className={styles.modal_actions}>
                        <button
                            className={`${styles.modal_dialog_button} ${styles.modal_back_btn}`}
                            onClick={handleSkip}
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
            )}

            {step === 3 && (
                <div className={styles.modal_info}>
                    <h2 className={styles.modal_title}>Спасибо</h2>
                    <p className={styles.modal_content_text}>Будем рады видеть Вас снова</p>
                    <div className={styles.modal_actions}>
                        <button onClick={handleGoHome} className={styles.modal_dialog_button_home}>
                            Перейти на главную
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DeleteAccountFlow;
