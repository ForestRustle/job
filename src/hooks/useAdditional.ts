import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { usePathname } from 'next/navigation';
import { patchVacancy, postVacancy, updateVacancyKey } from '@/store/API/vacanciesSlice';
import { saveFormState } from '@/utils/formStateStorage';
import { normalizeText } from '@/helpers/normalizeText';
import { isVacancyCreateRoute } from '@/constants/routes';
import { openPublishModal, openWarningModal, closeWarningModal } from '@/store/formSlice';
import { setPublish } from '@/store/API/vacanciesSlice';

export const useAdditional = () => {
    const dispatch = useDispatch();
    const pathname = usePathname();
    // Селекторы
    const publish = useSelector((state) => state.vacancies.publish);
    const userData = useSelector((state) => state.accountUser?.employer ?? {});
    const vacancyData = useSelector((state) => state.vacancies?.vacancy ?? {});
    const currentPage = useSelector((state) => state.page);
    const currentStep = useSelector((state) => state.progress.currentStep);

    // Константы
    const levels = ['Среднее', 'Среднее специальное', 'Высшее', 'Не требуется'];

    // Состояния
    const [errRadio, setErrRadio] = useState(false);
    const [langErrors, setLangErrors] = useState({});
    const [isDeleteLanguageSelected, setIsDeleteLanguageSelected] = useState(false);
    const [formData, setFormData] = useState({
        id: vacancyData?.id ?? null,
        language: vacancyData?.language ? vacancyData.language : [],
        education_level: vacancyData?.education_level ?? null,
    });

    useEffect(() => {
        setFormData((prevFormData) => {
            if (prevFormData.id !== vacancyData?.id) {
                return {
                    ...prevFormData,
                    id: vacancyData?.id ?? null,
                    language: vacancyData?.language ?? [],
                    education_level: vacancyData?.education_level ?? null,
                };
            }
            return prevFormData;
        });
    }, [vacancyData?.id]);

    useEffect(() => {
        saveFormState(currentPage, currentStep);
    }, [currentPage, currentStep]);

    // Вспомогательные функции
    const isFilled = (v) => v !== null && v !== undefined && v !== '';

    const validateLanguages = (rows = []) => {
        const next = {};
        rows.forEach((row, index) => {
            const langChosen = isFilled(row && row.language);
            const levelChosen = isFilled(row && row.language_level);

            if (langChosen && !levelChosen) {
                next[index] = { ...(next[index] || {}), level: true };
            }
            if (!langChosen && levelChosen) {
                next[index] = { ...(next[index] || {}), language: true };
            }
        });
        return next;
    };

    // Обработчики
    const handleRadioChange = (response) => {
        const updatedValue = Number(response.target.value);
        setFormData((prevFormData) => ({
            ...prevFormData,
            education_level: updatedValue,
        }));
        dispatch(updateVacancyKey({ key: 'education_level', data: updatedValue }));
        setErrRadio(false);
    };

    const clearLangError = (index, key) => {
        setLangErrors((prev) => {
            if (!prev[index]) return prev;
            const next = { ...prev };
            const row = { ...next[index] };
            delete row[key];
            if (Object.keys(row).length === 0) delete next[index];
            else next[index] = row;
            return next;
        });
    };

    const handleBack = () => {
        dispatch(
            updateVacancyKey({
                key: 'education_level',
                data: formData.education_level,
            })
        );
        dispatch(updateVacancyKey({ key: 'language', data: formData.language }));
        return true;
    };

    const handleNext = () => {
        const nextLangErrors = validateLanguages(vacancyData.language);
        setLangErrors(nextLangErrors);
        const langsOK = Object.keys(nextLangErrors).length === 0;

        const radioOK = isFilled(formData.education_level);

        if (!langsOK || !radioOK) {
            setErrRadio(!radioOK);
            return false;
        }

        setErrRadio(false);
        return true;
    };

    const publishVacancy = async (publishValue = publish) => {
        // Валидация языков
        const nextLangErrors = validateLanguages(vacancyData.language);
        setLangErrors(nextLangErrors);
        const langsOK = Object.keys(nextLangErrors).length === 0;

        // Валидация уровня образования
        const radioOK = isFilled(formData.education_level);

        if (!langsOK || !radioOK) {
            setErrRadio(!radioOK);
            return false;
        }

        setErrRadio(false);

        // Нормализация текстовых полей
        const normalizedDescription = normalizeText(vacancyData.description || '', {
            preserveLineBreaks: true,
        });
        const normalizedQualificationRequirements = normalizeText(
            vacancyData.qualification_requirements || '',
            { preserveLineBreaks: true }
        );
        const normalizedResponsibilities = normalizeText(vacancyData.responsibilities || '', {
            preserveLineBreaks: true,
        });
        const normalizedConditions = normalizeText(vacancyData.conditions || '', {
            preserveLineBreaks: true,
        });

        // Подготовка данных для отправки
        const postData = {
            language: formData.language,
            position: vacancyData.position,
            description: normalizedDescription,
            qualification_requirements: normalizedQualificationRequirements,
            responsibilities: normalizedResponsibilities,
            work_schedule: vacancyData.work_schedule,
            work_format: vacancyData.work_format,
            address: vacancyData.address,
            city: vacancyData.city,
            conditions: normalizedConditions,
            education_level: formData.education_level,
            experience_from: vacancyData.experience_from,
            experience_to: vacancyData.experience_to,
            // is_active: vacancyData.is_active,
            // is_archieved: vacancyData.is_archieved,
            publish: publishValue,
            salary_from: vacancyData.salary_from,
            salary_to: vacancyData.salary_to,
            remote_is_available: vacancyData.remote_is_available,
            no_experience: vacancyData.no_experience,
        };

        try {
            // Отправка данных с ожиданием результата
            let result;
            if (vacancyData.id && userData.vacancy_ids.includes(vacancyData.id)) {
                result = await dispatch(
                    patchVacancy({ id: vacancyData.id, data: postData })
                ).unwrap();
            } else {
                result = await dispatch(postVacancy(postData)).unwrap();
            }

            return true;
        } catch (error) {
            console.error('Ошибка при публикации вакансии:', error);
            return false;
        }
    };

    const handlePublic = async () => {
        dispatch(setPublish(1));
        dispatch(openWarningModal());
    };

    // Функция для обработки подтверждения публикации
    const handleConfirmPublish = async () => {
        dispatch(closeWarningModal());

        const success = await publishVacancy();
        if (success) {
            dispatch(openPublishModal());
        }
    };

    const handleSaveToArchive = async () => {
        // Устанавливаем publish в 0 для сохранения в архив
        dispatch(setPublish(0));

        // Передаем значение 0 напрямую в publishVacancy
        const success = await publishVacancy(0);
        if (success) {
            dispatch(openPublishModal());
        }
    };

    return {
        // Данные
        formData,
        levels,
        langErrors,
        errRadio,
        openWarningModal,
        isDeleteLanguageSelected,
        setIsDeleteLanguageSelected,
        // Методы
        handleRadioChange,
        clearLangError,
        handleBack,
        handleNext,
        handlePublic,
        publishVacancy,
        handleConfirmPublish,
        handleSaveToArchive,
    };
};
