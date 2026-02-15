import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { usePathname } from 'next/navigation';
import { setStep } from '@/store/progressSlice';
import { setPage } from '@/store/pageSlice';
import { isVacancyEditMode } from '@/constants/routes';
import { saveFormState } from '@/utils/formStateStorage';
import { useEditVacancy } from '@/contexts/EditVacancyContext';
import styles from './ProgressBarV.module.scss';

const ProgressBar = () => {
    const dispatch = useDispatch();
    const pathname = usePathname();
    const { currentStep } = useSelector((state) => state.progress);
    const currentPage = useSelector((state) => state.page);

    // Получаем контекст для доступа к методам
    const { generalInfo, vacancyInfo, additionalInfo } = useEditVacancy();

    // Проверяем, находимся ли мы в режиме редактирования
    const isEditMode = isVacancyEditMode(pathname);

    const steps = [
        { title: 'Основная информация', subtitle: 'Кого и где Вы ищете' },
        { title: 'Вакансия', subtitle: 'Опишите требования и обязанности' },
        { title: 'Дополнительно', subtitle: 'Добавьте образование и языки' },
    ];

    // Вспомогательная функция для определения CSS класса текста шага
    const getStepTextClass = (stepIndex, currentStep) => {
        const isStepCompleted = stepIndex <= currentStep;
        return isStepCompleted ? styles.completedText : styles.notCompletedText;
    };

    // Обработчик клика по шагу (только в режиме редактирования)
    const handleStepClick = (stepIndex) => {
        // Валидация для раздела "Основная информация" (page === 0)
        if (currentPage === 0) {
            const isValid = generalInfo.handleNext();

            if (!isValid) {
                return;
            }
        }

        // Валидация для раздела "Vacancy" (page === 1)
        if (currentPage === 1) {
            const isValid = vacancyInfo.handleNext();

            if (!isValid) {
                return;
            }
        }

        // Валидация для раздела "Дополнительно" (page === 2)
        if (currentPage === 2) {
            const isValid = additionalInfo.handleNext();

            if (!isValid) {
                return;
            }
        }

        saveFormState(stepIndex, stepIndex);

        if (isEditMode) {
            dispatch(setStep(stepIndex));
            dispatch(setPage(stepIndex));
        }
    };
    return (
        <div className={styles.container}>
            <div className={styles.progressBar}>
                <div className={styles.progressLine}></div>
                <div
                    className={styles.progressFill}
                    style={{ height: `${(currentStep / (steps.length - 1)) * 72}%` }}
                ></div>
                {steps.map((step, index) => {
                    // Определяем состояние шага
                    const isStepCompleted = index <= currentStep;
                    const isStepActive = index === currentStep;
                    const isStepHidden = index !== currentStep; // для мобильной версии

                    // Формируем CSS классы
                    const stepClasses = [
                        styles.step,
                        isStepCompleted && styles.completed,
                        isStepActive && styles.active,
                        isStepHidden && styles.none,
                        isEditMode && styles.clickable,
                    ]
                        .filter(Boolean)
                        .join(' ');

                    return (
                        <div
                            key={index}
                            className={stepClasses}
                            onClick={() => handleStepClick(index)}
                        >
                            <div className={styles.stepMarker}></div>
                            {/* Мобильный прогресс бар (горизонтальные линии) */}
                            <div className={styles.stepMobileProgress}>
                                {steps.map((_, progressIndex) => {
                                    const isProgressCompleted = progressIndex <= currentStep;
                                    const progressLineClass = `${styles.line} ${
                                        isProgressCompleted ? styles.completedStep : ''
                                    }`;

                                    return (
                                        <div key={progressIndex} className={progressLineClass} />
                                    );
                                })}
                            </div>

                            {/* Контент шага (заголовок и описание) */}
                            <div className={styles.stepContent}>
                                {/* Заголовок шага */}
                                <h3 className={getStepTextClass(index, currentStep)}>
                                    <span className={styles.numOfStep}>
                                        {index + 1} из {steps.length}
                                    </span>{' '}
                                    {step.title}
                                </h3>

                                {/* Описание шага */}
                                <p className={getStepTextClass(index, currentStep)}>
                                    {step.subtitle}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ProgressBar;
