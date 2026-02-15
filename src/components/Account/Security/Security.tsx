'use client';
import React, { useState } from 'react';
import styles from './Security.module.scss';
import FormPassword from '@/components/UI/Form/FormPassword/FormPassword';
import Notification from '@/components/UI/Notification/Notification';
import { useCookie } from '@/hooks/useCookie';
import { BASE_URL } from '@/store/API/path';

const Security = () => {
    // Состояния для паролей
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [currentPasswordError, setCurrentPasswordError] = useState('');
    const [errors, setErrors] = useState([]);
    const [isChangingPassword, setIsChangingPassword] = useState(false);
    const [showNotification, setShowNotification] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    // Ключи для сброса компонентов FormPassword
    const [currentPasswordKey, setCurrentPasswordKey] = useState(0);
    const [newPasswordKey, setNewPasswordKey] = useState(0);

    const accessToken = useCookie('access_token');

    //Сброс всех состояний
    const resetForm = () => {
        setCurrentPassword('');
        setNewPassword('');
        setIsChangingPassword(false);
        setErrors([]);
        // Инкрементируем ключи для полного сброса компонентов FormPassword
        setCurrentPasswordKey((prev) => prev + 1);
        setNewPasswordKey((prev) => prev + 1);
    };

    const validateNewPassword = (password) => {
        const validationErrors = [];
        if (password.length < 8) {
            validationErrors.push('Пароль должен содержать минимум 8 символов.');
        }
        if (!/^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/.test(password)) {
            validationErrors.push('Допустима только латиница.');
        }
        if (!/[0-9!@#$%^&*]/.test(password)) {
            validationErrors.push(
                'Пароль должен содержать хотя бы одну цифру или специальный символ.'
            );
        }
        return validationErrors;
    };

    const handleChangePasswordClick = () => {
        setIsChangingPassword(true);
        setErrors([]);
    };

    const changePassword = async () => {
        try {
            if (!accessToken) {
                throw new Error('Не удалось найти токен для авторизации');
            }

            const newPasswordErrors = validateNewPassword(newPassword);
            if (newPasswordErrors.length > 0) {
                setErrors(newPasswordErrors);
                return;
            }

            const response = await fetch(`${BASE_URL}/change-password/`, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`,
                },
                body: JSON.stringify({
                    password: currentPassword,
                    new_password: newPassword,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Неверный текущий пароль');
            }

            resetForm();
            setShowNotification(true);

            setTimeout(() => {
                setShowNotification(false);
            }, 3000);
        } catch (error) {
            setCurrentPasswordError([error.message]);
        }
    };

    const handleSaveClick = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        await changePassword();
        setIsSaving(false);
    };

    return (
        <div className={styles.form}>
            {showNotification && (
                <div className={styles.notification}>
                    <Notification
                        text="Пароль изменен"
                        onClose={() => setShowNotification(false)}
                    />
                </div>
            )}
            <div className={styles.formGroup}>
                <div className={styles.inputContainer}>
                    <FormPassword
                        key={currentPasswordKey} // Добавляем ключ для полного сброса компонента
                        value={currentPassword}
                        label={'Текущий пароль'}
                        id="currentPassword"
                        biggerErrorText={true}
                        inputName="currentPassword"
                        placeholder={isChangingPassword ? '' : '••••••••'}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className={styles.input}
                        disabled={!isChangingPassword}
                        noValidate={true}
                        forEnter={true}
                        currentPasswordErrors={currentPasswordError ? [currentPasswordError] : []}
                    />

                    {!isChangingPassword && (
                        <button
                            className={styles.changePasswordButton}
                            onClick={handleChangePasswordClick}
                        >
                            Изменить пароль
                        </button>
                    )}
                </div>
                {isChangingPassword && (
                    <>
                        <div className={styles.formGroup}>
                            <FormPassword
                                key={newPasswordKey} // Добавляем ключ для полного сброса компонента
                                value={newPassword}
                                label="Новый пароль"
                                id="newPassword"
                                inputName="newPassword"
                                biggerErrorText={true}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className={styles.input}
                            />
                        </div>

                        <div className={styles.boxBtn}>
                            <button
                                className={styles.saveButton}
                                onClick={handleSaveClick}
                                disabled={isSaving}
                            >
                                Сохранить
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Security;
