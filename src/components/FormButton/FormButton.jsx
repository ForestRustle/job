import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './FormButton.module.scss';
import { nextStep, prevStep } from '@/store/progressSlice';
import { turnPageNext, turnPageBack } from '@/store/pageSlice';
import { publishForm } from '@/store/formSlice';

const FormButton = () => {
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

  const handlePublish = () => {
    dispatch(publishForm());
  };

  return (
    <div className={styles.formBtn}>
      <button
        type="button"
        className={`${styles.btn} ${styles.back}`}
        onClick={handlePrev}
        disabled={currentStep === 0}
      >
        Назад
      </button>
      {currentStep !== totalSteps - 1 && (
        <button
          type="button"
          className={`${styles.btn} ${styles.next}`}
          onClick={handleNext}
        >
          Далее
        </button>
      )}
      {currentStep === totalSteps - 1 && (
        <button
          type="button"
          className={`${styles.btn} ${styles.publish}`}
          onClick={handlePublish}
        >
          Опубликовать
        </button>
      )}
    </div>
  );
};

export default FormButton;
