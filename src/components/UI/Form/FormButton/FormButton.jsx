import { publishForm } from '@/store/formSlice';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import { nextStep, prevStep } from '@/store/progressSlice';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './FormButton.module.scss';
import ModalPublishResume from '@/components/modals/ModalPublish/ModalPublishResume';
import ModalPublishVacancy from '@/components/modals/ModalPublish/ModalPublishVacancy';
import { usePathname } from 'next/navigation';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { openPublishModal } from '@/store/formSlice';
import { isVacancyEditMode, isVacancyCreateRoute } from '@/constants/routes';
import { setFirstPageForm } from '@/store/pageSlice';
import { setStep } from '@/store/progressSlice';

const FormButton = ({ themeBack, onClickNext, onClickBack }) => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { currentStep, totalSteps } = useSelector((state) => state.progress);
  // Определяем, находимся ли мы на странице создания вакансии
  // const isVacansyStep = isVacancyRoute(pathname);
  const isEditMode = isVacancyEditMode(pathname);
  const isCreateMode = isVacancyCreateRoute(pathname);
  // Меняем значение последнего шага в зависивости от страницы
  const lastStep = isEditMode || isCreateMode ? totalSteps - 4 : totalSteps - 1;
  const { isMobile } = useResponsiveLayout();
  const [isModalOpen, setIsModalOpen] = useState(false); // Состояние для управления видимостью модального окна

  const handleNext = async () => {
    const canProceed = await onClickNext(); // Ждём handleNext из шага
    if (canProceed) {
      dispatch(nextStep());
      dispatch(turnPageNext());
    }
  };

  const handlePrev = () => {
    const canProceed = onClickBack();
    if (canProceed) {
      dispatch(prevStep());
      dispatch(turnPageBack());
    }
  };
   
  const handlePublish = async () => {
    const canProceed = await onClickNext();
    if (canProceed) {
      dispatch(publishForm());
      dispatch(setFirstPageForm());
      dispatch(setStep(0));
      if (isMobile && !isEditMode) {
        dispatch(openPublishModal());
      } else {
        setIsModalOpen(true);
      }
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  return (
    <>
      <div className={styles.formBtn}>
        {currentStep !== lastStep && (
          <button
            type="button"
            className={`${styles.btn} ${styles.next} ${
              themeBack && styles.mobileBtn
            }`}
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
        <button
          type="button"
          className={`${styles.btn} ${styles.back} ${themeBack}`}
          onClick={handlePrev}
          disabled={currentStep === 0}
        >
          Назад
        </button>
      </div>
      {!isMobile && (isEditMode || isCreateMode) ? (
        <ModalPublishVacancy
          open={isModalOpen}
          handleClose={handleCloseModal}
        />
      ) : (
        <ModalPublishResume open={isModalOpen} handleClose={handleCloseModal} />
      )}
    </>
  );
};

export default FormButton;
