import React, { useState } from 'react';
import usePreventScroll from '../../../hooks/usePreventScroll';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import { useDispatch, useSelector } from 'react-redux';
import {
  showModal,
  hideModal,
  hideModalLog,
  showModalSign,
} from '@/store/modalSlice';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import {
  regexEmail,
  regexText,
  regexNameSurname,
  regexCity,
  regexPhone,
} from '@/regex';
import {
  errorChoice,
  errorEmailFormat,
  errorMaxSymbols,
  errorMinSymbols,
  errorPhoneFormat,
  errorSymbol,
  errorUserAge,
} from '@/error';
import styles from './ModalLogIn.module.scss';
import { toggleAuthorization } from '@/store/authorizationSlice';
// { open, handleClose, handleNext }

const ModalLogIn = ({ open }) => {
  usePreventScroll(open);

  const dispatch = useDispatch();
  // const open = useSelector((state) => {
  //   state.modal;
  // });

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState([]);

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
    } else if (formData.email.includes('——') || formData.email.includes('––')) {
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
        <div className={styles.modal_header}>
          <button
            className={styles.modal_backimgwrap}
            onClick={(e) => {
              e.preventDefault();
              dispatch(hideModalLog());
            }}
          >
            <img
              className={styles.modal_backimg}
              src="/images/modals/back.svg"
              alt="Back"
            />
          </button>
          <h2 className={styles.modal_title}>Вход</h2>
        </div>
        <div className={styles.modal_wrap}>
          <form className={styles.modal_content}>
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
                  text={errors.find((error) => error.id === 'password').text}
                />
              )}
              <button
                className={styles.link}
                onClick={() => {
                  e.preventDefault();
                  dispatch(hideModalLog());
                }}
              >
                Забыли пароль?
              </button>
            </div>
            <button
              className={styles.btn}
              onClick={(e) => {
                e.preventDefault();
                if (validateForm()) {
                  dispatch(toggleAuthorization());
                  dispatch(hideModalLog());
                }
              }}
            >
              Войти
            </button>
          </form>

          <div className={styles.modal_actions}>
            <div className={styles.text}>Нет аккаунта?</div>
            <button
              className={`${styles.link} ${styles.underline}`}
              onClick={(e) => {
                e.preventDefault();
                dispatch(hideModalLog());
                dispatch(showModalSign());
              }}
            >
              Зарегистрироваться
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalLogIn;
