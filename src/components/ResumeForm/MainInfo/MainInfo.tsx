'use client';
import { toUnicode } from 'punycode/';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import FormRadioButton from '@/components/UI/Form/FormRadioButton/FormRadioButton';
import FormDate from '@/components/UI/Form/FormDate/FormDate';
import FormAvatar from '@/components/UI/Form/FormAvatar/FormAvatar';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import styles from './MainInfo.module.scss';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import { regexCity, regexEmail, regexNameSurname, regexPhone, regexText } from '@/regex';
import {
    errorChoice,
    errorEmailFormat,
    errorEmpty,
    errorMaxSymbols,
    errorMinSymbols,
    errorPhoneFormat,
    errorSymbol,
    errorUserAge,
} from '@/error';
import { patchApplicantData, updateAccountUser } from '@/store/API/accountUserSlice';
import { patchResume, postResume, updateResumeKey } from '@/store/API/resumeSlice';
import { useUserId } from '@/hooks/useUserId';
import { normalizeTelForSubmit } from '@/helpers/formatNumberInput';

const MainInfo = ({ create }) => {
    const dispatch = useDispatch();
    const [initialized, setInitialized] = useState(false);
    const [errorDate, setErrorDate] = useState({ day: '', month: '', year: '' });
    // достаем дату из стора для календаря
    const storeDate = useSelector((state) => state.calendar);

    const resumeStoreData = useSelector((state) => state.resume.resume);
    const accountUserData = useSelector((state) => state.accountUser.applicant);

    const [formData, setFormData] = useState({
        id: create ? null : resumeStoreData.id,

        photoFile: null,
        photoPreview: create ? null : resumeStoreData.photo,
        first_name: accountUserData.first_name || null,
        last_name: accountUserData.last_name || null,
        sex: create ? null : resumeStoreData.sex,
        birth_date: create ? null : resumeStoreData.birth_date,
        only_year: create ? false : resumeStoreData.only_year,
        city: create ? null : resumeStoreData.city,
        remote_is_available: create ? false : resumeStoreData.remote_is_available,
        email: accountUserData.user.email || null,
        phone: accountUserData.user.phone || null,
    });

    // useEffect(() => {
    //   if (initialized) return;
    //   setFormData({
    //     id: resumeStoreData.id || null,
    //     photoFile: null, // File объект для отправки
    //     photoPreview: resumeStoreData.photo || null, // URL для превью
    //     first_name: accountUserData.first_name || null,
    //     last_name: accountUserData.last_name || null,
    //     sex: resumeStoreData.sex || null,
    //     birth_date: resumeStoreData.birth_date || null,
    //     only_year: resumeStoreData.only_year || false,
    //     city: resumeStoreData.city || null,
    //     remote_is_available: resumeStoreData.remote_is_available || false,
    //     email: accountUserData.user.email || null,
    //     phone: accountUserData.user.phone || null,
    //   });
    //   setInitialized(true);
    // }, [resumeStoreData, accountUserData, initialized]);

    // состояние для ошибок
    const [errors, setErrors] = useState([]);

    const [checkboxValue, setCheckboxValue] = useState({
        remote_is_available: resumeStoreData.remote_is_available === true ? ['Можно удалённо'] : [],
        only_year: resumeStoreData.only_year === true ? ['Показывать только год рождения'] : [],
    });

    // забираем файл аватара
    const handleAvatarChange = async (imageData) => {
        if (imageData === null) {
            try {
                await dispatch(
                    patchResume({
                        id_resume: formData.id,
                        data: { photo: null, publish: 1 },
                        photo: null,
                    })
                );

                await dispatch(updateResumeKey({ key: 'photo', data: null }));
            } catch (error) {
                console.error('Ошибка при удалении фото:', error);
            }

            setFormData((prevFormData) => ({
                ...prevFormData,
                photoFile: null,
                photoPreview: null,
            }));
        } else {
            setFormData((prevFormData) => ({
                ...prevFormData,
                photoFile: imageData.file,
                photoPreview: imageData.preview,
            }));
        }
    };

    // Забираем состояние FormInput и записываем в состояние FormData
    const handleInputChange = (e) => {
        const { name, value } = e.target;

        const updatedErrors = errors.filter((error) => error.id !== name);
        setErrors(updatedErrors);

        let updatedValue = value;
        // чистим пробелы, дефисы и делаем заглавные буквы
        if (name === 'first_name' || name === 'last_name') {
            updatedValue = value.replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
            if (updatedValue.length > 0) {
                updatedValue = updatedValue
                    .split(' ')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ');
            }
            if (updatedValue.length > 0) {
                updatedValue = updatedValue
                    .split('-')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join('-');
            }
        }
        // чистим пробелы, дефисы и делаем заглавную букву
        if (name === 'city') {
            updatedValue = value.replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
            if (updatedValue.length > 0) {
                updatedValue = updatedValue[0].toUpperCase() + updatedValue.slice(1);
            }
        }

        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: updatedValue,
        }));
    };

    // Забираем состояние FormCheckbox и записываем в состояние FormData
    const handleCheckboxChange = (name, response) => {
        const value = response.target.value;
        const checkBox = response.target.checked;
        setFormData((prevFormData) => {
            // const currentValues = Array.isArray(prevFormData[name])
            //   ? prevFormData[name]
            //   : [];

            return {
                ...prevFormData,
                [name]: checkBox,
                city: null,
            };
        });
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

    const handleDateChange = () => {
        const updatedErrors = errors.filter(
            (error) => error.id !== 'date' && error.id !== 'errorDate'
        );
        setErrors(updatedErrors);
        setErrorDate({ day: '', month: '', year: '' });
        setFormData((prevFormData) => ({
            ...prevFormData,
            birth_date: storeDate.date,
        }));
    };
    useEffect(() => {
        if (storeDate && storeDate.date) {
            setFormData((prevFormData) => ({
                ...prevFormData,
                birth_date: storeDate.date,
            }));
            const updatedErrors = errors.filter(
                (error) => error.id !== 'date' && error.id !== 'errorDate'
            );
            setErrors(updatedErrors);
            setErrorDate({ day: '', month: '', year: '' });
        }
    }, [storeDate]);

    // Забираем состояние FormRadioButton и записываем в состояние FormData
    const handleRadioChange = (name, response) => {
        const updatedErrors = errors.filter((error) => error.id !== 'sex');
        setErrors(updatedErrors);
        const value = response.target.value;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    };

    // Валидация данных записанных FormData
    const validateForm = () => {
        // Очищаем ошибки перед валидацией
        setErrors([]);

        // ошибки:
        let newErrors = [];
        // проверка поле Имя
        if (formData.first_name === null) {
            newErrors.push({
                id: 'first_name',
                text: '',
            });
        } else if (formData.first_name.trim() === '') {
            newErrors.push({
                id: 'first_name',
                text: '',
            });
        } else if (
            !regexNameSurname.test(formData.first_name) ||
            !regexText.test(formData.first_name)
        ) {
            newErrors.push({
                id: 'first_name',
                text: errorSymbol,
            });
        } else if (formData.first_name.startsWith('-') || formData.first_name.endsWith('-')) {
            newErrors.push({
                id: 'first_name',
                text: errorSymbol + ': дефис вначале или конце строки',
            });
        } else if (formData.first_name.length > 30) {
            newErrors.push({
                id: 'first_name',
                text: errorMaxSymbols(30),
            });
        }
        // проверка поле Фамилия
        if (formData.last_name === null) {
            newErrors.push({
                id: 'last_name',
                text: '',
            });
        } else if (formData.last_name.trim() === '') {
            newErrors.push({
                id: 'last_name',
                text: '',
            });
        } else if (formData.last_name.startsWith('-') || formData.last_name.endsWith('-')) {
            newErrors.push({
                id: 'last_name',
                text: errorSymbol + ': дефис в начале или конце',
            });
        } else if (
            !regexNameSurname.test(formData.last_name) ||
            !regexText.test(formData.last_name)
        ) {
            newErrors.push({
                id: 'last_name',

                text: errorSymbol,
            });
        } else if (formData.last_name.length > 30) {
            newErrors.push({
                id: 'last_name',
                text: errorMaxSymbols(30),
                // text: 'Введите не более 30 символов',
            });
        }
        // город
        if (
            (!formData.remote_is_available && formData.city === null) ||
            (!formData.remote_is_available && formData.city.trim() === '')
        ) {
            newErrors.push({
                id: 'city',
                text: '',
            });
            // } else if (!formData.remote_is_available && formData.city.trim() === '') {
            //   newErrors.push({
            //     id: 'city',
            //     text: '',
            //   });
        } else if (!regexCity.test(formData.city) || !regexText.test(formData.city)) {
            newErrors.push({
                id: 'city',
                text: errorSymbol,
            });
        } else if (formData?.city && formData.city.length > 50) {
            newErrors.push({
                id: 'city',
                text: errorMaxSymbols(50),
            });
        }
        //email
        if (formData.email === null) {
            newErrors.push({
                id: 'email',
                text: '',
            });
        } else if (formData.email.trim() === '') {
            newErrors.push({
                id: 'email',
                text: '',
            });
        } else if (formData.email.includes('--')) {
            newErrors.push({
                id: 'email',
                text: errorSymbol + ': подряд два дефиса',
            });
        } else if (formData.email.includes('——') || formData.email.includes('––')) {
            newErrors.push({
                id: 'email',
                text: errorSymbol + ': подряд два тире',
            });
        } else if (formData.email.includes('..')) {
            newErrors.push({
                id: 'email',
                text: errorSymbol + ': подряд две точки',
            });
        } else if (formData.email.includes('__')) {
            newErrors.push({
                id: 'email',
                text: errorSymbol + ': подряд два __',
            });
        } else if (!regexEmail.test(formData.email)) {
            newErrors.push({
                id: 'email',
                text: errorEmailFormat,
            });
        } else if (formData.email.length < 6) {
            newErrors.push({
                id: 'email',
                text: errorMinSymbols(6),
            });
        } else if (formData.email.length > 254) {
            newErrors.push({
                id: 'email',
                text: errorMaxSymbols(254),
            });
        }
        //phone
        if (formData.phone === null) {
            newErrors.push({
                id: 'phone',
                text: '',
            });
        } else if (formData.phone.trim() === '') {
            newErrors.push({
                id: 'phone',
                text: '',
            });
            // } else if (formData.phone.length < 18) {
            //   newErrors.push({
            //     id: 'phone',
            //     text: errorMinSymbols(11),
            //   });
        } else if (!regexPhone.test(normalizeTelForSubmit(formData.phone))) {
            newErrors.push({
                id: 'phone',
                text: errorPhoneFormat,
            });
        }

        const { day, month, year } = storeDate.dateObject;
        const dayNum = parseInt(day, 10);
        const monthNum = parseInt(month, 10);
        const yearNum = parseInt(year, 10);

        let errorField = ''; // Для указания, где ошибка: 'day', 'month' или 'year'
        let errorText = '';
        const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
        if (monthNum < 1 || monthNum > 12) {
            errorField = 'month';
            errorText = 'Неверный месяц'; // Или используйте вашу переменную errorEmpty/already exists
        } else {
            let maxDays = 31;
            if ([4, 6, 9, 11].includes(monthNum)) {
                maxDays = 30; // Апрель, Июнь, Сентябрь, Ноябрь
            } else if (monthNum === 2) {
                maxDays = isLeapYear(yearNum) ? 29 : 28; // Февраль
            }
            if (dayNum < 1 || dayNum > maxDays) {
                errorField = 'day';
                errorText = `В ${monthNum === 2 ? 'феврале' : 'этом месяце'} максимально ${maxDays} дней`;
            }
        }
        if (!yearNum || yearNum < 1900 || yearNum > new Date().getFullYear()) {
            // Предполагаем разумный диапазон для даты рождения (пример: от 1900 до текущего года)

            errorField = 'year'; // Если уже ошибка в дне/месяце, не перезаписываем
            errorText = 'Неверный год';
        }
        setErrorDate((prevDate) => ({
            ...prevDate,
            [errorField]: `error${errorField.charAt(0).toUpperCase() + errorField.slice(1)}`,
        }));
        errorText
            ? newErrors.push({
                  id: 'date',
                  text: errorText,
              })
            : null;

        if (year === null || year === '') {
            setErrorDate((prevDate) => ({
                ...prevDate,
                year: 'errorYear',
            }));
            newErrors.push({
                id: 'date',
                text: errorEmpty,
            });
        } else {
            setErrorDate((prevDate) => ({
                ...prevDate,
                year: '',
            }));
        }
        if (
            day !== null &&
            day !== '' &&
            month !== null &&
            month !== '' &&
            year !== null &&
            year !== ''
        ) {
            const differnce = Math.abs(
                new Date(new Date() - new Date(storeDate.date)).getUTCFullYear() - 1970
            );

            if (differnce < 16) {
                newErrors.push({
                    id: 'date',
                    text: errorUserAge,
                });
                setErrorDate((prevDate) => ({
                    ...prevDate,
                    day: 'errorDay',
                    month: 'errorMonth',
                    year: 'errorYear',
                }));
                newErrors.push({
                    id: 'date',
                    text: errorEmpty,
                });
            } else {
                const birth_date = storeDate.date;
                // Используем обновленное значение немедленно
                const updatedFormData = {
                    ...formData,
                    birth_date: birth_date,
                };

                setFormData(updatedFormData);
                // Продолжаем валидацию с updatedFormData, если нужно
            }
        } //пол
        if (formData.sex === null) {
            newErrors.push({
                id: 'sex',
                text: errorChoice,
            });
        }

        setErrors(newErrors);
        return newErrors.length === 0;
    };

    //добавляет стиль ошибки при совпадении id поля с id в ошибке
    const getErrorClass = (fieldId) => {
        return errors.some((error) => error.id === fieldId) ? styles.errorInput : '';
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
        if (!isValid) {
            setIsSubmitting(false);
            return false;
        }

        const normalizedTel = normalizeTelForSubmit(formData.phone);

        const accountData = {
            first_name: formData.first_name,
            last_name: formData.last_name,
            user: { email: formData.email, phone: normalizedTel },
        };
        const fetchResumeData = {
            job_title: resumeStoreData.job_title,
            salary: resumeStoreData.salary,
            schedule: resumeStoreData.schedule,
            work_format: resumeStoreData.work_format,
            sex: formData.sex,
            birth_date: formData.birth_date,
            only_year: formData.only_year,
            city: formData.remote_is_available ? 'Null' : formData.city,
            publish: 1,
            remote_is_available: formData.remote_is_available,
        };
        let ok = true;
        if (isValid) {
            try {
                // Сначала обновляем данные пользователя (имя, фамилия, телефон, email)
                await dispatch(
                    patchApplicantData({
                        user_id: useUserId('access_token'),
                        data: accountData,
                    })
                ).unwrap();

                // Обновляем локальный стор с данными пользователя
                await dispatch(
                    updateAccountUser({
                        user: 'applicant',
                        data: accountData,
                    })
                );

                // Обновляем Redux стор с данными резюме
                await dispatch(updateResumeKey({ key: 'first_name', data: formData.first_name }));
                await dispatch(updateResumeKey({ key: 'last_name', data: formData.last_name }));
                await dispatch(updateResumeKey({ key: 'phone', data: normalizedTel }));
                await dispatch(updateResumeKey({ key: 'email', data: formData.email }));
                await dispatch(updateResumeKey({ key: 'photo', data: formData.photoPreview }));
                await dispatch(updateResumeKey({ key: 'sex', data: formData.sex }));
                await dispatch(updateResumeKey({ key: 'birth_date', data: formData.birth_date }));
                await dispatch(updateResumeKey({ key: 'only_year', data: formData.only_year }));
                await dispatch(updateResumeKey({ key: 'city', data: formData.city }));
                await dispatch(
                    updateResumeKey({
                        key: 'remote_is_available',
                        data: formData.remote_is_available,
                    })
                );

                // Только после успешного обновления пользователя создаём/обновляем резюме
                let res;
                if (formData.id !== null) {
                    res = await dispatch(
                        patchResume({
                            id_resume: formData.id,
                            data: fetchResumeData,
                            photo: formData.photoFile,
                        })
                    );
                } else {
                    res = await dispatch(
                        postResume({
                            data: fetchResumeData,
                            photo: formData.photoFile,
                        })
                    );
                }
                if (res?.error) {
                    setRequestError(true);
                    setIsSubmitting(false);
                    return false;
                }
            } catch (error) {
                // ok = false;
                setErrors((prev) => [
                    ...prev.filter((e) => e.id !== 'phone'),
                    { id: 'phone', text: error.user?.phone[0] || error.phone || 'Ошибка сервера' },
                ]);
                setRequestError(true);
                setIsSubmitting(false);
                return false;
            }
        }
        setIsSubmitting(false);
        return ok;
    };

    const handleBack = async (e) => {
        if (e && e.preventDefault) {
            e.preventDefault();
        }

        if (formData.id && formData.photoFile) {
            try {
                await dispatch(
                    patchResume({
                        id_resume: formData.id,
                        photo: formData.photoFile,
                        data: { publish: 1 },
                    })
                );
            } catch (error) {
                console.error('Ошибка при сохранении фото:', error);
            }
        }

        const normalizedTel = normalizeTelForSubmit(formData.phone);
        const accountData = {
            first_name: formData.first_name,
            last_name: formData.last_name,
            user: { email: formData.email, phone: normalizedTel },
        };
        dispatch(updateResumeKey({ key: 'first_name', data: formData.first_name }));
        dispatch(updateResumeKey({ key: 'last_name', data: formData.last_name }));
        dispatch(updateResumeKey({ key: 'phone', data: normalizedTel }));
        dispatch(updateResumeKey({ key: 'email', data: formData.email }));
        dispatch(updateResumeKey({ key: 'photo', data: formData.photoPreview }));
        dispatch(updateResumeKey({ key: 'sex', data: formData.sex }));
        dispatch(updateResumeKey({ key: 'birth_date', data: formData.birth_date }));
        dispatch(updateResumeKey({ key: 'only_year', data: formData.only_year }));
        dispatch(updateResumeKey({ key: 'city', data: formData.city }));
        dispatch(
            updateResumeKey({
                key: 'remote_is_available',
                data: formData.remote_is_available,
            })
        );
        dispatch(
            updateAccountUser({
                user: 'applicant',
                data: accountData,
            })
        );
        return true;
    };

    return (
        <div className={styles.form__page2}>
            <div className={styles.box}>
                <div className={styles.imgwrap}>
                    <FormAvatar
                        id="ResumePhoto"
                        nameFile="ResumePhoto"
                        accept=".jpg, .jpeg, .png, .bmp"
                        onImageChange={handleAvatarChange}
                        storeImage={formData.photoPreview}
                    />
                </div>
                <div className={styles.formbox}>
                    {/* обертка для добавления ошибки после элемента */}
                    <div className={styles.inputWrapper}>
                        {/* обертка для добавления ошибки после элемента */}
                        <FormInput
                            id="first_name"
                            label="Имя"
                            type="text"
                            inputName="first_name"
                            // добавить и изменить для реакции на изменения FormInput (между этими комментариями)
                            value={formData.first_name}
                            onChange={handleInputChange}
                            // className={getErrorClass('first_name')}
                            className={getErrorClass('first_name')}
                            // добавить и изменить для реакции на изменения FormInput (между этими комментариями)
                        />
                        {/* обертка для добавления ошибки после элемента */}
                        {errors.find((error) => error.id === 'first_name') && (
                            <ErrorMessage
                                text={errors.find((error) => error.id === 'first_name').text}
                            />
                        )}
                    </div>
                    {/* обертка для добавления ошибки после элемента */}
                    <div className={styles.inputWrapper}>
                        <FormInput
                            id="last_name"
                            label="Фамилия"
                            type="text"
                            inputName="last_name"
                            value={formData.last_name}
                            onChange={handleInputChange}
                            className={getErrorClass('last_name')}
                        />
                        {errors.find((error) => error.id === 'last_name') && (
                            <ErrorMessage
                                text={errors.find((error) => error.id === 'last_name').text}
                            />
                        )}
                    </div>
                    <div className={styles.inputWrapper}>
                        <FormRadioButton
                            label="Пол"
                            labelFirst="Женский"
                            labelSecond="Мужской"
                            valueFirst="FEMALE"
                            valueSecond="MALE"
                            nameRadio="sex"
                            idFirst="FEMALE"
                            idSecond="MALE"
                            // добавить и изменить для реакции на изменения FormRadioButton (между этими комментариями)
                            selectedValue={formData.sex}
                            onChange={(value) => handleRadioChange('sex', value)}
                            // добавить и изменить для реакции на изменения FormRadioButton (между этими комментариями)
                        />
                        {errors.find((error) => error.id === 'sex') && (
                            <ErrorMessage text={errors.find((error) => error.id === 'sex').text} />
                        )}
                    </div>
                    <div className={styles.group}>
                        <div className={styles.inputWrapper}>
                            <FormDate
                                label="Дата рождения"
                                // className={getErrorClass('date')}
                                selectedValue={formData.birth_date}
                                errorDate={errorDate}
                                onChange={handleDateChange}
                            />
                            {errors.find((error) => error.id === 'date') && (
                                <ErrorMessage
                                    text={errors.find((error) => error.id === 'date').text}
                                />
                            )}
                        </div>
                        <FormCheckbox
                            array={['Показывать только год рождения']}
                            nameCheckbox="only_year"
                            id="only_year"
                            // добавить и изменить для реакции на изменения FormCheckbox (между этими комментариями)
                            selectedValues={checkboxValue.only_year}
                            onChange={(value) => handleCheckboxChange('only_year', value)}
                            className={getErrorClass('only_year')}
                            // добавить и изменить для реакции на изменения FormCheckbox (между этими комментариями)
                        />
                    </div>
                    <div className={styles.group}>
                        <div className={styles.inputWrapper}>
                            <FormInput
                                id="city"
                                label="Город"
                                type="text"
                                inputName="city"
                                value={formData.remote_is_available ? null : formData.city}
                                onChange={handleInputChange}
                                className={getErrorClass('city')}
                                disabled={formData.remote_is_available}
                            />
                            {errors.find((error) => error.id === 'city') && (
                                <ErrorMessage
                                    text={errors.find((error) => error.id === 'city').text}
                                />
                            )}
                        </div>
                        <FormCheckbox
                            array={['Можно удалённо']}
                            nameCheckbox="remote_is_available"
                            id="remote_is_available"
                            selectedValues={checkboxValue.remote_is_available}
                            onChange={(value) => handleCheckboxChange('remote_is_available', value)}
                            className={getErrorClass('remote_is_available')}
                        />
                    </div>
                    <div className={styles.inputWrapper}>
                        <FormInput
                            id="email"
                            label="Email"
                            type="email"
                            inputName="email"
                            placeholder="example@gmail.com"
                            value={formData.email ? toUnicode(formData.email) : ''}
                            onChange={handleInputChange}
                            className={getErrorClass('email')}
                        />
                        {errors.find((error) => error.id === 'email') && (
                            <ErrorMessage
                                text={errors.find((error) => error.id === 'email').text}
                            />
                        )}
                    </div>
                    <div className={styles.inputWrapper}>
                        <FormInput
                            id="tel"
                            label="Номер телефона"
                            type="tel"
                            inputName="phone"
                            placeholder="+7 (777) 777 77 77"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={getErrorClass('phone')}
                        />
                        {errors.find((error) => error.id === 'phone') && (
                            <ErrorMessage
                                text={errors.find((error) => error.id === 'phone').text}
                            />
                        )}
                    </div>
                </div>
            </div>
            <FormButton
                // добавить вызов функции проверки и записи
                onClickNext={handleNext}
                onClickBack={handleBack}
                disabled={isSubmitting || requestError || errors.length > 0}
            />
        </div>
    );
};

export default MainInfo;
