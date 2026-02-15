'use client';
import FormOtp from '@/components/UI/Form/FormOtp/FormOtp';
import { postRestorePasswordConfirm } from '@/store/API/restorePasswordSlice';
import { useEffect, useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import classes from '../PasswordRecovery.module.scss';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';

import styles from './ModalStep2.module.scss';
const ModalStep2 = ({
    isOpen,
    onClose,
    onBack,
    onResend,
    email,
    isLoading,
    errors,
    restorePasswordData,
    onCodeChange,
    initialSeconds,
}) => {
    const { isMobile } = useResponsiveLayout();
    const [disabled, setDisabled] = useState(false);
    const [sendMoreTime, setSendMoreTime] = useState('Отправить снова');
    const [seconds, setSeconds] = useState(60);
    const [isActive, setIsActive] = useState(false);
    const [otp, setOtp] = useState('');
    const [errorOtp, setErrorOtp] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        if (isOpen) {
            const startSeconds = initialSeconds ? initialSeconds : 60;
            console.log('Initial seconds:', initialSeconds);
            setSeconds(startSeconds);
            setIsActive(true);
            setDisabled(true);
        }
    }, [isOpen, initialSeconds]);

    useEffect(() => {
        let timer;
        if (isActive && seconds > 0) {
            timer = setInterval(() => {
                setSeconds((prevSeconds) => prevSeconds - 1);
            }, 1000);
        } else if (seconds === 0 && isActive) {
            setIsActive(false);
            setSendMoreTime('Отправить снова');
            setDisabled(false);
        }

        return () => clearInterval(timer);
    }, [isActive, seconds]);

    useEffect(() => {
        if (seconds > 0) {
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;
            setSendMoreTime(
                `Отправить снова через ${minutes
                    .toString()
                    .padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
            );
        }
    }, [seconds]);

    const startTimer = () => {
        setSeconds(60);
        setDisabled(true);
        setIsActive(true);
        onResend(); // Вызываем функцию повторной отправки кода
    };

    const handleOtpChange = useCallback(
        (e) => {
            const input = e.target.value;
            setOtp(input);
            if (input.length === 4) {
                dispatch(postRestorePasswordConfirm({ email, otp: input })).then((response) => {
                    const isSuccess = response.meta?.requestStatus === 'fulfilled';
                    if (!isSuccess) {
                        setErrorOtp(true);
                    }
                });
            }
        },
        [dispatch, email]
    );

    if (!isOpen) return null;

    return (
        <div className={classes.modal_overlay}>
            <div className={classes.modal_info}>
                <div className={classes.modal_header}>
                    <button
                        className={classes.modal_backimgwrap}
                        onClick={(e) => {
                            e.preventDefault();
                            onBack();
                        }}
                    >
                        <img
                            className={classes.modal_backimg}
                            src={
                                isMobile
                                    ? '/images/modals/back-mobile.svg'
                                    : '/images/modals/back.svg'
                            }
                            alt="Back"
                        />
                    </button>
                    <h2 className={classes.modal_title}>Восстановление пароля</h2>
                </div>
                <p className={styles.step_indicator}>Шаг 2 из 3</p>
                <form className={styles.modal_content}>
                    <h3 className={styles.otp_form_title}>Подтвердите Ваш Email</h3>
                    <div className={styles.otp_form_text}>
                        Введите код, отправленный на почту{' '}
                        <div className={styles.otp_form_email}>{email}</div>
                    </div>

                    <div className={styles.code_input}>
                        <FormOtp
                            value={otp}
                            onChange={handleOtpChange}
                            inputName={'otp'}
                            biggerErrorText={true}
                            maxLength={4}
                            hasError={errorOtp}
                        />
                        {errorOtp && (
                            <div className={styles.otp_error}>
                                Проверьте правильность ввода или отправьте новый код
                            </div>
                        )}
                    </div>
                    <div className={styles.btn_wrap_step_two}>
                        <button
                            className={`${styles.link} ${styles.underline}`}
                            disabled={disabled}
                            onClick={(e) => {
                                e.preventDefault();
                                startTimer();
                            }}
                        >
                            {sendMoreTime}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ModalStep2;
