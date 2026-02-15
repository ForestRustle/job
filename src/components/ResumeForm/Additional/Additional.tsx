'use client';
import React, { useState, useEffect, useRef } from 'react';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import FormSelect from '@/components/UI/Form/FormSelect/FormSelect';
import Tooltip from '@/components/UI/Tooltip/Tooltip';
import { useDispatch, useSelector } from 'react-redux';
import {
    addCourse,
    deleteCourse,
    addPortfolio,
    deletePortfolio,
    addLanguage,
    deleteLanguage,
    updateLanguage,
    updateCourse,
    updatePortfolio,
    deleteResumeLanguage,
    patchResumeLanguage,
    postResumeLanguage,
    patchResumeTraining,
    postResumeTraining,
    deleteResumeTraining,
    patchResumePortfolio,
    postResumePortfolio,
    deleteResumePortfolio,
} from '@/store/API/resumeSlice';
import styles from './Additional.module.scss';
import { regexUrl, regexText, regexLetterNumberSymbol } from '@/regex';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import {
    errorEmpty,
    errorFileFormat,
    errorFileSize,
    errorMaxSymbols,
    errorMinSymbols,
    errorSymbol,
    errorUrlFormat,
    errorXSSDetected,
} from '@/error';
import { initXSSProtection, hasXSSPatternsSync } from '@/utils/xssProtection';
import { useDivideIntoInputText, useDivideIntoParagraphs } from '@/hooks/useDivideIntoParagraphs';
import { normalizeText } from '@/helpers/normalizeText';

const Additional = () => {
    const dispatch = useDispatch();
    const resumeStoreData = useSelector((state) => state.resume.resume);
    const isClearedLanguageErrors = useRef(false);
    const initialPortfolioFiles = useRef(null);

    const birthDate = useSelector((state) => state.resume.resume.birthDate);

    const [errors, setErrors] = useState({});
    const validTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'image/jpeg',
        'image/jpg',
        'image/png',
    ];
    const birthYear = new Date(birthDate).getFullYear();
    const clearAllLanguageErrors = (prev) => {
        const errors = { ...prev };
        Object.keys(errors).forEach((k) => {
            if (/^language(?:_level)?-/.test(k)) {
                delete errors[k];
            }
        });
        return errors;
    };

    const validateLanguages = (languages) => {
        const languageErrors = {};
        languages.forEach((language, index) => {
            const hasLanguage = !!language.language;
            const hasLevel = !!language.language_level;
            if (!hasLanguage && !hasLevel) {
                const errorMessage = 'Пожалуйста, выберите язык и уровень';
                languageErrors[`language-${index}`] = errorMessage;
                languageErrors[`language_level-${index}`] = errorMessage;
                return;
            }
            if (hasLevel && !hasLanguage) {
                languageErrors[`language-${index}`] = 'Пожалуйста, выберите язык';
            }
            if (hasLanguage && !hasLevel) {
                languageErrors[`language_level-${index}`] = 'Пожалуйста, выберите уровень языка';
            }
        });
        return languageErrors;
    };

    // Инициализация XSS защиты
    useEffect(() => {
        const initProtection = async () => {
            await initXSSProtection();
        };
        initProtection();
    }, []);

    useEffect(() => {
        if (resumeStoreData.id && !initialPortfolioFiles.current) {
            initialPortfolioFiles.current = resumeStoreData.portfolio.map((item) => ({
                id: item.id,
                portfolio_file: item.portfolio_file,
            }));
        }
    }, [resumeStoreData.id, resumeStoreData.portfolio]);

    useEffect(() => {
        if (!isClearedLanguageErrors.current) return;
        isClearedLanguageErrors.current = false;
        setErrors((prevErrors) => {
            const clearedErrors = clearAllLanguageErrors(prevErrors);
            const newLanguageErrors = validateLanguages(resumeStoreData.language);
            return { ...clearedErrors, ...newLanguageErrors };
        });
    }, [resumeStoreData.language, isClearedLanguageErrors]);

    const validateForm = () => {
        // Очищаем ошибки перед валидацией
        setErrors({});

        let newErrors = {};
        let isValid = true;

        // Валидация языков
        resumeStoreData.language.forEach((language, index) => {
            const hasLanguage = !!language.language;
            const hasLevel = !!language.language_level;
            if (!hasLanguage && !hasLevel) {
                const errorMessage = 'Пожалуйста, выберите язык и уровень';
                newErrors[`language-${index}`] = errorMessage;
                newErrors[`language_level-${index}`] = errorMessage;
                isValid = false;
                return;
            }
            if (hasLevel && !hasLanguage) {
                newErrors[`language-${index}`] = 'Пожалуйста, выберите язык';
                isValid = false;
            }
            if (hasLanguage && !hasLevel) {
                newErrors[`language_level-${index}`] = 'Пожалуйста, выберите уровень языка';
                isValid = false;
            }
        });

        // Валидация курсов
        resumeStoreData.training.forEach((course, index) => {
            const { institute_name, faculty, profession, training_end_year } = course;

            if (
                !institute_name &&
                !faculty &&
                !profession &&
                !training_end_year &&
                !course.certificate
            ) {
                isValid = true;
            }

            // Проверяем, если хотя бы одно поле заполнено
            if (
                institute_name ||
                faculty ||
                profession ||
                training_end_year ||
                course.certificate
            ) {
                if (!institute_name) {
                    newErrors[`institute_name-${index}`] = errorEmpty;
                    isValid = false;
                } else {
                    if (!regexLetterNumberSymbol.test(institute_name)) {
                        newErrors[`institute_name-${index}`] = errorSymbol;
                        isValid = false;
                    }
                    if (institute_name.length > 100) {
                        newErrors[`institute_name-${index}`] = errorMaxSymbols(100);
                        isValid = false;
                    }
                }
                if (!faculty) {
                    newErrors[`faculty-${index}`] = errorEmpty;
                    isValid = false;
                } else {
                    if (!regexLetterNumberSymbol.test(faculty)) {
                        newErrors[`faculty-${index}`] = errorSymbol;
                        isValid = false;
                    }
                    if (faculty.length > 1000) {
                        newErrors[`faculty-${index}`] = errorMaxSymbols(1000);
                        isValid = false;
                    }
                }
                if (!profession) {
                    newErrors[`profession-${index}`] = errorEmpty;
                    isValid = false;
                } else {
                    if (!regexLetterNumberSymbol.test(profession)) {
                        newErrors[`profession-${index}`] = errorSymbol;
                        isValid = false;
                    }
                    if (profession.length > 1000) {
                        newErrors[`profession-${index}`] = errorMaxSymbols(1000);
                        isValid = false;
                    }
                }
                if (!training_end_year) {
                    newErrors[`training_end_year-${index}`] = errorEmpty;
                    isValid = false;
                } else {
                    const birthYear = new Date(birthDate).getFullYear();
                    if (training_end_year < birthYear) {
                        newErrors[`training_end_year-${index}`] =
                            'Год окончания не может быть раньше года рождения';
                        isValid = false;
                    }
                }
            }
        });

        // Валидация ссылки портфолио
        resumeStoreData.portfolio.forEach((portfolio, index) => {
            if (portfolio.portfolio_link && !regexUrl.test(portfolio.portfolio_link)) {
                newErrors[`portfolio-link-${index}`] = errorUrlFormat;
                isValid = false;
            }

            // XSS проверка для достижений
            if (
                portfolio.portfolio_description &&
                hasXSSPatternsSync(portfolio.portfolio_description)
            ) {
                newErrors[`portfolio-description-${index}`] = errorXSSDetected;
            }

            if (
                portfolio.portfolio_description &&
                portfolio.portfolio_description.length > 0 &&
                portfolio.portfolio_description.length < 50
            ) {
                newErrors[`portfolio-description-${index}`] = errorMinSymbols(50);
                isValid = false;
            }
            if (portfolio.portfolio_description && portfolio.portfolio_description.length > 3000) {
                newErrors[`portfolio-description-${index}`] = errorMaxSymbols(3000);
                isValid = false;
            }
        });

        setErrors(newErrors);
        return isValid && Object.keys(newErrors).length === 0;
    };

    const languages = [
        'Русский',
        'Английский',
        'Китайский',
        'Немецкий',
        'Французский',
        'Турецкий',
        'Итальянский',
        'Португальский',
        'Арабский',
        'Корейский',
        'Японский',
    ];
    const languageLevels = ['Начальный', 'Средний', 'Продвинутый', 'В совершенстве', 'Родной'];

    const handleAddLanguage = (e) => {
        e.preventDefault();
        dispatch(addLanguage());
    };

    const handleAddCourse = (e) => {
        e.preventDefault();
        dispatch(addCourse());
    };

    const handleAddPortfolio = (e) => {
        e.preventDefault();
        dispatch(addPortfolio());
    };

    const handleDeleteLanguage = (index, id) => {
        setErrors((prevErrors) => clearAllLanguageErrors(prevErrors));
        isClearedLanguageErrors.current = true;
        if (resumeStoreData.language.length > 1) {
            dispatch(deleteLanguage(index));
            if (id) {
                dispatch(deleteResumeLanguage(id));
            }
        }
    };

    const handleDeleteCourse = (index, id) => {
        if (resumeStoreData.training.length > 1) {
            dispatch(deleteCourse(index));
            if (id) {
                dispatch(deleteResumeTraining(id));
            }
        }
    };

    const handleDeletePortfolio = (index, id) => {
        if (resumeStoreData.portfolio.length > 1) {
            dispatch(deletePortfolio(index));
            if (id) {
                dispatch(deleteResumePortfolio(id));
            }
        }
    };

    const handleChange = (e, index, key) => {
        let value = e.target.value;

        value = value.trim();

        value = value.replace(/\s{2,}/g, ' ');

        const capitalizedValue = value.charAt(0).toUpperCase() + value.slice(1);

        dispatch(
            updateCourse({
                index,
                key,
                value: capitalizedValue,
            })
        );
        // Сбрасываем ошибку для этого поля
        setErrors((prevErrors) => ({ ...prevErrors, [`${key}-${index}`]: '' }));
    };

    const handleFileChange = (e, index, type) => {
        const file = e.target.files[0];
        if (file) {
            if (type === 'certificate') {
                dispatch(updateCourse({ index, key: 'certificate', value: file }));
            } else if (type === 'portfolio') {
                dispatch(updatePortfolio({ index, key: 'portfolio_file', value: file }));
            }
        }
    };

    const handleClickFileInput = (event, id) => {
        event.preventDefault();
        document.getElementById(id)?.click();
    };

    const handleRemoveFile = (type, index) => {
        if (type === 'certificate') {
            dispatch(updateCourse({ index, key: 'certificate', value: null }));
        } else if (type === 'portfolio') {
            dispatch(updatePortfolio({ index, key: 'portfolio_file', value: null }));
        }
    };

    const years = [];
    for (let i = new Date().getFullYear() + 9; i !== new Date(1970, 0, 1).getFullYear() - 1; i--) {
        years.push(i);
    }

    const [requestErrors, setRequestErrors] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleNext = async (e) => {
        if (e && e.preventDefault) e.preventDefault();
        setIsSubmitting(true);
        setRequestErrors([]);
        const isValid = validateForm();
        if (!isValid) {
            setIsSubmitting(false);
            return false;
        }

        let hasError = false;

        // Языки
        // for (let i = 0; i < resumeStoreData.language.length; i++) {
        //   const item = resumeStoreData.language[i];
        //   const fetchData = {
        //     language: item.language,
        //     language_level: item.language_level,
        //     resume: resumeStoreData.id,
        //   };
        //   let res;
        //   if (item.id) {
        //     res = await dispatch(patchResumeLanguage({ id_resume: item.id, data: fetchData }));
        //   } else {
        //     res = await dispatch(postResumeLanguage(fetchData));
        //     if (res.payload && res.payload.id) {
        //       dispatch(updateLanguage({ index: i, key: "id", value: res.payload.id }));
        //     }
        //   }
        //   if (res?.error) {
        //     hasError = true;
        //     setRequestErrors(prev => [...prev, `language-${i}`]);
        //   }
        // }
        for (let i = 0; i < resumeStoreData.language.length; i++) {
            const item = resumeStoreData.language[i];
            // Если оба поля пустые — пропускаем отправку
            if (!item.language && !item.language_level) continue;

            const fetchData = {
                language: item.language,
                language_level: item.language_level,
                resume: resumeStoreData.id,
            };
            let res;
            if (item.id) {
                res = await dispatch(patchResumeLanguage({ id_resume: item.id, data: fetchData }));
            } else {
                res = await dispatch(postResumeLanguage(fetchData));
                if (res.payload && res.payload.id) {
                    dispatch(updateLanguage({ index: i, key: 'id', value: res.payload.id }));
                }
            }
            if (res?.error) {
                hasError = true;
                setRequestErrors((prev) => [...prev, `language-${i}`]);
            }
        }

        // Курсы
        for (let i = 0; i < resumeStoreData.training.length; i++) {
            const item = resumeStoreData.training[i];
            let fetchData;
            if (item.certificate === null) {
                fetchData = {
                    institute_name: item.institute_name,
                    faculty: item.faculty,
                    profession: item.profession,
                    training_end_year: item.training_end_year,
                    certificate: null,
                    resume: resumeStoreData.id,
                };
            } else {
                fetchData = {
                    institute_name: item.institute_name,
                    faculty: item.faculty,
                    profession: item.profession,
                    training_end_year: item.training_end_year,
                    resume: resumeStoreData.id,
                };
            }
            let res;
            if (item.id) {
                res = await dispatch(
                    patchResumeTraining({
                        id_resume: item.id,
                        data: fetchData,
                        file: typeof item.certificate === 'string' ? null : item.certificate,
                    })
                );
            } else {
                res = await dispatch(
                    postResumeTraining({ data: fetchData, file: item.certificate })
                );
                if (res.payload && res.payload.id) {
                    dispatch(updateCourse({ index: i, key: 'id', value: res.payload.id }));
                }
            }
            if (res?.error) {
                hasError = true;
                setRequestErrors((prev) => [...prev, `training-${i}`]);
            }
        }

        // Портфолио
        for (let i = 0; i < resumeStoreData.portfolio.length; i++) {
            const item = resumeStoreData.portfolio[i];
            const normalizedDescription = normalizeText(item.portfolio_description || '', {
                preserveLineBreaks: true,
            });
            const fetchData = {
                portfolio_description: useDivideIntoParagraphs(normalizedDescription),
                portfolio_link: item.portfolio_link,
                resume: resumeStoreData.id,
            };

            // Определяем, что отправлять в поле file
            let fileToSend;
            if (item.portfolio_file instanceof File) {
                // Новый файл загружен
                fileToSend = item.portfolio_file;
            } else if (item.portfolio_file === null && item.id) {
                // Файл стал null, проверяем был ли файл изначально
                const initialFile = initialPortfolioFiles.current?.find((f) => f.id === item.id);
                if (initialFile && initialFile.portfolio_file !== null) {
                    // Файл был, но удалили → отправляем null для удаления
                    fileToSend = null;
                } else {
                    // Файла не было изначально → не отправляем
                    fileToSend = undefined;
                }
            } else {
                // Файл не изменялся (строка URL) или это новая запись без файла
                fileToSend = undefined;
            }

            let res;
            if (item.id) {
                res = await dispatch(
                    patchResumePortfolio({
                        id_resume: item.id,
                        data: fetchData,
                        file: fileToSend,
                    })
                );
            } else {
                res = await dispatch(
                    postResumePortfolio({ data: fetchData, file: item.portfolio_file })
                );
                if (res.payload && res.payload.id) {
                    dispatch(updatePortfolio({ index: i, key: 'id', value: res.payload.id }));
                }
            }
            if (res?.error) {
                hasError = true;
                setRequestErrors((prev) => [...prev, `portfolio-${i}`]);
            }
        }

        setIsSubmitting(false);
        return !hasError;
    };

    const handleBack = (e) => {
        if (e && e.preventDefault) {
            e.preventDefault();
        }
        return true;
    };

    return (
        <div className={styles.form__page4}>
            {resumeStoreData.language.map((language, index) => (
                <div
                    key={index}
                    className={`${styles.box} ${
                        resumeStoreData.language.length > 1
                            ? styles.showDelete
                            : ''
                              ? styles.errorInput
                              : ''
                    }`}
                >
                    <div className={styles.label__wrap}>
                        <label>Владение языками</label>
                        <div className={styles.period__line}></div>
                        {resumeStoreData.language.length > 1 && (
                            <button
                                className={styles.period__btnwrap}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleDeleteLanguage(index, language.id);
                                }}
                            >
                                <img
                                    className={styles.label__deletebtn}
                                    src="/images/form/delete.svg"
                                    alt="Delete"
                                />
                            </button>
                        )}
                    </div>
                    <div className={styles.languageContainer}>
                        <FormSelect
                            array={languages}
                            label="Язык"
                            className={`${styles.date} ${
                                errors[`language-${index}`] && styles.errorInput
                            }`}
                            id={`language-${index}`}
                            name={`language-${index}`}
                            value={language.language}
                            isNumber={true}
                            onChange={(selectedValue) => {
                                const isDuplicate = resumeStoreData.language.some(
                                    (item, i) => i !== index && item.language === selectedValue
                                );

                                if (isDuplicate) {
                                    dispatch(updateLanguage({ index, key: 'language', value: '' }));
                                    setErrors((prev) => ({
                                        ...prev,
                                        [`language-${index}`]: 'Данный язык уже выбран',
                                    }));
                                    return;
                                }

                                dispatch(
                                    updateLanguage({
                                        index,
                                        key: 'language',
                                        value: selectedValue,
                                    })
                                );

                                setErrors((prevErrors) => {
                                    const newErrors = { ...prevErrors };
                                    delete newErrors[`language-${index}`];
                                    return newErrors;
                                });
                            }}
                        />
                        <FormSelect
                            array={languageLevels}
                            label="Уровень"
                            className={`${styles.date} ${
                                errors[`language_level-${index}`] && styles.errorInput
                            }`}
                            id={`language_level-${index}`}
                            name={`language_level-${index}`}
                            isNumber={true}
                            value={language.language_level}
                            onChange={(selectedValue) => {
                                dispatch(
                                    updateLanguage({
                                        index,
                                        key: 'language_level',
                                        value: selectedValue,
                                    })
                                );
                                setErrors((prevErrors) => {
                                    const newErrors = { ...prevErrors };
                                    delete newErrors[`language_level-${index}`];
                                    return newErrors;
                                });
                            }}
                        />
                        {errors[`language-${index}`] && (
                            <ErrorMessage
                                text={
                                    errors[`language-${index}`] === errorEmpty
                                        ? ''
                                        : errors[`language-${index}`]
                                }
                            />
                        )}
                    </div>
                </div>
            ))}
            <button
                id="addLanguageButton"
                onClick={handleAddLanguage}
                type="button"
                className={styles.addButton}
            >
                Добавить язык
            </button>

            {resumeStoreData.training.map((course, index) => (
                <div
                    key={index}
                    className={`${styles.box} ${
                        resumeStoreData.training.length > 1
                            ? styles.showDelete
                            : ''
                              ? styles.errorInput
                              : ''
                    }`}
                >
                    <div className={styles.label__wrap}>
                        <label>Повышение квалификации и курсы</label>
                        <div className={styles.period__line}></div>
                        {resumeStoreData.training.length > 1 && (
                            <button
                                className={styles.period__btnwrap}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleDeleteCourse(index, course.id);
                                }}
                            >
                                <img
                                    className={styles.label__deletebtn}
                                    src="/images/form/delete.svg"
                                    alt="Delete"
                                />
                            </button>
                        )}
                    </div>
                    <div className={styles.inputWrapper}>
                        <FormInput
                            id={`institute_name-${index}`}
                            label="Учебное заведение"
                            type="text"
                            inputName={`institute_name-${index}`}
                            value={course.institute_name}
                            maxLength={101}
                            isCleanedInput={true}
                            onChange={(e) => handleChange(e, index, 'institute_name')}
                            className={errors[`institute_name-${index}`] ? styles.errorInput : ''}
                        />
                        {errors[`institute_name-${index}`] && (
                            <ErrorMessage text={errors[`institute_name-${index}`]} />
                        )}
                    </div>
                    <div className={styles.inputWrapper}>
                        <FormInput
                            id={`faculty-${index}`}
                            label="Факультет"
                            maxLength={1001}
                            type="text"
                            inputName={`faculty-${index}`}
                            value={course.faculty}
                            isCleanedInput={true}
                            onChange={(e) => handleChange(e, index, 'faculty')}
                            className={errors[`faculty-${index}`] ? styles.errorInput : ''}
                        />
                        {errors[`faculty-${index}`] && (
                            <ErrorMessage text={errors[`faculty-${index}`]} />
                        )}
                    </div>
                    <FormInput
                        id={`profession-${index}`}
                        label="Специальность"
                        maxLength={1001}
                        type="text"
                        inputName={`profession-${index}`}
                        value={course.profession}
                        isCleanedInput={true}
                        onChange={(e) => handleChange(e, index, 'profession')}
                        className={errors[`profession-${index}`] ? styles.errorInput : ''}
                    />
                    {errors[`profession-${index}`] && (
                        <ErrorMessage text={errors[`profession-${index}`]} />
                    )}
                    <div className={`${styles.year} ${styles.inputWrapper}`}>
                        <label htmlFor="year" className={styles.year__label}>
                            Год окончания
                        </label>
                        <div className={styles.year__box}>
                            <FormSelect
                                array={years}
                                className={`${styles.year__item} ${
                                    errors[`training_end_year-${index}`] && styles.errorInput
                                }`}
                                value={course.training_end_year}
                                onChange={(selectedValue) => {
                                    if (selectedValue < birthYear) {
                                        return alert(
                                            'Дата окончания обучения не может быть раньше даты рождения'
                                        );
                                    }
                                    dispatch(
                                        updateCourse({
                                            index,
                                            key: 'training_end_year',
                                            value: selectedValue,
                                        })
                                    );
                                    setErrors((prevErrors) => {
                                        const newErrors = { ...prevErrors };
                                        delete newErrors[`training_end_year-${index}`];
                                        return newErrors;
                                    });
                                }}
                            />
                            {course.training_end_year && (
                                <button
                                    type="button"
                                    className={styles.removeFileButton}
                                    onClick={() => {
                                        dispatch(
                                            updateCourse({
                                                index,
                                                key: 'training_end_year',
                                                value: null,
                                            })
                                        );
                                        setErrors((prevErrors) => {
                                            const newErrors = { ...prevErrors };
                                            delete newErrors[`training_end_year-${index}`];
                                            return newErrors;
                                        });
                                    }}
                                    title="Очистить год"
                                >
                                    <img
                                        className={styles.removeFileIcon}
                                        src="/images/form/cleanInput.svg"
                                        alt="Очистить"
                                    />
                                </button>
                            )}
                            <Tooltip text="Если еще учитесь, укажите примерный год окончания" />
                            {errors[`training_end_year-${index}`] && (
                                <ErrorMessage text={errors[`training_end_year-${index}`]} />
                            )}
                        </div>
                        <button
                            onClick={(e) => handleClickFileInput(e, `certificate-${index}`)}
                            className={styles.attachmentButton}
                            type="button"
                        >
                            <img src="/images/form/clip.svg" alt="Attachment" />
                            {course.certificate ? (
                                <span className={styles.fileInfo}>
                                    {/* {course.certificate.name} */}
                                    {'Сертификат'}

                                    <button
                                        type="button"
                                        className={styles.removeFileButton}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleRemoveFile('certificate', index);
                                        }}
                                    >
                                        <img
                                            className={styles.removeFileIcon}
                                            src="/images/form/cleanInput.svg"
                                            alt="Remove"
                                        />
                                    </button>
                                </span>
                            ) : (
                                'Прикрепить сертификат'
                            )}
                        </button>
                        <input
                            id={`certificate-${index}`}
                            type="file"
                            accept=".pdf, .doc, .docx, .jpg, .jpeg, .png"
                            style={{ display: 'none' }}
                            onChange={(e) => {
                                const file = e.target.files[0];
                                if (file.size > 10 * 1024 * 1024) {
                                    alert(errorFileSize(10));
                                    return;
                                }
                                if (!validTypes.includes(file.type)) {
                                    alert(errorFileFormat);
                                    return;
                                }
                                handleFileChange(e, index, 'certificate');
                            }}
                        />
                    </div>
                </div>
            ))}
            <button
                id="addCourseButton"
                onClick={handleAddCourse}
                type="button"
                className={styles.addButton}
            >
                Добавить курс
            </button>

            {resumeStoreData.portfolio.map((portfolio, index) => (
                <div
                    key={index}
                    className={`${styles.box} ${
                        resumeStoreData.portfolio.length > 1
                            ? styles.showDelete
                            : ''
                              ? styles.errorInput
                              : ''
                    }`}
                >
                    <div className={styles.label__wrap}>
                        <label>Портфолио</label>
                        <div className={styles.period__line}></div>
                        {resumeStoreData.portfolio.length > 1 && (
                            <button
                                className={styles.period__btnwrap}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleDeletePortfolio(index, portfolio.id);
                                }}
                            >
                                <img
                                    className={styles.label__deletebtn}
                                    src="/images/form/delete.svg"
                                    alt="Delete"
                                />
                            </button>
                        )}
                    </div>
                    <div className={styles.inputWrapper}>
                        <FormInput
                            id={`portfolio-link-${index}`}
                            label="Ссылка"
                            type="url"
                            placeholder="Введите адрес"
                            inputName={`portfolio-link-${index}`}
                            value={portfolio.portfolio_link}
                            onChange={(e) => {
                                dispatch(
                                    updatePortfolio({
                                        index,
                                        key: 'portfolio_link',
                                        value: e.target.value,
                                    })
                                );
                                setErrors((prevErrors) => {
                                    const newErrors = { ...prevErrors };
                                    delete newErrors[`portfolio-link-${index}`];
                                    return newErrors;
                                });
                            }}
                            className={errors[`portfolio-link-${index}`] ? styles.errorInput : ''}
                        />
                        {errors[`portfolio-link-${index}`] && (
                            <ErrorMessage text={errors[`portfolio-link-${index}`]} />
                        )}
                    </div>
                    <button
                        onClick={(e) => handleClickFileInput(e, `portfolio-upload-${index}`)}
                        className={styles.attachmentButton}
                        type="button"
                    >
                        <img src="/images/form/clip.svg" alt="Attachment" />
                        {portfolio.portfolio_file ? (
                            <span className={styles.fileInfo}>
                                {/* {portfolio.portfolio_file.name} */}
                                {'Портфолио'}
                                <button
                                    type="button"
                                    className={styles.removeFileButton}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleRemoveFile('portfolio', index);
                                    }}
                                >
                                    <img
                                        className={styles.removeFileIcon}
                                        src="/images/form/cleanInput.svg"
                                        alt="Remove"
                                    />
                                </button>
                            </span>
                        ) : (
                            'Файл'
                        )}
                    </button>
                    <input
                        id={`portfolio-upload-${index}`}
                        type="file"
                        accept=".pdf, .doc, .docx, .jpg, .jpeg, .png"
                        style={{ display: 'none' }}
                        onChange={(e) => {
                            const file = e.target.files[0];
                            if (file.size > 10 * 1024 * 1024) {
                                alert(errorFileSize(10));
                                return;
                            }
                            if (!validTypes.includes(file.type)) {
                                alert(errorFileFormat);
                                return;
                            }
                            handleFileChange(e, index, 'portfolio');
                        }}
                    />
                    <div className={styles.inputWrapper}>
                        <textarea
                            id={`portfolio-description-${index}`}
                            label="Описание"
                            type="text"
                            name={`portfolio-description-${index}`}
                            value={useDivideIntoInputText(portfolio.portfolio_description)}
                            onChange={(e) => {
                                let description = e.target.value;
                                description = description.replace(/\s{2,}/g, ' ');
                                if (description.startsWith(' ')) {
                                    description = description.slice(1);
                                }
                                if (description.length > 0) {
                                    description =
                                        description[0].toUpperCase() + description.slice(1);
                                }
                                dispatch(
                                    updatePortfolio({
                                        index,
                                        key: 'portfolio_description',
                                        // value: e.target.value,
                                        value: useDivideIntoInputText(description),
                                    })
                                );
                                setErrors((prevErrors) => {
                                    const newErrors = { ...prevErrors };
                                    delete newErrors[`portfolio-description-${index}`];
                                    return newErrors;
                                });
                            }}
                            // className={styles.portfolioDescription}
                            className={`${styles.portfolioDescription} ${
                                errors[`portfolio-description-${index}`] && styles.errorInput
                            }`}
                        />
                        {errors[`portfolio-description-${index}`] && (
                            <ErrorMessage
                                noimg={true}
                                text={errors[`portfolio-description-${index}`]}
                            />
                        )}
                    </div>
                </div>
            ))}
            <button
                id="addPortfolioButton"
                onClick={handleAddPortfolio}
                type="button"
                className={styles.addButton}
            >
                Добавить портфолио
            </button>

            <div>
                <FormButton
                    onClickNext={handleNext}
                    onClickBack={handleBack}
                    disabled={
                        isSubmitting || requestErrors.length > 0 || Object.keys(errors).length > 0
                    }
                />
            </div>
        </div>
    );
};

export default Additional;
