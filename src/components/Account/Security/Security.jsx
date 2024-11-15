import React, { useState } from 'react';
import styles from './Security.module.scss';
import Tooltip from '@/components/UI/Tooltip/Tooltip';
import Notification from '@/components/UI/Notification/Notification';

const Security = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [errors, setErrors] = useState([]);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [currentPasswordFocused, setCurrentPasswordFocused] = useState(false);
  const [newPasswordFocused, setNewPasswordFocused] = useState(false);

  const getSavedPassword = () => {
    return 'testPassword123';
  };

  const handleChangePasswordClick = () => {
    setIsChangingPassword(true);
    setErrors([]);
  };

  const handleCurrentPasswordChange = (e) => {
    setCurrentPassword(e.target.value);
    setErrors([]);
  };

  const handleNewPasswordChange = (e) => {
    setNewPassword(e.target.value);
    setErrors([]);
  };

  const validatePassword = (password) => {
    const validationErrors = [];
    if (password.length < 8) {
      validationErrors.push('Пароль должен содержать минимум 8 символов');
    }
    if (!/^[A-Za-z\d!@#$%^&*]+$/.test(password)) {
      validationErrors.push('Допустима только латиница');
    }
    if (!(/\d/.test(password) || /[!@#$%^&*]/.test(password))) {
      validationErrors.push('Пароль должен содержать хотя бы одну цифру или специальный символ');
    }
    if (/\s/.test(password)) {
      validationErrors.push('Пароль не может содержать пробелы');
    }
    return validationErrors;
  };

  const handleSaveClick = async (e) => {
    e.preventDefault();

    if (currentPassword !== getSavedPassword()) {
      setErrors(['Введенный пароль не совпадает с текущим паролем.']);
      return;
    }

    const validationResult = validatePassword(newPassword);
    if (validationResult.length > 0) {
      setErrors(validationResult);
      return;
    }

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setShowNotification(true);
    setCurrentPassword('');
    setNewPassword('');
    setIsChangingPassword(false);
    setErrors([]);
  };

  const toggleCurrentPasswordVisibility = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowCurrentPassword(!showCurrentPassword);
    document.getElementById('currentPassword').focus();
  };

  const toggleNewPasswordVisibility = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowNewPassword(!showNewPassword);
    document.getElementById('newPassword').focus();
  };

  return (
    <div className={styles.container}>
      {showNotification && (
        <div className={styles.notification}>
          <Notification
            text="Пароль изменен"
            onClose={() => setShowNotification(false)}
          />
        </div>
      )}
      <div className={styles.formGroup}>
        <label className={styles.label}>Текущий пароль</label>
        <div className={styles.inputContainer}>
          <input
            id="currentPassword"
            type={showCurrentPassword ? 'text' : 'password'}
            value={currentPassword}
            onChange={handleCurrentPasswordChange}
            onFocus={() => setCurrentPasswordFocused(true)}
            onBlur={() => setCurrentPasswordFocused(false)}
            placeholder={isChangingPassword ? '' : '●●●●●●●●'}
            className={styles.input}
            readOnly={!isChangingPassword}
            disabled={!isChangingPassword}
          />
          {currentPasswordFocused && (
            <>
              <img
                src={showCurrentPassword ? '/images/form/visibility_on.svg' : '/images/form/visibility_off.svg'}
                alt="toggle visibility"
                className={styles.icon}
                onMouseDown={(e) => e.preventDefault()}
                onClick={toggleCurrentPasswordVisibility}
              />
              <Tooltip
                text="Введите ваш текущий пароль"
                size="large"
                tooltipStyle={styles.customTooltip}
                textStyle={styles.customTextTooltip}
                imgStyle={styles.customImgTooltip}
              />
            </>
          )}
          {!isChangingPassword && (
            <button className={styles.changePasswordButton} onClick={handleChangePasswordClick}>
              Изменить пароль
            </button>
          )}
        </div>

        {isChangingPassword && (
          <>
            <div className={styles.formGroup}>
              <label className={styles.label}>Новый пароль</label>
              <div className={styles.inputContainer}>
                <input
                  id="newPassword"
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={handleNewPasswordChange}
                  onFocus={() => setNewPasswordFocused(true)}
                  onBlur={() => setNewPasswordFocused(false)}
                  className={`${styles.input} ${errors.length > 0 ? styles.errorBorder : ''}`}
                />
                {newPasswordFocused && (
                  <>
                    <img
                      src={showNewPassword ? '/images/form/visibility_on.svg' : '/images/form/visibility_off.svg'}
                      alt="toggle visibility"
                      className={styles.icon}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={toggleNewPasswordVisibility}
                    />
                    <Tooltip
                      text={
                        <ul>
                          <li>Минимум 8 символов</li>
                          <li>Содержит цифру или символ</li>
                        </ul>
                      }
                      size="large"
                      tooltipStyle={styles.customTooltip}
                      textStyle={styles.customTextTooltip}
                      imgStyle={styles.customImgTooltip}
                    />
                  </>
                )}
              </div>
            </div>

            {errors.length > 0 && (
              <div className={styles.errorMessage}>
                <div className={styles.errorIcon}>
                  <span role="img" aria-label="error"><img src="" alt="" /></span>
                </div>
                <div className={styles.errorText}>
                  <ul>
                    {errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <button
              className={styles.saveButton}
              onClick={handleSaveClick}
              disabled={isSaving}
            >
              Сохранить
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Security;
