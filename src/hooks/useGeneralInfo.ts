import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { usePathname } from 'next/navigation';
import { isVacancyEditMode } from '@/constants/routes';
import { addAddress, deleteLastDeletedAddress } from '@/store/addressSlice';
import { updateVacancyKey } from '@/store/API/vacanciesSlice';
import { setFirstPageForm } from '@/store/pageSlice';
import { setStep } from '@/store/progressSlice';
import {
    regexText,
    regexCity,
    regexSalary,
    regexLetterNumberSymbol,
    regexProfessionName,
} from '@/regex';
import {
    errorExperienceRange,
    errorMaxSalary,
    errorMaxSymbols,
    errorDifference,
    errorSymbol,
} from '@/error';
import { formatOptions, scheduleOptions } from '@/constants/sorterConstants';
import { normalizeText } from '@/helpers/normalizeText';

export const useGeneralInfo = () => {
    const dispatch = useDispatch();
    const pathname = usePathname();
    const formResetVersion = useSelector((state) => state.vacancies.formResetVersion);
    // Определяем режим (создание или редактирование)
    const isEditMode = isVacancyEditMode(pathname);

    // Селекторы
    const lastDeletedAddress = useSelector((state) => state.addresses.lastDeletedAddress);
    const vacancyData = useSelector((state) => state.vacancies.vacancy);
    // Состояния
    const [showNotification, setShowNotification] = useState(false);
    const [isDataLoaded, setIsDataLoaded] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [checkboxValue, setCheckboxValue] = useState({
        remote_is_available: [],
        no_experience: [],
    });
    const [errors, setErrors] = useState([]);
    const [disabledCity, setDisabledCity] = useState(false);
    const [disabledExperience, setDisabledExperience] = useState(false);
    const [formData, setFormData] = useState({
        id: null,
        position: null,
        work_schedule: [],
        work_format: [],
        address: null,
        city: null,
        experience_from: null,
        experience_to: null,
        salary_from: null,
        salary_to: null,
        remote_is_available: false,
        no_experience: false,
    });

    // Эффекты
    useEffect(() => {
        setShowNotification(lastDeletedAddress !== '');
    }, [lastDeletedAddress]);

    // Определяем готовность данных для отображения
    useEffect(() => {
        const vacancyId = localStorage.getItem('selectedVacancyId');

        if (isEditMode) {
            // Режим редактирования - ждем загрузки данных
            if (
                vacancyId &&
                vacancyData?.id &&
                vacancyData.id.toString() === vacancyId &&
                isDataLoaded
            ) {
                setIsLoading(false);
            }
        } else {
            // Режим создания - не ждем загрузки данных
            setIsLoading(false);
        }
    }, [vacancyData?.id, isDataLoaded, isEditMode]);

    // Очистка при размонтировании компонента
    useEffect(() => {
        return () => {
            dispatch(setFirstPageForm());
            dispatch(setStep(0));
        };
    }, [dispatch]);

    // Синхронизация formData с Redux состоянием
    useEffect(() => {
        // Проверяем, есть ли данные с ID (для редактирования) и не загружали ли мы их уже
        if (vacancyData && vacancyData.id && (!isDataLoaded || vacancyData.id !== formData.id)) {
            const normalizedPosition = normalizeText(vacancyData.position || '');
            const newFormData = {
                id: vacancyData.id || null,
                position: normalizedPosition || null,
                work_schedule: vacancyData.work_schedule || [],
                work_format: vacancyData.work_format || [],
                address: vacancyData.address || null,
                city: vacancyData.city || null,
                experience_from: vacancyData.experience_from || null,
                experience_to: vacancyData.experience_to || null,
                salary_from: vacancyData.salary_from ? formatSalary(vacancyData.salary_from) : null,
                salary_to: vacancyData.salary_to ? formatSalary(vacancyData.salary_to) : null,
                remote_is_available: vacancyData.remote_is_available || false,
                no_experience: vacancyData.no_experience || false,
            };

            setFormData(newFormData);

            // Обновляем состояния чекбоксов
            setCheckboxValue({
                remote_is_available:
                    vacancyData.remote_is_available === true ? ['Можно удалённо'] : [],
                no_experience: vacancyData.no_experience === true ? ['Без опыта'] : [],
            });

            // Обновляем состояния блокировки полей
            setDisabledCity(vacancyData.remote_is_available === true);
            setDisabledExperience(vacancyData.no_experience === true);

            // Помечаем, что данные загружены
            setIsDataLoaded(true);
        } else if (!vacancyData?.id && isDataLoaded) {
            setIsDataLoaded(false);
        }
    }, [vacancyData, formData.id, isDataLoaded, isLoading]);

    // Функции для работы с зарплатой
    const formatSalary = (value) => {
        if (value === null || value === undefined) return null;
        const numStr = String(value);
        return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    };

    const parseSalary = (value) => {
        if (!value) return null;
        return parseInt(value.replace(/\s/g, ''), 10);
    };

    // Обработчики
    const handleCancel = () => {
        if (lastDeletedAddress) {
            dispatch(addAddress(lastDeletedAddress));
            setTimeout(() => {
                dispatch(deleteLastDeletedAddress());
            }, 1000);
        }
    };

    const handleCheckboxChange = (name, response) => {
        const updatedErrors = errors.filter((error) => error.id !== name);
        setErrors(updatedErrors);

        const value = response.target.value;
        const checkBox = response.target.checked;

        if (name === 'remote_is_available') {
            // Блокируем город и адрес если чекбокс отмечен
            setDisabledCity(checkBox);
            const updatedErrors = errors.filter(
                (error) => error.id !== 'city' && error.id !== 'address'
            );
            setErrors(updatedErrors);
        }

        if (name === 'no_experience') {
            // Блокируем опыт если чекбокс отмечен
            setDisabledExperience(checkBox);
            const updatedErrors = errors.filter(
                (error) =>
                    error.id !== 'experience' &&
                    error.id !== 'experience_from' &&
                    error.id !== 'experience_to'
            );
            setErrors(updatedErrors);
        }

        setFormData((prevFormData) => {
            const currentValues = Array.isArray(prevFormData[name]) ? prevFormData[name] : [];
            const updatedValues = currentValues.includes(Number(value))
                ? currentValues.filter((item) => item !== Number(value))
                : [...currentValues, Number(value)];
            const sortedValues = updatedValues.sort((a, b) => a - b);

            if (name === 'remote_is_available' || name === 'no_experience') {
                return {
                    ...prevFormData,
                    [name]: checkBox,
                };
            } else {
                return {
                    ...prevFormData,
                    [name]: sortedValues,
                };
            }
        });

        if (name === 'no_experience' && checkBox) {
            setFormData((prevFormData) => ({
                ...prevFormData,
                experience_from: null,
                experience_to: null,
            }));
        }

        setCheckboxValue((prev) => {
            const currentValues = Array.isArray(prev[name]) ? prev[name] : [];
            const updatedValues = currentValues.includes(value)
                ? currentValues.filter((item) => item !== value)
                : [...currentValues, value];
            return {
                ...prev,
                [name]: updatedValues,
            };
        });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        const idsToRemove = [];

        if (name === 'salary_from' || name === 'salary_to') {
            idsToRemove.push('salary', name === 'salary_from' ? 'salary_from' : 'salary_to');
        } else {
            idsToRemove.push(name);
        }

        if (name === 'experience_from' || name === 'experience_to') {
            idsToRemove.push(
                'experience',
                name === 'experience_from' ? 'experience_from' : 'experience_to'
            );
        } else {
            idsToRemove.push(name);
        }

        let updatedErrors = errors.filter((error) => !idsToRemove.includes(error.id));
        setErrors(updatedErrors);

        let updatedValue = value;
        if (name === 'position' || name === 'city') {
            updatedValue = value.replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
            if (updatedValue.length > 0) {
                updatedValue = updatedValue[0].toUpperCase() + updatedValue.slice(1);
            }
        }
        if (
            name === 'salary_from' ||
            name === 'salary_to' ||
            name === 'experience_from' ||
            name === 'experience_to'
        ) {
            updatedValue = value.trim();
        }

        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: updatedValue,
        }));
    };

    const handleAddressChange = (value) => {
        const updatedErrors = errors.filter((error) => error.id !== 'address');
        setErrors(updatedErrors);
        setFormData((prevFormData) => ({
            ...prevFormData,
            address: value,
        }));
    };

    const validateForm = () => {
        let newErrors = [];

        // Профессия
        if (!formData.position || formData.position === null) {
            newErrors.push({ id: 'position', text: '' });
        } else if (formData.position.length > 0 && formData.position.trim() === '') {
            newErrors.push({ id: 'position', text: '' });
        } else if (!regexProfessionName.test(formData.position)) {
            newErrors.push({ id: 'position', text: errorSymbol });
        } else if (formData.position.length > 100) {
            newErrors.push({ id: 'position', text: errorMaxSymbols(100) });
        }

        // Зарплата
        if (formData.salary_from !== null && formData.salary_from !== '') {
            const salaryFromNum = parseSalary(formData.salary_from);

            if (formData.salary_from.length > 13) {
                newErrors.push({
                    id: 'salary_from',
                    text: errorMaxSymbols(10) + ' в поле "от"',
                });
            }
            if (!regexSalary.test(formData.salary_from.replace(/\s/g, ''))) {
                newErrors.push({
                    id: 'salary_from',
                    text: errorSymbol + ' в поле "от"',
                });
            }
            if (salaryFromNum > 2147483647) {
                newErrors.push({
                    id: 'salary_from',
                    text: errorMaxSalary(2147483647) + ' в поле "от"',
                });
            }
        }

        if (formData.salary_to !== null && String(formData.salary_to).trim() !== '') {
            const salaryToNum = parseSalary(formData.salary_to);

            if (formData.salary_to.length > 13) {
                newErrors.push({
                    id: 'salary_to',
                    text: errorMaxSymbols(10) + ' в поле "до"',
                });
            }
            if (!regexSalary.test(formData.salary_to.replace(/\s/g, ''))) {
                newErrors.push({
                    id: 'salary_to',
                    text: errorSymbol + ' в поле "до"',
                });
            }
            if (salaryToNum > 2147483647) {
                newErrors.push({
                    id: 'salary_to',
                    text: errorMaxSalary(2147483647) + ' в поле "до"',
                });
            }
        }

        if (formData.salary_from !== null && formData.salary_to !== null) {
            const salaryFromNum = parseSalary(formData.salary_from);
            const salaryToNum = parseSalary(formData.salary_to);

            if (
                String(formData.salary_from).trim() !== '' &&
                String(formData.salary_to).trim() !== ''
            ) {
                if (salaryToNum - salaryFromNum < 0) {
                    newErrors.push({ id: 'salary', text: errorDifference });
                }
            }
        }

        // Город
        if (!disabledCity) {
            if (formData.city === null) {
                newErrors.push({ id: 'city', text: '' });
            } else if (formData.city.trim() === '') {
                newErrors.push({ id: 'city', text: '' });
            } else if (!regexCity.test(formData.city) || !regexText.test(formData.city)) {
                newErrors.push({ id: 'city', text: errorSymbol });
            } else if (formData.city.length > 50) {
                newErrors.push({ id: 'city', text: errorMaxSymbols(50) });
            }

            // Адрес
            if (formData.address === null) {
                newErrors.push({ id: 'address', text: '' });
            } else if (formData.address.trim() === '') {
                newErrors.push({ id: 'address', text: '' });
            } else if (
                !regexLetterNumberSymbol.test(formData.address) ||
                !regexText.test(formData.address)
            ) {
                newErrors.push({ id: 'address', text: errorSymbol });
            } else if (formData.address.length > 100) {
                newErrors.push({ id: 'address', text: errorMaxSymbols(100) });
            }
        }

        // Опыт
        if (!disabledExperience) {
            if (formData.experience_from === null || formData.experience_to === null) {
                newErrors.push({ id: 'experience', text: '' });
            } else if (
                String(formData.experience_from).trim() === '' ||
                String(formData.experience_to).trim() === ''
            ) {
                newErrors.push({ id: 'experience', text: '' });
            } else if (
                !regexSalary.test(formData.experience_from) ||
                !regexSalary.test(formData.experience_to)
            ) {
                if (!regexSalary.test(formData.experience_from)) {
                    newErrors.push({
                        id: 'experience_from',
                        text: errorSymbol + ' в поле "от"',
                    });
                } else if (!regexSalary.test(formData.experience_to)) {
                    newErrors.push({
                        id: 'experience_to',
                        text: errorSymbol + ' в поле "до"',
                    });
                }
            }

            if (parseInt(formData.experience_from) < 1 || parseInt(formData.experience_from) > 5) {
                newErrors.push({
                    id: 'experience_from',
                    text: errorExperienceRange(1, 5, '"от"'),
                });
            }

            if (parseInt(formData.experience_to) < 1 || parseInt(formData.experience_to) > 10) {
                newErrors.push({
                    id: 'experience_to',
                    text: errorExperienceRange(1, 10, '"до"'),
                });
            }

            if (formData.experience_from !== null && formData.experience_to !== null) {
                if (
                    String(formData.experience_from).trim() !== '' &&
                    String(formData.experience_to).trim() !== ''
                ) {
                    if (parseInt(formData.experience_to) - parseInt(formData.experience_from) < 0) {
                        newErrors.push({ id: 'experience', text: errorDifference });
                    }
                }
            }
        }

        setErrors(newErrors);
        return newErrors.length === 0;
    };

    const handleNext = (e) => {
        if (e && e.preventDefault) {
            e.preventDefault();
        }

        const isValid = validateForm();

        if (isValid) {
            const dataToSend = {
                ...formData,
                salary_from: formData.salary_from ? parseSalary(formData.salary_from) : null,
                salary_to: formData.salary_to ? parseSalary(formData.salary_to) : null,
            };

            dispatch(updateVacancyKey({ key: 'position', data: dataToSend.position }));
            dispatch(updateVacancyKey({ key: 'work_schedule', data: dataToSend.work_schedule }));
            dispatch(updateVacancyKey({ key: 'work_format', data: dataToSend.work_format }));
            dispatch(updateVacancyKey({ key: 'address', data: dataToSend.address }));
            dispatch(updateVacancyKey({ key: 'city', data: dataToSend.city }));
            dispatch(
                updateVacancyKey({ key: 'experience_from', data: dataToSend.experience_from })
            );
            dispatch(updateVacancyKey({ key: 'experience_to', data: dataToSend.experience_to }));
            dispatch(updateVacancyKey({ key: 'salary_from', data: dataToSend.salary_from }));
            dispatch(updateVacancyKey({ key: 'salary_to', data: dataToSend.salary_to }));
            dispatch(
                updateVacancyKey({
                    key: 'remote_is_available',
                    data: dataToSend.remote_is_available,
                })
            );
            dispatch(updateVacancyKey({ key: 'no_experience', data: dataToSend.no_experience }));
        }

        return isValid;
    };

    const getErrorClass = (fieldId) => {
        return errors.some((error) => error.id === fieldId);
    };

    return {
        // Состояния
        formData,
        errors,
        checkboxValue,
        showNotification,
        disabledCity,
        disabledExperience,
        isLoading,

        // Константы
        workFormat: formatOptions,
        workSchedule: scheduleOptions,

        // Методы
        handleInputChange,
        handleCheckboxChange,
        handleAddressChange,
        handleNext,
        handleCancel,
        getErrorClass,

        // Вспомогательные функции
        formatSalary,
        parseSalary,

        // Уведомления
        setShowNotification,
    };
};
