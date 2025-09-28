import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import { nextStep, prevStep } from '@/store/progressSlice';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './FormButton.module.scss';
import ModalPublishResume from '@/components/modals/ModalPublish/ModalPublishResume';
import { usePathname } from 'next/navigation';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { isVacancyEditMode, isVacancyCreateRoute, isResumeCreateRoute } from '@/constants/routes';


const FormButton = ({ themeBack, onClickNext, onClickBack, onSaveToArchive }) => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { currentStep, totalSteps } = useSelector((state) => state.progress);
  const isEditVacancyMode = isVacancyEditMode(pathname);
  const isCreateVacancyMode = isVacancyCreateRoute(pathname);
  const isCreateResumeMode = isResumeCreateRoute(pathname);

  // Меняем значение последнего шага в зависивости от страницы
  const lastStep = isEditVacancyMode || isCreateVacancyMode ? totalSteps - 4 : totalSteps - 1;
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
    if(onClickNext && typeof onClickNext === 'function') {
      await onClickNext();
    }
  };

  const handleSaveToArchive = async () => {
    if (onSaveToArchive && typeof onSaveToArchive === 'function') {
       await onSaveToArchive();
      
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
          <div className={styles.actionButtons}>
            {onSaveToArchive && (
              <button
                type="button"
                className={`${styles.btn} ${styles.archive}`}
                onClick={handleSaveToArchive}
              >
                Сохранить в архив
              </button>
            )}
            <button
              type="button"
              className={`${styles.btn} ${styles.publish}`}
              onClick={handlePublish}
            >
              Опубликовать
            </button>
          </div>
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
      {!isMobile && isCreateResumeMode && (
        <ModalPublishResume open={isModalOpen} handleClose={handleCloseModal} />
      )}
    </>
  );
};

export default FormButton;
