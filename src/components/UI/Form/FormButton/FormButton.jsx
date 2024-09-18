import { publishForm } from '@/store/formSlice';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import { nextStep, prevStep } from '@/store/progressSlice';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './FormButton.module.scss';
import ModalPublishResume from '../../../ResumeForm/ModalPublish/ModalPublishResume';
import { usePathname } from 'next/navigation';

const FormButton = ({ themeBack, onClickNext }) => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { currentStep, totalSteps } = useSelector((state) => state.progress);

  const lastStep = pathname.includes('createVacancy') ? totalSteps - 4 : totalSteps - 1;
  
  const [isModalOpen, setIsModalOpen] = useState(false); // Состояние для управления видимостью модального окна

  const handleNext = () => {
    const canProceed = onClickNext();
    if (canProceed) {
      dispatch(nextStep());
      dispatch(turnPageNext());
    }
  };

  const handlePrev = () => {
    dispatch(prevStep());
    dispatch(turnPageBack());
  };

  const handlePublish = () => {
    const canProceed = onClickNext();
    if (canProceed) {
      dispatch(publishForm());
      setIsModalOpen(true);
    }
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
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
      {currentStep !== lastStep && (
        <button
          type="button"
          className={`${styles.btn} ${styles.next}`}
          onClick={handleNext}
        >
          Далее
        </button>
      )}
      {currentStep === lastStep && (
        <button
          type="button"
          className={`${styles.btn} ${styles.publish}`}
          onClick={handlePublish}
        >
          Опубликовать
        </button>
      )}
      <ModalPublishResume open={isModalOpen} handleClose={handleCloseModal} />
    </div>
  );
};

export default FormButton;
