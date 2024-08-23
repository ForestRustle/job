import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './FormButton.module.scss';
import { nextStep, prevStep } from '@/store/progressSlice';
import { turnPageNext, turnPageBack } from '@/store/pageSlice';

const FormButton = ({ themeBack }) => {
    const dispatch = useDispatch();
    const { currentStep, totalSteps } = useSelector((state) => state.progress);
    const page = useSelector(({ page }) => page);

    const handleNext = () => {
        dispatch(nextStep());
        dispatch(turnPageNext());
    };

    const handlePrev = () => {
        dispatch(prevStep());
        dispatch(turnPageBack());
    };

    return (
        <div className={styles.formBtn}>
            <button
                type="button"
                className={`${styles.btn} ${styles.back} ${themeBack}`}
                onClick={handlePrev}
                disabled={currentStep === 0}
            >
                Назад
            </button>
            <button
                type="button"
                className={`${styles.btn} ${styles.next}`}
                onClick={handleNext}
                disabled={currentStep === totalSteps - 1}
            >
                Далее
            </button>
        </div>
    );
};

export default FormButton;
