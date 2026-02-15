import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import { nextStep, prevStep } from '@/store/progressSlice';
import { useDispatch, useSelector } from 'react-redux';
import styles from './FormButton.module.scss';
import { usePathname } from 'next/navigation';
import { isVacancyCreateRoute, isVacancyEditMode } from '@/constants/routes';
import { patchVacancy } from '@/store/API/vacanciesSlice';
import ModalPublishVacancy from '@/components/modals/ModalPublish/ModalPublishVacancy';
import ModalPublishResume from '@/components/modals/ModalPublish/ModalPublishResume';
import { useState } from 'react';
import { useUserRole } from '@/hooks/useUserRole';

const FormButton = ({ themeBack, onClickNext, onClickBack, onSaveToArchive }) => {
    const dispatch = useDispatch();
    const pathname = usePathname();
    const { isApplicant, isEmployer } = useUserRole();
    const { currentStep, totalSteps } = useSelector((state) => state.progress);
    const isEditVacancyMode = isVacancyEditMode(pathname);
    const isCreateVacancyMode = isVacancyCreateRoute(pathname);
    const vacancy = useSelector((state) => state.vacancies);
    const [pub, setPub] = useState(null);

    // Меняем значение последнего шага в зависивости от страницы
    const lastStep = isEditVacancyMode || isCreateVacancyMode ? totalSteps - 4 : totalSteps - 1;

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
        if (isEmployer && vacancy.vacancy.id) {
            let { id, ...data } = vacancy.vacancy;
            data = { publish: 1, ...data };
            dispatch(patchVacancy({ id, data }));
            setPub('publish');
        } else {
            if (onClickNext && typeof onClickNext === 'function') {
                await onClickNext();
            }
        }
    };

    const handleSaveToArchive = async () => {
        if (onSaveToArchive && typeof onSaveToArchive === 'function') {
            await onSaveToArchive();
        }
    };

    return (
        <>
            <div className={styles.formBtn}>
                {currentStep !== lastStep && (
                    <button
                        type="button"
                        className={`${styles.btn} ${styles.next} ${themeBack && styles.mobileBtn}`}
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

            {pub === 'publish' && (
                <ModalPublishVacancy
                    publish={'publish'}
                    open={true}
                    handleClose={() => setPub(null)}
                />
            )}
        </>
    );
};

export default FormButton;
