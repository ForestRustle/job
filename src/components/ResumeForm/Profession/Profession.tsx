// нерабочий новый код
'use client';
import { useState, useEffect, useRef } from 'react';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import { useDispatch, useSelector } from 'react-redux';
import styles from './Profession.module.scss';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import { regexLetterNumberSymbol, regexText, regexSalary, regexProfessionName } from '@/regex';
import { errorMaxSymbols, errorSymbol } from '@/error';
import { formatOptions, scheduleOptions } from '@/constants/sorterConstants';
import {
    addCourse,
    addEducation,
    addExperience,
    addLanguage,
    addPortfolio,
    updateResumeKey,
} from '@/store/API/resumeSlice';
import { setDay, setMonth, setYear } from '@/store/calendarSlice';
import { formatNumWithSpaces } from '@/helpers/formatNumberInput';

const Profession = ({ create }) => {
    const userData = useSelector((state) => {
        return state.accountUser.applicant;
    });
    const dispatch = useDispatch();

    const resumeStoreData = useSelector((state) => state.resume.resume);

    useEffect(() => {
        if (create) {
            setFormData({
                id: null,
                job_title: '',
                salary: '',
                schedule: [],
                work_format: [],
            });
        } else {
            setFormData({
                id: resumeStoreData.id,
                job_title: resumeStoreData.job_title || '',
                salary: resumeStoreData.salary
                    ? resumeStoreData.salary.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
                    : '',
                schedule: resumeStoreData.schedule || [],
                work_format: resumeStoreData.work_format || [],
            });
        }
    }, [
        resumeStoreData.id,
        resumeStoreData.job_title,
        resumeStoreData.salary,
        resumeStoreData.schedule,
        resumeStoreData.work_format,
    ]);

    useEffect(() => {
        if (resumeStoreData.birth_date) {
            // null-safe
            const [year, month, day] = resumeStoreData.birth_date.split('-');
            dispatch(setDay(day));
            dispatch(setMonth(month));
            dispatch(setYear(year));
        }
    }, [dispatch, resumeStoreData.birth_date]);

    const didInit = useRef(false);

    useEffect(() => {
        if (!didInit.current) {
            if (resumeStoreData.experience.length === 0) dispatch(addExperience());
            if (resumeStoreData.language.length === 0) dispatch(addLanguage());
            if (resumeStoreData.training.length === 0) dispatch(addCourse());
            if (resumeStoreData.portfolio.length === 0) dispatch(addPortfolio());
            if (resumeStoreData.education.length === 0) dispatch(addEducation());

            didInit.current = true;
        }
    }, [dispatch, resumeStoreData]);

    const [formData, setFormData] = useState({
        id: create ? null : resumeStoreData.id,
        job_title: create ? null : resumeStoreData.job_title,
        salary: create
            ? null
            : resumeStoreData.salary?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '),
        schedule: create ? [] : resumeStoreData.schedule,
        work_format: create ? [] : resumeStoreData.work_format,
    });

    // useEffect(() => {
    // 	setFormData({
    // 		id: resumeStoreData.id || null,
    // 		job_title: resumeStoreData.job_title || null,
    // 		salary: resumeStoreData.salary
    // 			? resumeStoreData.salary
    // 				.toString()
    // 				.replace(/\B(?=(\d{3})+(?!\d))/g, " ")
    // 			: null,
    // 		schedule: resumeStoreData.schedule || [],
    // 		work_format: resumeStoreData.work_format || [],
    // 	});
    // }, [resumeStoreData]);

    const [errors, setErrors] = useState([]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        const updatedErrors = errors.filter((error) => error.id !== name);
        setErrors(updatedErrors);

        let updatedValue = value;
        if (name === 'job_title') {
            updatedValue = value.replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
            if (updatedValue.length > 0) {
                updatedValue = updatedValue[0].toUpperCase() + updatedValue.slice(1);
            }
        }
        if (name === 'salary') {
            // Удаляем все пробелы для хранения числового значения
            const numericValue = value.replace(/\s/g, '');
            // Форматируем с пробелами для отображения
            updatedValue = formatNumWithSpaces(numericValue);
        }
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: updatedValue,
        }));
    };

    const handleCheckboxChange = (name, response) => {
        const value = response.target.value;
        setFormData((prevFormData) => {
            const currentValues = Array.isArray(prevFormData[name]) ? prevFormData[name] : [];
            const updatedValues = currentValues.includes(value)
                ? currentValues.filter((item) => item !== value)
                : [...currentValues, value];
            const sortedValues = updatedValues.sort((a, b) => a - b);
            return {
                ...prevFormData,
                [name]: sortedValues,
            };
        });
    };

    const validateForm = () => {
        // Очищаем ошибки перед валидацией
        setErrors([]);

        let newErrors = [];

        // Профессия
        if (!formData.job_title) {
            newErrors.push({
                id: 'job_title',
                text: '',
            });
        } else if (formData.job_title.trim() === '') {
            newErrors.push({
                id: 'job_title',
                text: '',
            });
        } else if (!regexProfessionName.test(formData.job_title)) {
            console.log('Error in regexProfessionName', formData.job_title);
            newErrors.push({
                id: 'job_title',
                text: errorSymbol,
            });
        } else if (formData.job_title.length > 100) {
            newErrors.push({
                id: 'job_title',
                text: errorMaxSymbols(100),
            });
        }
        // зарплата
        if (formData.salary) {
            const salaryWithoutSpaces = formData.salary.replace(/\s/g, '');
            if (!regexSalary.test(salaryWithoutSpaces)) {
                newErrors.push({ id: 'salary', text: errorSymbol });
            } else if (parseInt(salaryWithoutSpaces) > 2147483647) {
                newErrors.push({ id: 'salary', text: errorMaxSymbols(10) });
            }
        }

        setErrors(newErrors);
        return newErrors.length === 0;
    };

    const [requestError, setRequestError] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleNext = async (e) => {
        if (e && e.preventDefault) {
            e.preventDefault();
        }
        setIsSubmitting(true);
        setRequestError(false);
        const isValid = validateForm();
        if (isValid) {
            try {
                const salaryWithoutSpaces = formData.salary
                    ? formData.salary.replace(/\s/g, '')
                    : null;

                let res1 = await dispatch(
                    updateResumeKey({ key: 'job_title', data: formData.job_title })
                );
                let res2 = await dispatch(
                    updateResumeKey({ key: 'salary', data: salaryWithoutSpaces })
                );
                let res3 = await dispatch(
                    updateResumeKey({ key: 'schedule', data: formData.schedule })
                );
                let res4 = await dispatch(
                    updateResumeKey({ key: 'work_format', data: formData.work_format })
                );

                if (res1?.error || res2?.error || res3?.error || res4?.error) {
                    setRequestError(true);
                    setIsSubmitting(false);
                    return false;
                }
            } catch {
                setRequestError(true);
                setIsSubmitting(false);
                return false;
            }
        }
        setIsSubmitting(false);
        return isValid && !requestError;
    };

    const getErrorClass = (fieldId) => {
        return errors.some((error) => error.id === fieldId) ? styles.errorInput : '';
    };

    return (
        <div className={styles.form__page1}>
            <div className={styles.input}>
                <div className={styles.inputWrapper}>
                    <FormInput
                        id="job_title"
                        label="Профессия"
                        type="text"
                        inputName="job_title"
                        value={formData.job_title}
                        onChange={handleInputChange}
                        // className={getErrorClass("job_title")}
                        className={`${getErrorClass('job_title')} ${requestError ? styles.errorInput : ''}`}
                    />
                    {errors.find((error) => error.id === 'job_title') && (
                        <ErrorMessage
                            text={errors.find((error) => error.id === 'job_title').text}
                        />
                    )}
                </div>
                <div className={styles.inputWrapper}>
                    <FormInput
                        limit={formData.salary ? 'от' : 'от, ₽'}
                        type="textsalary"
                        inputName="salary"
                        value={formData.salary}
                        pattern={regexSalary}
                        onChange={handleInputChange}
                        label="Заработная плата"
                        // placeholder='Введите сумму'
                        className={getErrorClass('salary')}
                    />
                    {errors.find((e) => e.id === 'salary') && (
                        <ErrorMessage text={errors.find((e) => e.id === 'salary').text} />
                    )}
                </div>

                <div className={styles.checkbox}>
                    <FormCheckbox
                        label="График работы"
                        array={scheduleOptions}
                        nameCheckbox="schedule"
                        id="schedule"
                        selectedValues={formData.schedule}
                        onChange={(value) => handleCheckboxChange('schedule', value)}
                        className={getErrorClass('schedule')}
                    />
                    <FormCheckbox
                        label="Формат работы"
                        array={formatOptions}
                        nameCheckbox="work_format"
                        id="work_format"
                        selectedValues={formData.work_format}
                        onChange={(value) => handleCheckboxChange('work_format', value)}
                        className={getErrorClass('work_format')}
                    />
                </div>
            </div>
            <FormButton
                themeBack="none"
                onClickNext={handleNext}
                disabled={isSubmitting || requestError || errors.length > 0}
            />
        </div>
    );
};

export default Profession;
