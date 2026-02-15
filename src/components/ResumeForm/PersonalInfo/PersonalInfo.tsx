import React, { useState, useEffect, useCallback } from 'react';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import { useDispatch, useSelector } from 'react-redux';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import styles from './PersonalInfo.module.scss';
import { errorMaxSymbols, errorMinSymbols } from '@/error';
import { initXSSProtection, hasXSSPatternsSync } from '@/utils/xssProtection';
import { patchResume, updateResumeKey } from '@/store/API/resumeSlice';
import { errorXSSDetected } from '@/error';
import { useDivideIntoInputText, useDivideIntoParagraphs } from '@/hooks/useDivideIntoParagraphs';
import { normalizeText } from '@/helpers/normalizeText';
import { openPublishModal } from '@/store/formSlice';

const PersonalInfo = () => {
    const dispatch = useDispatch();

    const resumeStoreData = useSelector((state) => state.resume.resume);
    const [formData, setFormData] = useState({
        id: resumeStoreData.id || null,
        about_self: useDivideIntoInputText(resumeStoreData.about_self) || '',
    });

    const [errors, setErrors] = useState([]);
    // Инициализация XSS защиты
    useEffect(() => {
        const initProtection = async () => {
            await initXSSProtection();
        };
        initProtection();
    }, []);

    const handleInputChange = useCallback((e) => {
        setErrors([]);
        const name = e.target.name;
        let value = e.target.value;

        if (value.length > 0) {
            value = value[0].toUpperCase() + value.slice(1);
        }

        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    }, []);

    const getErrorClass = () => {
        return errors.length > 0 ? styles.errorInput : '';
    };

    const [requestError, setRequestError] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Функция валидации поля "О себе"
    const validateAboutSelf = (text) => {
        const validationErrors = [];

        // Проверка на минимальную длину
        if (text.length > 0 && text.length < 50) {
            validationErrors.push({
                id: 'text length',
                text: errorMinSymbols(50),
            });
        }

        // Проверка на максимальную длину
        if (text.length > 3000) {
            validationErrors.push({
                id: 'text length',
                text: errorMaxSymbols(3000),
            });
        }

        // XSS проверка
        if (text.length > 0 && hasXSSPatternsSync(text)) {
            validationErrors.push({
                id: 'xss',
                text: errorXSSDetected,
            });
        }

        return validationErrors;
    };

    const handleNext = async () => {
        setIsSubmitting(true);
        setRequestError(false);

        // Валидация перед отправкой
        const validationErrors = validateAboutSelf(formData.about_self);
        setErrors(validationErrors);

        if (validationErrors.length > 0) {
            setIsSubmitting(false);
            return false;
        }

        if (validationErrors.length === 0) {
            const normalizedAboutSelf = normalizeText(formData.about_self, {
                preserveLineBreaks: true,
            });
            let res;
            try {
                await dispatch(updateResumeKey({ key: 'about_self', data: normalizedAboutSelf }));

                res = await dispatch(
                    patchResume({
                        id_resume: formData.id,
                        data: {
                            about_self: useDivideIntoParagraphs(normalizedAboutSelf),
                            publish: 1,
                        },
                    })
                );

                if (resumeStoreData.no_experience) {
                    await dispatch(
                        patchResume({
                            id_resume: resumeStoreData.id,
                            data: {
                                no_experience: resumeStoreData.no_experience,
                                experience: [],
                                publish: 1,
                            },
                        })
                    ).unwrap();
                }

                // Очищаем временное состояние localStorage при публикации
                // (если пользователь отметил "Без опыта" но заполнил поля)
                const storageKey = `no_experience_${formData.id}`;
                const storedValue = localStorage.getItem(storageKey);
                if (storedValue !== null) {
                    // Если есть временное значение в localStorage - удаляем его
                    localStorage.removeItem(storageKey);
                }

                if (res?.error) {
                    setRequestError(true);
                    setIsSubmitting(false);
                    return false;
                }
                dispatch(openPublishModal());
            } catch {
                setRequestError(true);
                setIsSubmitting(false);
                return false;
            }
            setIsSubmitting(false);
            return true;
        }
        setIsSubmitting(false);
        return false;
    };

    const handleBack = (e) => {
        if (e && e.preventDefault) {
            e.preventDefault();
        }
        // Валидация при возврате назад
        const validationErrors = validateAboutSelf(formData.about_self);

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            dispatch(updateResumeKey({ key: 'about_self', data: formData.about_self }));
            return false;
        }

        dispatch(updateResumeKey({ key: 'about_self', data: formData.about_self }));
        dispatch(
            patchResume({
                id_resume: formData.id,
                data: { about_self: useDivideIntoParagraphs(formData.about_self), publish: 1 },
            })
        );
        return true;
    };

    return (
        <div className={styles.aboutSection}>
            <h2 className={styles.title}>О себе</h2>
            <div className={styles.inputWrapper}>
                <textarea
                    className={`${styles.textarea} ${getErrorClass()} ${requestError ? styles.errorInput : ''}`}
                    placeholder="Введите не менее 50 символов"
                    name="about_self"
                    onFocus={(e) => e.target.classList.add(styles.focused)}
                    onBlur={(e) => e.target.classList.remove(styles.focused)}
                    id="about"
                    minLength={50}
                    value={useDivideIntoInputText(formData.about_self)}
                    onChange={handleInputChange}
                />
                {errors.length > 0 &&
                    errors.map((error) => (
                        <ErrorMessage key={error.id} noimg={true} text={error.text} />
                    ))}
            </div>
            <FormButton
                onClickNext={handleNext}
                onClickBack={handleBack}
                disabled={isSubmitting || requestError || errors.length > 0}
            />
        </div>
    );
};

export default PersonalInfo;
