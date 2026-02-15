import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateVacancyKey } from '@/store/API/vacanciesSlice';
import { errorMaxSymbols, errorMinSymbols, errorXSSDetected } from '@/error';
import { initXSSProtection, hasXSSPatternsSync } from '@/utils/xssProtection';
import { useDivideIntoInputText, useDivideIntoParagraphs } from '@/hooks/useDivideIntoParagraphs';

export const useVacancyInfo = () => {
    const dispatch = useDispatch();

    // Селекторы
    const vacancyData = useSelector((state) => state.vacancies.vacancy);

    // Состояния
    const [errors, setErrors] = useState([]);
    const [formData, setFormData] = useState({
        id: null,
        description: '',
        qualification_requirements: '',
        responsibilities: '',
        conditions: '',
    });

    // Инициализация XSS защиты
    useEffect(() => {
        const initProtection = async () => {
            await initXSSProtection();
        };
        initProtection();
    }, []);

    // Синхронизация с Redux состоянием
    useEffect(() => {
        if (vacancyData && vacancyData?.id) {
            setFormData({
                id: vacancyData.id ?? null,
                description: useDivideIntoInputText(vacancyData.description ?? '') ?? '',
                qualification_requirements:
                    useDivideIntoInputText(vacancyData.qualification_requirements ?? '') ?? '',
                responsibilities: useDivideIntoInputText(vacancyData.responsibilities ?? '') ?? '',
                conditions: useDivideIntoInputText(vacancyData.conditions ?? '') ?? '',
            });
        }
    }, [vacancyData]);

    // Обработчики
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            // Разрешаем стандартное поведение браузера для переноса строки
            return;
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;

        // Полная обработка при потере фокуса
        let updatedValue = value
            .replace(/ {2,}/g, ' ') // заменяем множественные пробелы на один
            .replace(/^[ \t]+|[ \t]+$/g, ''); // убираем пробелы и табы в начале и конце

        if (updatedValue.length > 0) {
            updatedValue = updatedValue[0].toUpperCase() + updatedValue.slice(1);
        }

        setFormData({
            ...formData,
            [name]: updatedValue,
        });

        // Убираем ошибки если текст достаточно длинный после форматирования
        const updatedErrors = errors.filter((error) => error.id !== name);
        if (updatedValue.length >= 50) {
            setErrors(updatedErrors);
        }
    };

    const validateForm = () => {
        const newErrors = [];

        const fields = [
            { field: formData.description, id: 'description' },
            { field: formData.qualification_requirements, id: 'qualification_requirements' },
            { field: formData.responsibilities, id: 'responsibilities' },
            { field: formData.conditions, id: 'conditions' },
        ];

        fields.forEach((item) => {
            if (item.field.length < 50) {
                newErrors.push({
                    id: item.id,
                    text: errorMinSymbols(50),
                });
            }
            if (item.field.length > 3000) {
                newErrors.push({
                    id: item.id,
                    text: errorMaxSymbols(3000),
                });
            }

            // Проверка на опасные XSS-паттерны
            const hasDangerousContent = hasXSSPatternsSync(item.field);
            if (hasDangerousContent) {
                newErrors.push({
                    id: item.id,
                    text: errorXSSDetected,
                });
            }
        });

        setErrors(newErrors);
        return newErrors.length === 0;
    };

    const handleNext = (e) => {
        if (e && e.preventDefault) {
            e.preventDefault();
        }

        const isValid = validateForm();

        if (isValid) {
            dispatch(
                updateVacancyKey({
                    key: 'description',
                    data: useDivideIntoParagraphs(formData.description),
                })
            );
            dispatch(
                updateVacancyKey({
                    key: 'qualification_requirements',
                    data: useDivideIntoParagraphs(formData.qualification_requirements),
                })
            );
            dispatch(
                updateVacancyKey({
                    key: 'responsibilities',
                    data: useDivideIntoParagraphs(formData.responsibilities),
                })
            );
            dispatch(
                updateVacancyKey({
                    key: 'conditions',
                    data: useDivideIntoParagraphs(formData.conditions),
                })
            );
        }
        return isValid;
    };

    const handleBack = (e) => {
        if (e && e.preventDefault) {
            e.preventDefault();
        }

        dispatch(updateVacancyKey({ key: 'description', data: formData.description }));
        dispatch(
            updateVacancyKey({
                key: 'qualification_requirements',
                data: formData.qualification_requirements,
            })
        );
        dispatch(
            updateVacancyKey({
                key: 'responsibilities',
                data: formData.responsibilities,
            })
        );
        dispatch(updateVacancyKey({ key: 'conditions', data: formData.conditions }));

        return true;
    };

    const getErrorClass = (fieldId) => {
        return errors.some((error) => error.id === fieldId);
    };

    return {
        // Состояния
        formData,
        errors,

        // Методы
        handleChange,
        handleBlur,
        handleKeyDown,
        handleNext,
        handleBack,
        getErrorClass,
    };
};
