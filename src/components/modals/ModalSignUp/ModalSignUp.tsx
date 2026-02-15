'use client';

import {
    linkHrefCreateResume,
    linkHrefCreateVacancy,
    linkHrefResumes,
    linkHrefVacancies,
} from '@/Links';
import { toUnicode } from 'punycode/';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import FormOtp from '@/components/UI/Form/FormOtp/FormOtp';
import FormPassword from '@/components/UI/Form/FormPassword/FormPassword';
import FormRadio from '@/components/UI/Form/FormRadio/FormRadio';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import {
    errorChoice,
    errorEmailFormat,
    errorEmpty,
    errorInnFormat,
    errorMaxSymbols,
    errorMinSymbols,
    errorSymbol,
    errorSymbolinCompanyName,
} from '@/error';
import { regexEmail, regexLetterNumberInCompanyName, regexNameSurname, regexText } from '@/regex';
import {
    getNextStepData,
    postApplicantData,
    postAutorizationData,
    postEmployerData,
    postResendEmailData,
    postVerifyData,
    updateRegistrationData,
    clearResponseErrors,
} from '@/store/API/autorizationAndRegistrationSlice';
import { disableAutorization, switchToAutorization } from '@/store/authorizationSlice';
import { hideModalSign, showModalLog } from '@/store/modalSlice';
import { switchToApplicant, switchToEmployer } from '@/store/modeSlice';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import usePreventScroll from '../../../hooks/usePreventScroll';
import styles from './ModalSignUp.module.scss';
import { getApplicantData, getEmployerData } from '@/store/API/accountUserSlice';
import { useRouter } from 'next/navigation';
import { useUserId } from '@/hooks/useUserId';
import { normalizeFormText } from '@/utils/normalizeFormText';
import { CloseButton } from '@/components/UI/CloseButton/CloseButton';
import Cookies from 'js-cookie';

const defaultPageState = {
    mode: true,
    step1: false,
    applicant: false,
    employer: false,
    step2: false,
    verified: false,
};

const safeParse = (value, defaultValue) => {
    try {
        return value ? { ...defaultValue, ...JSON.parse(value) } : defaultValue;
    } catch (error) {
        console.error('Error parsing JSON:', error);
        return defaultValue;
    }
};

const ModalSignUp = ({ open }) => {
    const router = useRouter();
    const { isMobile } = useResponsiveLayout();
    usePreventScroll(open);
    // данные для обновления стора
    const dispatch = useDispatch();
    const storeData = useSelector(
        ({ autorizationAndRegistration }) => autorizationAndRegistration.registrationData
    );
    const responseErrors = useSelector(
        ({ autorizationAndRegistration }) => autorizationAndRegistration.responseErrors
    );

    // ошибки пароля
    const [passwordErrors, setPasswordErrors] = useState([]);
    //ошибки форм
    const [errors, setErrors] = useState([]);
    // ошибка верификации
    const [errorOtp, setErrorOtp] = useState(false);
    // отслеживает состояние страниц окна
    const [showedPage, setShowedPage] = useState(
        typeof window === 'undefined'
            ? defaultPageState
            : safeParse(sessionStorage.getItem('modalCurrentState'), defaultPageState)
    );

    const hasMounted = useRef(false);
    // данные формы
    const [formData, setFormData] = useState({
        mode: storeData.mode.mode || null,
    });

    // счетчик времени для шага 2
    const [disabled, setDisabled] = useState(false);
    const [sendMoreTime, setSendMoreTime] = useState('Отправить снова');
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false);

    const timerRef = useRef(false);

    useEffect(() => {
        if (!open) return;
        dispatch(
            updateRegistrationData({
                nameKey: 'verify',
                data: {
                    email: null,
                    otp: null,
                },
            })
        );
        dispatch(
            updateRegistrationData({
                nameKey: 'verified',
                data: '',
            })
        );
        dispatch(clearResponseErrors());
        setErrors([]);
        setErrorOtp(false);
        setPasswordErrors([]);
    }, [open, dispatch]);

    useEffect(() => {
        if (!hasMounted.current) {
            hasMounted.current = true;
            return;
        }
        if (!open) return;
        sessionStorage.setItem('modalCurrentState', JSON.stringify(showedPage));
    }, [showedPage, open]);

    useEffect(() => {
        if (!isActive) return;

        const timer = setInterval(() => {
            setSeconds((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setIsActive(false);
                    setSendMoreTime('Отправить снова');
                    setDisabled(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isActive]);

    useEffect(() => {
        if (seconds > 0) {
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;
            setSendMoreTime(
                `Отправить снова через ${minutes
                    .toString()
                    .padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
            );
        }
    }, [seconds]);

    // Загрузка localStorage
    useEffect(() => {
        try {
            const storedFields = localStorage.getItem('sentFields');
            const storedEmail = localStorage.getItem('prevEmail');
            const storedTux = localStorage.getItem('prevTuxNumber');

            if (storedFields) {
                setSentFields(JSON.parse(storedFields));
            }

            if (storedEmail) {
                setPrevEmail(storedEmail);
            }

            if (storedTux) {
                setPrevTuxNumber(storedTux);
            }
        } catch (error) {
            console.error('Ошибка при чтении из localStorage:', error);
        }
    }, []);

    useEffect(() => {
        if (showedPage.step1 || showedPage.step2) {
            const savedData = sessionStorage.getItem('signupData');
            if (savedData) {
                setFormData((prev) => ({ ...prev, ...JSON.parse(savedData) }));
            }
        }
    }, [showedPage.step1, showedPage.step2]);

    // отслеживает ввод 4-хзначного верификационного кода
    useEffect(() => {
        if (formData.otp && formData.otp.length === 4) {
            dispatch(
                updateRegistrationData({
                    nameKey: 'verify',
                    data: formData,
                })
            );
        }
    }, [formData]);

    const [sentFields, setSentFields] = useState({
        tux_number: false,
        email: false,
    });
    const [prevEmail, setPrevEmail] = useState('');
    const [prevTuxNumber, setPrevTuxNumber] = useState('');

    const onClickNext = (e) => {
        e.preventDefault();

        if (showedPage.mode) {
            if (validateForm()) {
                setShowedPage((prev) => ({
                    ...prev,
                    mode: false,
                    step1: true,
                }));
                dispatch(
                    updateRegistrationData({
                        nameKey: 'mode',
                        data: formData,
                    })
                );
                if (showedPage.applicant) {
                    setFormData({
                        email: storeData.applicant.email || null,
                        first_name: storeData.applicant.first_name || null,
                        last_name: storeData.applicant.last_name || null,
                        password: storeData.applicant.password || null,
                    });
                }
                if (showedPage.employer) {
                    setFormData({
                        email: storeData.employer.email || null,
                        company_name: storeData.employer.company_name || null,
                        tux_number: storeData.employer.tux_number || null,
                        password: storeData.employer.password || null,
                    });
                }
            }
        }

        if (showedPage.step1) {
            if (validateForm()) {
                const normalizedData = normalizeFormText(formData);
                showedPage.applicant
                    ? dispatch(
                          updateRegistrationData({
                              nameKey: 'applicant',
                              data: normalizedData,
                          })
                      )
                    : dispatch(
                          updateRegistrationData({
                              nameKey: 'employer',
                              data: normalizedData,
                          })
                      );

                let postDataPromise;
                dispatch(getNextStepData(formData.email)).then(async (res) => {
                    const payload = res.payload;
                    if (!payload) return;
                    const nextStep = payload.next_step;
                    if (nextStep === 'REGISTER') {
                        if (showedPage.applicant) {
                            postDataPromise = dispatch(postApplicantData(normalizedData));
                        } else {
                            // Получаем данные из localStorage (если они есть)
                            const storedEmail = localStorage.getItem('prevEmail');
                            const storedTux = localStorage.getItem('prevTuxNumber');
                            const tuxChanged = formData.tux_number !== storedTux;
                            const emailChanged = formData.email !== storedEmail;
                            const shouldSend = tuxChanged || emailChanged;

                            if (shouldSend) {
                                postDataPromise = dispatch(postEmployerData(normalizedData)).then(
                                    (response) => {
                                        if (!response.error) {
                                            setPrevTuxNumber(formData.tux_number);
                                            setPrevEmail(formData.email);

                                            localStorage.setItem('prevEmail', formData.email);
                                            localStorage.setItem(
                                                'prevTuxNumber',
                                                formData.tux_number
                                            );
                                        }
                                        return response;
                                    }
                                );
                            } else {
                                postDataPromise = Promise.resolve({ error: false });
                            }
                        }

                        postDataPromise
                            .then((response) => {
                                if (!response.error) {
                                    setShowedPage((prev) => ({
                                        ...prev,
                                        step1: false,
                                        step2: true,
                                    }));
                                    if (formData) {
                                        sessionStorage.setItem(
                                            'signupData',
                                            JSON.stringify(formData)
                                        );
                                    }
                                    startTimer();

                                    const updatedSent = {
                                        tux_number: true,
                                        email: true,
                                    };
                                    setSentFields(updatedSent);

                                    localStorage.setItem('sentFields', JSON.stringify(updatedSent));
                                    setErrors([]);
                                }
                            })
                            .catch((error) => {
                                const errorMessage = error.message || 'An error occurred';
                                setErrors((prev) => [
                                    ...prev,
                                    {
                                        id: 'email',
                                        text: errorMessage,
                                    },
                                    {
                                        id: 'tux_number',
                                        text: errorMessage,
                                    },
                                ]);
                            });
                    } else if (nextStep === 'VERIFY_OTP') {
                        const hasValidOTP = !!payload.has_valid_otp;
                        const timeTillNextOTP = Number(payload?.resend_available_in ?? 0);
                        setShowedPage((prev) => ({ ...prev, step1: false, step2: true }));
                        sessionStorage.setItem('signupData', JSON.stringify(formData));
                        setErrors([]);

                        if (hasValidOTP) {
                            if (timeTillNextOTP > 0) {
                                timerRef.current = true;
                                setDisabled(true);
                                setIsActive(true);
                                setSeconds(timeTillNextOTP);
                            } else {
                                timerRef.current = false;
                                setIsActive(false);
                                setSeconds(0);
                                setDisabled(false);
                                setSendMoreTime('Отправить снова');
                            }
                            return;
                        }

                        if (!hasValidOTP) {
                            if (timeTillNextOTP <= 0) {
                                try {
                                    await dispatch(postResendEmailData(formData.email)).unwrap();
                                    startTimer();
                                } catch {
                                    startTimer();
                                }
                            } else {
                                startTimer();
                            }
                        }
                    } else if (nextStep === 'LOGIN') {
                        setErrors((prev) => [
                            ...prev.filter((e) => e.id !== 'email'),
                            { id: 'email', text: 'Пользователь с таким email уже существует.' },
                        ]);
                    } else {
                        console.log('Something went wrong with next step determination');
                    }
                });
            }
        }
    };

    useEffect(() => {
        console.log('responseErrors before:', responseErrors);
        if (!responseErrors) return;
        console.log('responseErrors:', responseErrors);
        const rawErrors = Array.isArray(responseErrors) ? responseErrors[0] : responseErrors;

        if (!rawErrors || typeof rawErrors !== 'object') return;

        const newErrorsArray = [];
        Object.entries(rawErrors).forEach(([key, value]) => {
            const errorText = Array.isArray(value) ? value.join(', ') : String(value);
            newErrorsArray.push({ id: key, text: errorText });
        });

        setErrors(newErrorsArray);
    }, [responseErrors]);

    //!для проверки кода и авторизации
    useEffect(() => {
        setErrorOtp(false);
        if (storeData.verify.otp !== null) {
            if (storeData.verify.otp.length === 4) {
                dispatch(postVerifyData(formData));
            }
        }
    }, [storeData.verify.otp]);

    useEffect(() => {
        if (storeData.verified) {
            setShowedPage((prev) => ({
                ...prev,
                step2: false,
                verified: true,
            }));
            sessionStorage.removeItem('signupData');
            sessionStorage.removeItem('modalCurrentState');
            setErrorOtp(false);
        }
    }, [storeData.verified]);

    useEffect(() => {
        setErrorOtp(false);
        if (storeData.verify.otp !== null) {
            if (storeData.verify.otp.length === 4) {
                if (
                    responseErrors &&
                    responseErrors.length > 0 &&
                    storeData.verify.otp.length > 3
                ) {
                    setErrorOtp(true);
                    dispatch(disableAutorization());
                }
            }
        }
    }, [responseErrors]);

    useEffect(() => {
        if (storeData.verified) {
            const postAuthorization = showedPage.applicant
                ? dispatch(
                      postAutorizationData({
                          email: storeData.applicant.email,
                          password: storeData.applicant.password,
                      })
                  )
                : dispatch(
                      postAutorizationData({
                          email: storeData.employer.email,
                          password: storeData.employer.password,
                      })
                  );
            postAuthorization
                .then((response) => {
                    if (!response.error) {
                        dispatch(switchToAutorization());
                        setErrors([]);
                        setPasswordErrors([]);
                        setErrorOtp(false);

                        if (showedPage.applicant) {
                            dispatch(getApplicantData(useUserId('access_token')));

                            Cookies.set('user_mode', 'applicant', {
                                expires: 7,
                                secure: true,
                                sameSite: 'strict',
                            });
                            dispatch(switchToApplicant());
                        } else {
                            dispatch(getEmployerData(useUserId('access_token')));

                            Cookies.set('user_mode', 'employer', {
                                expires: 7,
                                secure: true,
                                sameSite: 'strict',
                            });
                            dispatch(switchToEmployer());
                        }
                        sessionStorage.removeItem('modalCurrentState');
                        sessionStorage.removeItem('signupData');
                        localStorage.removeItem('sentFields');
                        localStorage.removeItem('prevEmail');
                        localStorage.removeItem('prevTuxNumber');
                    } else {
                        console.log('Response has error:', response.error);
                    }
                })
                .catch((error) => {
                    console.log('Ошибка авторизации:', error);
                });
        }
    }, [storeData.verified, showedPage.applicant, dispatch]);

    // Функции-обработчики
    const startTimer = (initial = 60) => {
        setSeconds(initial);
        setDisabled(true);
        setIsActive(true);
        timerRef.current = true;
    };

    useEffect(() => {
        if (showedPage.step2 && !timerRef.current && seconds === 0) {
            const localRawData = sessionStorage.getItem('signupData');
            const localParsedData = localRawData ? JSON.parse(localRawData) : null;
            if (localParsedData && localParsedData.email) {
                dispatch(getNextStepData(localParsedData.email)).then(async (res) => {
                    const payload = res.payload;
                    const hasValidOTP = !!payload.has_valid_otp;
                    const timeTillNextOTP = Number(payload?.resend_available_in ?? 0);

                    if (hasValidOTP) {
                        if (timeTillNextOTP > 0) {
                            timerRef.current = true;
                            setDisabled(true);
                            setIsActive(true);
                            setSeconds(timeTillNextOTP);
                        } else {
                            timerRef.current = false;
                            setIsActive(false);
                            setSeconds(0);
                            setDisabled(false);
                            setSendMoreTime('Отправить снова');
                        }
                        return;
                    }

                    if (!hasValidOTP) {
                        if (timeTillNextOTP <= 0) {
                            try {
                                await dispatch(postResendEmailData(localParsedData.email)).unwrap();
                                startTimer();
                            } catch {
                                startTimer();
                            }
                        } else {
                            startTimer();
                        }
                    }
                });
            } else {
                startTimer();
            }
        }
        if (!showedPage.step2) {
            timerRef.current = false;
            setIsActive(false);
            setSeconds(0);
            setDisabled(false);
            setSendMoreTime('Отправить снова');
        }
    }, [showedPage.step2, seconds]);

    const handleResend = () => {
        if (!disabled) {
            startTimer();
            dispatch(postResendEmailData(formData.email));
        }
    };

    // данные для первого окна
    const modes = ['Я ищу работу', 'Я ищу сотрудников'];

    //изменение радиокнопки
    const handleRadioChange = (response) => {
        const value = response.target.value;

        setShowedPage((prev) => ({
            ...prev,
            applicant: value === 'Я ищу работу',
            employer: value === 'Я ищу сотрудников',
        }));

        setFormData((prevFormData) => ({
            ...prevFormData,
            mode: value,
        }));

        setErrors([]);
    };

    // изменение полей
    const handleInputChange = (e) => {
        let { name, value } = e.target;
        const updatedErrors = errors.filter((error) => error.id !== name);
        setErrors(updatedErrors);

        setErrorOtp(false);

        setFormData((prevFormData) => {
            const updatedData = {
                ...prevFormData,
                [name]: value,
            };
            // Сохраняем обновлённые данные в sessionStorage, если находимся на шаге 1
            if (showedPage.step1) {
                sessionStorage.setItem('signupData', JSON.stringify(updatedData));
            }
            return updatedData;
        });
    };

    // npm i punycode
    function hasDoubleDashErrorWhenPunycodeInTarget(normalizedMail) {
        if (typeof normalizedMail !== 'string') return false;

        const [local = '', domainAscii = ''] = normalizedMail?.split('@');

        const ddLocal = local.includes('--');
        const ddAscii = domainAscii.includes('--');

        // 0) если нигде нет `--` — точно ок
        if (!ddLocal && !ddAscii) return false;

        // 1) локаль — всегда ошибка (пользователь набрал сам)
        if (ddLocal) return true;

        // 2) домен: декодируем каждую метку punycode обратно в Unicode
        const unicodeDomain = domainAscii
            .split('.')
            .map((label) => (label.startsWith('xn--') ? toUnicode(label) : label))
            .join('.');

        const ddUnicode = unicodeDomain.includes('--');

        // 2a) Если в Unicode-домене есть `--` → пользователь действительно набрал двойной дефис (в кириллице) → ошибка
        if (ddUnicode) return true;

        // 2b) Иначе (в ASCII были `--`, но в Unicode их нет) → это служебные дефисы punycode → не ошибка
        return false;
    }

    function hasCyrilicCharacter(normalizedMail) {
        if (typeof normalizedMail !== 'string') return false;

        const [local = '', domain = ''] = normalizedMail.split('@');

        // Проверяем кириллические символы в local части
        const cyrillicRegex = /[а-яё]/i;
        if (cyrillicRegex.test(local)) {
            return true;
        }

        // Проверяем punycode в domain части
        return domain.includes('xn--');
    }

    //валидация формы
    const validateForm = () => {
        const normalizedData = normalizeFormText(formData);
        let newErrors = [];
        if (showedPage.mode) {
            if (normalizedData.mode === null) {
                newErrors.push({
                    id: 'mode',
                    text: errorChoice,
                });
            }
        }
        if (showedPage.step1) {
            if (normalizedData.password == null || normalizedData.password.trim() === '') {
                newErrors.push({
                    id: 'password',
                    text: errorEmpty,
                });
            } else if (passwordErrors.length > 0) {
                newErrors.push({
                    id: 'password',
                    text: passwordErrors,
                });
            }

            // Собираем все ошибки email в массив
            const emailErrors = [];

            if (normalizedData.email === null) {
                emailErrors.push(errorEmpty);
            } else if (normalizedData.email.trim() === '') {
                emailErrors.push(errorEmpty);
            }

            if (
                normalizedData.email &&
                hasDoubleDashErrorWhenPunycodeInTarget(normalizedData.email)
            ) {
                emailErrors.push(errorSymbol + ': подряд два дефиса');
            }

            if (normalizedData.email && hasCyrilicCharacter(normalizedData.email)) {
                emailErrors.push(
                    'Это поле не поддерживает кириллические символы. Введите данные латиницей.'
                );
            }

            if (
                normalizedData.email &&
                (normalizedData.email.includes('——') || normalizedData.email.includes('––'))
            ) {
                emailErrors.push(errorSymbol + ': подряд два тире');
            }

            if (normalizedData.email && normalizedData.email.includes('..')) {
                emailErrors.push(errorSymbol + ': подряд две точки');
            }

            if (normalizedData.email && normalizedData.email.includes('__')) {
                emailErrors.push(errorSymbol + ': подряд два __');
            }

            if (normalizedData.email && !regexEmail.test(normalizedData.email)) {
                emailErrors.push(errorEmailFormat);
            }

            if (normalizedData.email && normalizedData.email.length < 6) {
                emailErrors.push(errorMinSymbols(6));
            }

            if (normalizedData.email && normalizedData.email.length > 254) {
                emailErrors.push(errorMaxSymbols(254));
            }

            // Добавляем все ошибки email в newErrors
            if (emailErrors.length > 0) {
                newErrors.push({
                    id: 'email',
                    text: emailErrors,
                });
            }
            if (showedPage.applicant) {
                if (normalizedData.first_name === null) {
                    newErrors.push({
                        id: 'first_name',
                        text: errorEmpty,
                    });
                } else if (normalizedData.first_name.trim() === '') {
                    newErrors.push({
                        id: 'first_name',
                        text: errorEmpty,
                    });
                } else if (
                    !regexNameSurname.test(normalizedData.first_name) ||
                    !regexText.test(normalizedData.first_name)
                ) {
                    newErrors.push({
                        id: 'first_name',
                        text: errorSymbol,
                        // text: 'Некорректное значение в поле',
                    });
                } else if (
                    normalizedData.first_name.startsWith('-') ||
                    normalizedData.first_name.endsWith('-')
                ) {
                    newErrors.push({
                        id: 'first_name',
                        text: errorSymbol + ': дефис вначале или конце строки',
                    });
                } else if (normalizedData.first_name.length > 30) {
                    newErrors.push({
                        id: 'first_name',
                        text: errorMaxSymbols(30),
                    });
                }
                // проверка поле Фамилия
                if (normalizedData.last_name === null) {
                    newErrors.push({
                        id: 'last_name',
                        text: errorEmpty,
                    });
                } else if (normalizedData.last_name.trim() === '') {
                    newErrors.push({
                        id: 'last_name',
                        text: errorEmpty,
                    });
                } else if (
                    normalizedData.last_name.startsWith('-') ||
                    normalizedData.last_name.endsWith('-')
                ) {
                    newErrors.push({
                        id: 'last_name',
                        text: errorSymbol + ': дефис в начале или конце',
                    });
                } else if (
                    !regexNameSurname.test(normalizedData.last_name) ||
                    !regexText.test(normalizedData.last_name)
                ) {
                    newErrors.push({
                        id: 'last_name',

                        text: errorSymbol,
                    });
                } else if (normalizedData.last_name.length > 30) {
                    newErrors.push({
                        id: 'last_name',
                        text: errorMaxSymbols(30),
                    });
                }
            }
            if (showedPage.employer) {
                if (
                    normalizedData.company_name === null ||
                    normalizedData.company_name.trim() === ''
                ) {
                    newErrors.push({
                        id: 'company_name',
                        text: errorEmpty,
                    });
                } else if (
                    normalizedData.company_name.startsWith('-') ||
                    normalizedData.company_name.endsWith('-') ||
                    normalizedData.company_name.startsWith('—') ||
                    normalizedData.company_name.endsWith('—')
                ) {
                    newErrors.push({
                        id: 'company_name',
                        text: errorSymbol + ': дефис вначале или конце строки',
                    });
                } else if (!regexLetterNumberInCompanyName.test(normalizedData.company_name)) {
                    newErrors.push({
                        id: 'company_name',
                        text: errorSymbolinCompanyName,
                    });
                } else if (normalizedData.company_name.length > 100) {
                    newErrors.push({
                        id: 'company_name',
                        text: errorMaxSymbols(100),
                    });
                }
                if (normalizedData.tux_number === null) {
                    newErrors.push({
                        id: 'tux_number',
                        text: errorEmpty,
                    });
                } else if (normalizedData.tux_number.length < 10) {
                    newErrors.push({
                        id: 'tux_number',
                        text: errorMinSymbols(10),
                    });
                } else if (normalizedData.tux_number.length > 12) {
                    newErrors.push({
                        id: 'tux_number',
                        text: errorMaxSymbols(12),
                    });
                } else if (
                    normalizedData.tux_number.length !== 10 &&
                    normalizedData.tux_number.length !== 12
                ) {
                    newErrors.push({
                        id: 'tux_number',
                        text: errorInnFormat,
                    });
                }
            }
        }

        setErrors(newErrors);
        return newErrors.length === 0;
    };

    // добавление класса при ошибке
    const getErrorClass = (fieldId) => {
        return errors.some((error) => error.id === fieldId) ? styles.errorInput : '';
    };

    // Обработчик создания резюме
    const handleCreateResume = useCallback(() => {
        sessionStorage.removeItem('modalCurrentState');
        sessionStorage.removeItem('signupData');
        dispatch(hideModalSign());
        setFormData({ mode: storeData.mode.mode || null });
        setShowedPage((prev) => ({
            ...prev,
            mode: true,
            verified: false,
        }));

        setTimeout(() => {
            router.push(linkHrefCreateResume);
        }, 0);
    }, [dispatch, router, storeData.mode.mode]);

    // Обработчик создания вакансии
    const handleCreateVacancy = useCallback(() => {
        sessionStorage.removeItem('modalCurrentState');
        sessionStorage.removeItem('signupData');
        dispatch(hideModalSign());
        setFormData({ mode: storeData.mode.mode || null });
        setShowedPage((prev) => ({
            ...prev,
            mode: true,
            verified: false,
        }));

        setTimeout(() => {
            router.push(linkHrefCreateVacancy);
        }, 0);
    }, [dispatch, router, storeData.mode.mode]);

    // Обработка закрытия модалки на первой странице

    const handleCloseModal = useCallback(
        (e) => {
            e.preventDefault();

            dispatch(hideModalSign());
            sessionStorage.removeItem('modalCurrentState');
            sessionStorage.removeItem('signupData');

            const isApplicantMode = formData.mode === 'Я ищу работу' || showedPage.applicant;

            setTimeout(() => {
                if (isApplicantMode) {
                    router.push(linkHrefVacancies);
                } else {
                    router.push(linkHrefResumes);
                }
            }, 0);
        },
        [dispatch, router, formData.mode, showedPage.applicant]
    );
    if (!open) return null;
    return (
        <div className={styles.modal_overlay}>
            <div
                className={`${styles.modal_info}
        ${showedPage.step1 && styles.modalData}
        ${showedPage.step2 && styles.modalVerify}
        ${showedPage.verified && isMobile && styles.verifiedModal}
        `}
            >
                {showedPage.mode && (
                    <>
                        <div className={styles.modal_header}>
                            <button className={styles.modal_backimgwrap} onClick={handleCloseModal}>
                                <img
                                    className={styles.modal_backimg}
                                    src={
                                        isMobile
                                            ? '/images/modals/back-mobile.svg'
                                            : '/images/modals/back.svg'
                                    }
                                    alt="Back"
                                />
                            </button>
                            <h2 className={styles.modal_title}>Регистрация</h2>
                            <div className={styles.close_modal_button}>
                                <CloseButton onClick={handleCloseModal} />
                            </div>
                        </div>
                        <div className={styles.modal_wrap}>
                            <form className={styles.modal_content}>
                                <div className={styles.inputWrapper}>
                                    {modes.map((item, index) => (
                                        <FormRadio
                                            key={index}
                                            forModalSign={true}
                                            label={item}
                                            idRadio={`mode-${index}`}
                                            nameRadio={'mode'}
                                            selectedValue={formData.mode}
                                            value={item}
                                            onChange={(e) => handleRadioChange(e)}
                                        />
                                    ))}
                                    {errors.find((error) => error.id === 'mode') && (
                                        <ErrorMessage
                                            biggerText={true}
                                            text={errors.find((error) => error.id === 'mode').text}
                                        />
                                    )}
                                </div>
                                <button
                                    className={`${styles.btn} ${styles.top}`}
                                    onClick={onClickNext}
                                >
                                    Продолжить
                                </button>
                            </form>
                        </div>
                    </>
                )}
                {showedPage.step1 && (
                    <>
                        <div className={styles.modal_header_wrap}>
                            <div className={styles.modal_header}>
                                <button
                                    className={styles.modal_backimgwrap}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setShowedPage((prev) => ({
                                            ...prev,
                                            mode: true,
                                            step1: false,
                                        }));
                                        setFormData({ mode: storeData.mode.mode || null });
                                        setPrevEmail('');

                                        showedPage.applicant
                                            ? dispatch(
                                                  updateRegistrationData({
                                                      nameKey: 'applicant',
                                                      data: formData,
                                                  })
                                              )
                                            : dispatch(
                                                  updateRegistrationData({
                                                      nameKey: 'employer',
                                                      data: formData,
                                                  })
                                              );
                                    }}
                                >
                                    <img
                                        className={styles.modal_backimg}
                                        src={
                                            isMobile
                                                ? '/images/modals/back-mobile.svg'
                                                : '/images/modals/back.svg'
                                        }
                                        alt="Back"
                                    />
                                </button>
                                <h2 className={styles.modal_title}>Регистрация</h2>
                                <div className={styles.close_modal_button}>
                                    <CloseButton onClick={handleCloseModal} />
                                </div>
                            </div>
                            <div className={styles.modal_step}>Шаг 1 из 2</div>
                        </div>

                        <div className={styles.modal_wrap}>
                            <form className={styles.modal_content}>
                                {showedPage.applicant && (
                                    <div className={styles.inputWrapper}>
                                        <FormInput
                                            id="first_name"
                                            label="Имя"
                                            type="text"
                                            inputName="first_name"
                                            forModalSign={true}
                                            value={formData.first_name}
                                            onChange={handleInputChange}
                                            className={getErrorClass('first_name')}
                                        />
                                        {errors.find((error) => error.id === 'first_name') && (
                                            <ErrorMessage
                                                biggerText={true}
                                                text={
                                                    errors.find(
                                                        (error) => error.id === 'first_name'
                                                    ).text
                                                }
                                            />
                                        )}
                                    </div>
                                )}
                                {showedPage.applicant && (
                                    <div className={styles.inputWrapper}>
                                        <FormInput
                                            id="last_name"
                                            label="Фамилия"
                                            type="text"
                                            inputName="last_name"
                                            value={formData.last_name}
                                            onChange={handleInputChange}
                                            forModalSign={true}
                                            className={getErrorClass('last_name')}
                                        />
                                        {errors.find((error) => error.id === 'last_name') && (
                                            <ErrorMessage
                                                biggerText={true}
                                                text={
                                                    errors.find((error) => error.id === 'last_name')
                                                        .text
                                                }
                                            />
                                        )}
                                    </div>
                                )}
                                {showedPage.employer && (
                                    <div className={styles.inputWrapper}>
                                        <FormInput
                                            id="company_name"
                                            label="Название компании"
                                            type="text"
                                            inputName="company_name"
                                            value={formData.company_name}
                                            onChange={handleInputChange}
                                            forModalSign={true}
                                            className={getErrorClass('company_name')}
                                        />
                                        {errors.find((error) => error.id === 'company_name') && (
                                            <ErrorMessage
                                                biggerText={true}
                                                text={
                                                    errors.find(
                                                        (error) => error.id === 'company_name'
                                                    ).text
                                                }
                                            />
                                        )}
                                    </div>
                                )}
                                {showedPage.employer && (
                                    <div className={styles.inputWrapper}>
                                        <FormInput
                                            id="tux_number"
                                            label="ИНН компании"
                                            inputName="tux_number"
                                            value={formData.tux_number}
                                            onChange={handleInputChange}
                                            forModalSign={true}
                                            className={getErrorClass('tux_number')}
                                        />
                                        {errors.find((error) => error.id === 'tux_number') && (
                                            <ErrorMessage
                                                biggerText={true}
                                                text={
                                                    errors.find(
                                                        (error) => error.id === 'tux_number'
                                                    ).text
                                                }
                                            />
                                        )}
                                    </div>
                                )}
                                <div className={styles.inputWrapper}>
                                    <FormInput
                                        id="email"
                                        label="Email"
                                        type="email"
                                        inputName="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        forModalSign={true}
                                        className={getErrorClass('email')}
                                    />
                                    {errors.find((error) => error.id === 'email') && (
                                        <ErrorMessage
                                            biggerText={true}
                                            text={errors.find((error) => error.id === 'email').text}
                                        />
                                    )}
                                </div>
                                <div className={styles.inputWrapper}>
                                    <FormPassword
                                        forModalSign={true}
                                        label={'Пароль'}
                                        value={formData.password}
                                        inputName={'password'}
                                        onError={(errors) => setPasswordErrors(errors)}
                                        onChange={handleInputChange}
                                        className={getErrorClass('password')}
                                        biggerErrorText={true}
                                    />
                                    {errors.find(
                                        (error) =>
                                            error.id === 'password' &&
                                            error.text === 'Заполните поле'
                                    ) && <ErrorMessage biggerText={true} text={errorEmpty} />}
                                </div>
                                <div className={styles.btn_wrap}>
                                    <div className={styles.agree_block}>
                                        Нажимая Зарегистрироваться, Вы соглашаетесь
                                        <br /> c{' '}
                                        <a
                                            href="/agreement"
                                            className={`${styles.link} ${styles.underline} ${styles.smalltext} ${styles.linksbox}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {' '}
                                            Условиями
                                        </a>{' '}
                                        и{' '}
                                        <a
                                            href="/privacy"
                                            className={`${styles.link} ${styles.underline} ${styles.smalltext}  ${styles.linksbox}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Политикой конфиденциальности
                                        </a>
                                    </div>
                                    <button
                                        className={`${styles.btn} ${styles.top}`}
                                        onClick={onClickNext}
                                        // disabled={isLoading}
                                    >
                                        Зарегистрироваться
                                    </button>
                                </div>
                            </form>
                            <div className={styles.modal_actions}>
                                <div className={styles.text}>Есть аккаунт?</div>
                                <button
                                    className={`${styles.link} ${styles.underline} `}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        sessionStorage.removeItem('modalCurrentState');
                                        sessionStorage.removeItem('signupData');
                                        dispatch(hideModalSign());
                                        dispatch(showModalLog());
                                        setFormData({ mode: storeData.mode.mode || null });
                                        setShowedPage((prev) => ({
                                            ...prev,
                                            mode: true,
                                            verified: false,
                                            step1: false,
                                            step2: false,
                                        }));
                                    }}
                                >
                                    Войти
                                </button>
                            </div>{' '}
                        </div>
                    </>
                )}
                {showedPage.step2 && (
                    <>
                        <div className={styles.modal_header_wrap}>
                            <div className={styles.modal_header}>
                                <button
                                    className={styles.modal_backimgwrap}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setShowedPage((prev) => ({
                                            ...prev,
                                            step1: true,
                                            step2: false,
                                        }));

                                        // Восстанавливаем данные из sessionStorage (актуальные введённые данные)
                                        const savedData = sessionStorage.getItem('signupData');
                                        if (savedData) {
                                            setFormData(JSON.parse(savedData));
                                        } else {
                                            // Если нет данных в sessionStorage, берём из storeData
                                            if (showedPage.applicant) {
                                                setFormData({
                                                    email: storeData.applicant.email || null,
                                                    first_name:
                                                        storeData.applicant.first_name || null,
                                                    last_name:
                                                        storeData.applicant.last_name || null,
                                                    password: storeData.applicant.password || null,
                                                });
                                            }
                                            if (showedPage.employer) {
                                                setFormData({
                                                    email: storeData.employer.email || null,
                                                    company_name:
                                                        storeData.employer.company_name || null,
                                                    tux_number:
                                                        storeData.employer.tux_number || null,
                                                    password: storeData.employer.password || null,
                                                });
                                            }
                                        }
                                    }}
                                >
                                    <img
                                        className={styles.modal_backimg}
                                        src={
                                            isMobile
                                                ? '/images/modals/back-mobile.svg'
                                                : '/images/modals/back.svg'
                                        }
                                        alt="Back"
                                    />
                                </button>
                                <h2 className={styles.modal_title}>Регистрация</h2>
                                <div className={styles.close_modal_button}>
                                    <CloseButton onClick={handleCloseModal} />
                                </div>
                            </div>
                            <div className={styles.modal_step}>Шаг 2 из 2</div>
                        </div>
                        <div className={styles.modal_wrap}>
                            <form className={styles.modal_content}>
                                <div className={styles.otp_form_wrap}>
                                    <div className={styles.otp_form_title}>
                                        Подтвердите Ваш Email
                                    </div>
                                    <div className={styles.otp_form_text}>
                                        Введите код, отправленный на почту
                                    </div>
                                    <div className={styles.otp_form_email}>
                                        {formData.email ? toUnicode(formData.email) : ''}
                                    </div>
                                    <div className={styles.wrap_otp_input}>
                                        <FormOtp
                                            value={formData.otp}
                                            onChange={handleInputChange}
                                            inputName={'otp'}
                                            biggerErrorText={true}
                                        />
                                        {errorOtp && (
                                            <div className={styles.otp_error}>
                                                Проверьте правильность ввода или отправьте новый код
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className={styles.btn_wrap_step_two}>
                                    <button
                                        className={`${styles.link} ${styles.underline}`}
                                        disabled={disabled}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleResend();
                                        }}
                                    >
                                        {sendMoreTime}
                                    </button>
                                    <button
                                        className={`${styles.link} ${styles.underline}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setShowedPage((prev) => ({
                                                ...prev,
                                                step1: true,
                                                step2: false,
                                            }));

                                            // Восстанавливаем данные из sessionStorage (актуальные введённые данные)
                                            const savedData = sessionStorage.getItem('signupData');
                                            if (savedData) {
                                                setFormData(JSON.parse(savedData));
                                            } else {
                                                // Если нет данных в sessionStorage, берём из storeData
                                                if (showedPage.applicant) {
                                                    setFormData({
                                                        email: storeData.applicant.email || null,
                                                        first_name:
                                                            storeData.applicant.first_name || null,
                                                        last_name:
                                                            storeData.applicant.last_name || null,
                                                        password:
                                                            storeData.applicant.password || null,
                                                    });
                                                }
                                                if (showedPage.employer) {
                                                    setFormData({
                                                        email: storeData.employer.email || null,
                                                        company_name:
                                                            storeData.employer.company_name || null,
                                                        tux_number:
                                                            storeData.employer.tux_number || null,
                                                        password:
                                                            storeData.employer.password || null,
                                                    });
                                                }
                                            }
                                        }}
                                    >
                                        Ввести другой адрес
                                    </button>
                                </div>
                            </form>
                        </div>
                    </>
                )}
                {showedPage.verified && (
                    <>
                        <div className={`${styles.modal_header} ${styles.last_header}`}>
                            <h2 className={styles.modal_title}>Регистрация завершена</h2>
                            {isMobile && (
                                <img
                                    src="/images/notification-success/success-state-1.00.svg"
                                    alt="success"
                                />
                            )}
                        </div>
                        <div className={styles.modal_wrap_nextbtns}>
                            {showedPage.applicant ? (
                                <button className={`${styles.btn} `} onClick={handleCreateResume}>
                                    Создать резюме
                                </button>
                            ) : (
                                <button className={`${styles.btn} `} onClick={handleCreateVacancy}>
                                    Создать вакансию
                                </button>
                            )}
                            <button
                                className={`${styles.link} ${styles.underline}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    sessionStorage.removeItem('modalCurrentState');
                                    sessionStorage.removeItem('signupData');
                                    dispatch(hideModalSign());
                                    setFormData({ mode: storeData.mode.mode || null });
                                    setShowedPage((prev) => ({
                                        ...prev,
                                        mode: true,
                                        verified: false,
                                    }));

                                    // Перенаправляем на соответствующую страницу
                                    setTimeout(() => {
                                        if (showedPage.applicant) {
                                            router.push(linkHrefVacancies);
                                        } else {
                                            router.push(linkHrefResumes);
                                        }
                                    }, 0);
                                }}
                            >
                                Пропустить
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ModalSignUp;
