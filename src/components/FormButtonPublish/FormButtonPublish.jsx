import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './FormButtonPublish.module.scss';
import { nextStep, prevStep, openModal } from '@/store/progressSlice';
import { turnPageNext, turnPageBack } from '@/store/pageSlice';
import { showModal } from '@/store/modalSlice';

const FormButtonPublish = () => {
  const dispatch = useDispatch();
  const { currentStep, totalSteps } = useSelector((state) => state.progress);
  const page = useSelector(({ page }) => page);
  const modalOpen = useSelector(({ modal }) => modal.isOpen);

  const handleNext = () => {
    dispatch(nextStep());
    dispatch(turnPageNext());
  };

  const handlePrev = () => {
    dispatch(prevStep());
    dispatch(turnPageBack());
  };

  const handlePublish = () => {
    dispatch(openModal());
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
      <button
        type="button"
        className={`${styles.btn} ${styles.publish}`}
        onClick={handlePublish}
        disabled={currentStep !== totalSteps - 1}
      >
        Опубликовать
      </button>
      {modalOpen && (
        <div className={styles.modal}>
          <h2>Информация о публикации</h2>
          <p>Ваш контент будет опубликован успешно!</p>
        </div>
      )}
    </div>
  );
};

export default FormButtonPublish;

