import React, { useEffect, useState } from 'react';
import usePreventScroll from '../../../hooks/usePreventScroll';
import FormSelect from '@/components/UI/Form/FormSelect/FormSelect';
import FormRadio from '@/components/UI/Form/FormRadio/FormRadio';
import { useDispatch, useSelector } from 'react-redux';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import {
  showModal,
  hideModal,
  hideModalLog,
  showModalSign,
  hideModalSign,
  showModalLog,
} from '@/store/modalSlice';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import {
  regexEmail,
  regexText,
  regexNameSurname,
  regexCity,
  regexPhone,
  regexLetterNumberSymbol,
  regexTaxNum,
} from '@/regex';
import {
  errorChoice,
  errorEmailFormat,
  errorEmpty,
  errorMaxSymbols,
  errorMinSymbols,
  errorPhoneFormat,
  errorTaxNumberFormat,
  errorSymbol,
  errorUserAge,
} from '@/error';
import styles from './ModalSignUp.module.scss';
import { toggleAuthorization } from '@/store/authorizationSlice';
import { applicantChats } from '@/components/Chat/DataChats';
import { registerLocale } from 'react-datepicker';
import { updateRegistration } from '@/store/registrationSlice';
import Link from 'next/link';

const ModalSignUp = ({ open }) => {
  usePreventScroll(open);
  const applicantId = 1;
  const employerId = 1;
  const dispatch = useDispatch();
  const storeData = useSelector(({ registration }) => registration);
  const [sendMoreTime, setSendMoreTime] = useState('Отправить снова');
  const [disabled, setDisabled] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let timer;
    if (isActive && seconds > 0) {
      timer = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds - 1);
      }, 1000);
    } else if (seconds === 0 && isActive) {
      setIsActive(false);
      setSendMoreTime('Отправить снова');
      setDisabled(false);
    }

    return () => clearInterval(timer);
  }, [isActive, seconds]);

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

  const startTimer = () => {
    setSeconds(60);
    setDisabled(true);
    setIsActive(true);
  };

  const handleResend = () => {
    if (!disabled) {
      onResend();
      startTimer();
    }
  };

  const [showedPage, setShowedPage] = useState({
    mode: true,
    step1: false,
    applicant: false,
    employer: false,
    step2: false,
    verified: false,
  });
  const [formData, setFormData] = useState(
    showedPage.mode
      ? { mode: storeData.mode.mode || null }
      : showedPage.step1
      ? showedPage.applicant
        ? {
            email: storeData.applicant.email || null,
            first_name: storeData.applicant.first_name || null,
            last_name: storeData.applicant.last_name || null,
            password: storeData.applicant.password || null,
          }
        : showedPage.employer
        ? {
            email: storeData.employer.email || null,
            company_name: storeData.employer.company_name || null,
            tux_number: storeData.employer.tux_number || null,
            password: storeData.employer.password || null,
          }
        : null
      : showedPage.step2
      ? {
          email: storeData.verify.email || null,
          otp: null,
        }
      : null
  );
  useEffect(() => {
    if (showedPage.step2)
      setFormData((prevFormData) => ({
        ...prevFormData,
        email: storeData.verify.email,
      }));
  }, [storeData.verify.email]);

  const modes = ['Я ищу работу', 'Я ищу сотрудников'];
  const [errors, setErrors] = useState([]);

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    const updatedErrors = errors.filter((error) => error.id !== name);
    setErrors(updatedErrors);

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };
  const validateForm = () => {
    let newErrors = [];
    if (showedPage.mode) {
      if (formData.mode === null) {
        newErrors.push({
          id: 'mode',
          text: errorChoice,
        });
      }
    }
    if (showedPage.step1) {
      if (formData.email === null) {
        newErrors.push({
          id: 'email',
          text: '',
        });
      } else if (formData.email !== null && formData.email.trim() === '') {
        newErrors.push({
          id: 'email',
          text: '',
        });
      } else if (formData.email.includes('--')) {
        newErrors.push({
          id: 'email',
          text: errorSymbol + ': подряд два дефиса',
        });
      } else if (
        formData.email.includes('——') ||
        formData.email.includes('––')
      ) {
        newErrors.push({
          id: 'email',
          text: errorSymbol + ': подряд два тире',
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
      if (showedPage.applicant) {
        if (formData.first_name === null) {
          newErrors.push({
            id: 'first_name',
            text: '',
          });
        } else if (
          formData.first_name !== null &&
          formData.first_name.trim() === ''
        ) {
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
            // text: 'Некорректное значение в поле',
          });
        } else if (
          formData.first_name.startsWith('-') ||
          formData.first_name.endsWith('-')
        ) {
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
        } else if (
          formData.last_name.startsWith('-') ||
          formData.last_name.endsWith('-')
        ) {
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
          });
        }
      }
      if (showedPage.employer) {
        if (formData.company_name === null) {
          newErrors.push({
            id: 'company_name',
            text: '',
          });
        } else if (
          formData.company_name.startsWith('-') ||
          formData.company_name.endsWith('-')
        ) {
          newErrors.push({
            id: 'company_name',
            text: errorSymbol + ': дефис вначале или конце строки',
          });
        } else if (!regexLetterNumberSymbol.test(formData.company_name)) {
          newErrors.push({
            id: 'company_name',
            text: errorSymbol,
          });
        } else if (formData.company_name.length > 100) {
          newErrors.push({
            id: 'company_name',
            text: errorMaxSymbols(100),
          });
        }
        if (formData.tux_number === null) {
          newErrors.push({
            id: 'tux_number',
            text: '',
          });
        } else if (!regexTaxNum.test(formData.tux_number)) {
          newErrors.push({
            id: 'tux_number',
            text: errorTaxNumberFormat,
          });
        } else if (formData.tux_number.length < 12) {
          newErrors.push({
            id: 'tux_number',
            text: errorMinSymbols(10),
          });
        }
      }
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const getErrorClass = (fieldId) => {
    return errors.some((error) => error.id === fieldId)
      ? styles.errorInput
      : '';
  };

  if (!open) return null;

  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal_info}>
        {showedPage.mode && (
          <>
            <div className={styles.modal_header}>
              <button
                className={styles.modal_backimgwrap}
                onClick={(e) => {
                  e.preventDefault();
                  dispatch(hideModalSign());
                }}
              >
                <img
                  className={styles.modal_backimg}
                  src="/images/modals/back.svg"
                  alt="Back"
                />
              </button>
              <h2 className={styles.modal_title}>Регистрация</h2>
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
                      text={errors.find((error) => error.id === 'mode').text}
                    />
                  )}
                </div>
                <button
                  className={`${styles.btn} ${styles.top}`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (validateForm()) {
                      setShowedPage((prev) => ({
                        ...prev,
                        mode: false,
                        step1: true,
                      }));
                      dispatch(
                        updateRegistration({ nameKey: 'mode', data: formData })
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
                  }}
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
                    showedPage.applicant
                      ? dispatch(
                          updateRegistration({
                            nameKey: 'applicant',
                            data: formData,
                          })
                        )
                      : dispatch(
                          updateRegistration({
                            nameKey: 'employer',
                            data: formData,
                          })
                        );
                  }}
                >
                  <img
                    className={styles.modal_backimg}
                    src="/images/modals/back.svg"
                    alt="Back"
                  />
                </button>
                <h2 className={styles.modal_title}>Регистрация</h2>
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
                        text={
                          errors.find((error) => error.id === 'first_name').text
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
                        text={
                          errors.find((error) => error.id === 'last_name').text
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
                        text={
                          errors.find((error) => error.id === 'company_name')
                            .text
                        }
                      />
                    )}
                  </div>
                )}
                {showedPage.employer && (
                  <div className={styles.inputWrapper}>
                    <FormInput
                      id="tux_number"
                      label="Налоговый номер компании"
                      inputName="tux_number"
                      value={formData.tux_number}
                      onChange={handleInputChange}
                      forModalSign={true}
                      className={getErrorClass('tux_number')}
                    />
                    {errors.find((error) => error.id === 'tux_number') && (
                      <ErrorMessage
                        text={
                          errors.find((error) => error.id === 'tux_number').text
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
                    placeholder="example@gmail.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    forModalSign={true}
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
                    id="password"
                    label="Пароль"
                    type="password"
                    inputName="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    forModalSign={true}
                    className={getErrorClass('password')}
                  />
                  {errors.find((error) => error.id === 'password') && (
                    <ErrorMessage
                      text={
                        errors.find((error) => error.id === 'password').text
                      }
                    />
                  )}
                </div>
                <div className={styles.btn_wrap}>
                  <div className={styles.agree_block}>
                    Нажимая Зарегистрироваться, Вы соглашаетесь
                    <br /> c{' '}
                    <a
                      href="#"
                      className={`${styles.link} ${styles.underline} ${styles.smalltext}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {' '}
                      Условиями
                    </a>{' '}
                    и{' '}
                    <a
                      href="#"
                      className={`${styles.link} ${styles.underline} ${styles.smalltext}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Политикой конфиденциальности
                    </a>
                  </div>
                  <button
                    className={`${styles.btn} ${styles.top}`}
                    onClick={(e) => {
                      e.preventDefault();
                      if (validateForm()) {
                        setShowedPage((prev) => ({
                          ...prev,
                          step1: false,
                          step2: true,
                        }));
                        showedPage.applicant
                          ? dispatch(
                              updateRegistration({
                                nameKey: 'applicant',
                                data: formData,
                              })
                            )
                          : dispatch(
                              updateRegistration({
                                nameKey: 'employer',
                                data: formData,
                              })
                            );
                        dispatch(
                          updateRegistration({
                            nameKey: 'verify',
                            data: {
                              email: formData.email,
                              otp: null,
                            },
                          })
                        );
                        setFormData({
                          email: storeData.verify.email || null,
                          otp: null,
                        });
                        startTimer();
                      }
                    }}
                  >
                    Зарегистрироваться
                  </button>
                </div>
              </form>
              <div className={styles.modal_actions}>
                <div className={styles.text}>Есть аккаунт?</div>
                <button
                  className={`${styles.link} ${styles.underline}`}
                  onClick={(e) => {
                    e.preventDefault();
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
                  }}
                >
                  <img
                    className={styles.modal_backimg}
                    src="/images/modals/back.svg"
                    alt="Back"
                  />
                </button>
                <h2 className={styles.modal_title}>Регистрация</h2>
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
                  <div className={styles.otp_form_email}>{formData.email}</div>
                </div>
                <div className={styles.btn_wrap_step_two}>
                  <button
                    className={`${styles.link} ${styles.underline}`}
                    disabled={disabled}
                    // onClick={(e) => {
                    //   e.preventDefault();
                    // handleResend();
                    // }}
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
                    }}
                  >
                    Ввести другой адрес
                  </button>
                </div>
                {/* <button
                  className={`${styles.link} ${styles.top}`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (validateForm()) {
                      setShowedPage((prev) => ({
                        ...prev,
                        step2: false,
                        verified: true,
                      }));
                      dispatch(
                        updateRegistration({
                          nameKey: 'verify',
                          data: formData,
                        })
                      );
                    }
                  }}
                >
                  Продолжить
                </button> */}
              </form>
            </div>
          </>
        )}
        {showedPage.verified && (
          <>
            <div className={`${styles.modal_header} ${styles.last_header}`}>
              <h2 className={styles.modal_title}>Регистрация завершена</h2>
            </div>
            <div className={styles.modal_wrap_nextbtns}>
              {showedPage.applicant ? (
                <Link
                  className={`${styles.btn} `}
                  href={`/applicant/${applicantId}/createResume`}
                  onClick={(e) => {
                    e.preventDefault();
                    dispatch(hideModalSign());
                    setFormData({ mode: storeData.mode.mode || null });
                    setShowedPage((prev) => ({
                      ...prev,
                      mode: true,
                      verified: false,
                    }));
                  }}
                >
                  Создать резюме
                </Link>
              ) : (
                <Link
                  className={`${styles.btn} `}
                  href={`/employer/${employerId}/createVacancy`}
                  onClick={(e) => {
                    e.preventDefault();
                    dispatch(hideModalSign());
                    setFormData({ mode: storeData.mode.mode || null });
                    setShowedPage((prev) => ({
                      ...prev,
                      mode: true,
                      verified: false,
                    }));
                  }}
                >
                  Создать вакансию
                </Link>
              )}
              <button
                className={`${styles.link} ${styles.underline}`}
                onClick={(e) => {
                  e.preventDefault();
                  dispatch(hideModalSign());
                  setFormData({ mode: storeData.mode.mode || null });
                  setShowedPage((prev) => ({
                    ...prev,
                    mode: true,
                    verified: false,
                  }));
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
