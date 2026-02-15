'use client';

import {
    postRestorePasswordComplete,
    postRestorePasswordConfirm,
    postRestorePasswordInitiate,
    postRestorePasswordResendCode,
    resetRestorePasswordState,
    updateRestorePasswordData,
} from '@/store/API/restorePasswordSlice';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import ModalStep1 from './ModalStep1/ModalStep1';
import ModalStep2 from './ModalStep2/ModalStep2';
import ModalStep3 from './ModalStep3/ModalStep3';
import ModalStep4 from './ModalStep4/ModalStep4';
import { hideModalLog, showModalLog } from '@/store/modalSlice';

const PasswordRecovery = ({ isOpen, onClose }) => {
    const dispatch = useDispatch();
    const { restorePasswordData, responseErrors, isLoading, status } = useSelector(
        (state) => state.restorePassword
    );

    const [step, setStep] = useState(1);
    const [resendSeconds, setResendSeconds] = useState(null);

    const handleEmailSubmit = async (enteredEmail) => {
        dispatch(
            updateRestorePasswordData({
                nameKey: 'email',
                data: enteredEmail,
            })
        );

        try {
            const response = await dispatch(
                postRestorePasswordInitiate({ email: enteredEmail })
            ).unwrap();
            setResendSeconds(null);
        } catch (error) {
            const details = error?.detail;
            if (details === 'Слишком рано для повторной отправки кода. Попробуйте позже.') {
                const resendAvailableIn = error?.resend_available_in;
                setResendSeconds(resendAvailableIn);
                setStep(2);
                return { resendAvailableIn };
            }
            throw error;
        }
    };

    const handlePasswordSave = (newPassword) => {
        // console.log(newPassword, restorePasswordData.user.email);
        dispatch(
            postRestorePasswordComplete({
                email: restorePasswordData.user.email,
                new_password: newPassword,
            })
        );
    };

    const handleResendCode = () => {
        dispatch(postRestorePasswordResendCode(restorePasswordData.user.email));
    };

    // Убираем handleCodeVerification, так как она интегрирована в ModalStep2

    useEffect(() => {
        switch (status) {
            case 'initiated':
                setStep(2);
                break;
            case 'confirmed':
                setStep(3);
                break;
            case 'completed':
                setStep(4);
                break;
            default:
                if (step > 1) {
                    setStep(step); // Сохраняем текущий шаг, если нет изменений в статусе
                }
        }
    }, [status]);

    const handleClose = () => {
        dispatch(resetRestorePasswordState());
        dispatch(showModalLog());
        onClose();
    };
    const handleSkip = () => {
        dispatch(resetRestorePasswordState());
        dispatch(hideModalLog());
        onClose();
    };

    if (!isOpen) return null;

    return (
        <>
            {step === 1 && (
                <ModalStep1
                    isOpen={true}
                    onClose={handleClose}
                    onNext={handleEmailSubmit}
                    isLoading={isLoading}
                    errors={responseErrors}
                />
            )}

            {step === 2 && (
                <ModalStep2
                    isOpen={true}
                    onClose={handleClose}
                    onBack={() => setStep(1)}
                    onResend={handleResendCode}
                    email={restorePasswordData.user.email}
                    isLoading={isLoading}
                    errors={responseErrors}
                    restorePasswordData={restorePasswordData}
                    initialSeconds={resendSeconds}
                    onCodeChange={(otp) => {
                        if (otp.length === 4) {
                            dispatch(
                                postRestorePasswordConfirm({
                                    email: restorePasswordData.user.email,
                                    otp,
                                })
                            ).then((response) => {
                                if (response.meta.requestStatus === 'fulfilled') {
                                    setStep(3); // Переход на следующий шаг при успешном подтверждении
                                } else {
                                    // Обработка ошибки в ModalStep2
                                }
                            });
                        }
                    }}
                />
            )}

            {step === 3 && (
                <ModalStep3
                    isOpen={true}
                    onClose={handleClose}
                    onSave={handlePasswordSave}
                    onBack={() => setStep(2)}
                    isLoading={isLoading}
                    errors={responseErrors}
                />
            )}

            {step === 4 && <ModalStep4 isOpen={true} onLogin={handleClose} onSkip={handleSkip} />}
        </>
    );
};

export default PasswordRecovery;
