'use client';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import FormRadioButton from '@/components/UI/Form/FormRadioButton/FormRadioButton';
import FormDate from '@/components/UI/Form/FormDate/FormDate';
import FormAvatar from '@/components/UI/Form/FormAvatar/FormAvatar';
import { useDispatch, useSelector } from 'react-redux';
import { updatePage2 } from '@/store/resumeDataSlice';
import { useState, useEffect } from 'react';
import styles from './MainInfo.module.scss';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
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
  errorEmpty,
  errorMaxSymbols,
  errorMinSymbols,
  errorPhoneFormat,
  errorSymbol,
  errorUserAge,
} from '@/error';

const MainInfo = () => {
  const dispatch = useDispatch();
  
  const allData = useSelector((state) => state.resumeData);
  console.log(allData);

  const [errorDate, setErrorDate] = useState({ day: '', month: '', year: '' });
  // достаем дату из стора для календаря
  const storeDate = useSelector((state) => {
    const dateString = state.calendar;
    return dateString ? dateString : null;
  });

  // стор для записывания полученных со страницы данных
  const storeData = useSelector((state) => state.resumeData.page2);

  // состояние для отображения данных на странице и записи
  const [formData, setFormData] = useState({
    avatarFile: storeData.avatarFile || '',
    nameApplicant: storeData.nameApplicant || '',
    surnameApplicant: storeData.surnameApplicant || '',
    sex: storeData.sex || '',
    birthDate: storeData.birthDate || '',
    showOnlyYear: storeData.showOnlyYear || '',
    city: storeData.city || '',
    remoteWork: storeData.remoteWork || '',
    email: storeData.email || '',
    phone: storeData.phone || '',
  });

  // состояние для ошибок
  const [errors, setErrors] = useState([]);

  // забираем файл аватара
  const handleAvatarChange = (imageData) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      avatarFile: imageData,
    }));
  };

  // Забираем состояние FormInput и записываем в состояние FormData
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    const updatedErrors = errors.filter((error) => error.id !== name);
    setErrors(updatedErrors);

    let updatedValue = value;
    // чистим пробелы, дефисы и делаем заглавные буквы
    if (name === 'nameApplicant' || name === 'surnameApplicant') {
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
    setFormData((prevFormData) => {
      const currentValues = Array.isArray(prevFormData[name])
        ? prevFormData[name]
        : [];
      const updatedValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value];

      return {
        ...prevFormData,
        [name]: updatedValues,
      };
    });
  };

  const handleDateChange = (date) => {
    // Clear errors related to the date
    const updatedErrors = errors.filter(
      (error) => error.id !== 'date' && error.id !== 'errorDate'
    );
    setErrors(updatedErrors);
    setErrorDate({ day: '', month: '', year: '' });
    setFormData((prevFormData) => ({
      ...prevFormData,
      birthDate: storeDate.date,
    }));
  };
  useEffect(() => {
    if (storeDate && storeDate.date) {
      setFormData((prevFormData) => ({
        ...prevFormData,
        birthDate: storeDate.date,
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
    // ошибки:
    let newErrors = [];
    // проверка поле Имя
    if (formData.nameApplicant.trim() === '') {
      newErrors.push({
        id: 'nameApplicant',
        text: '',
      });
    } else if (
      !regexNameSurname.test(formData.nameApplicant) ||
      !regexText.test(formData.nameApplicant)
    ) {
      newErrors.push({
        id: 'nameApplicant',
        text: errorSymbol,
        // text: 'Некорректное значение в поле',
      });
    }
    if (
      formData.nameApplicant.startsWith('-') ||
      formData.nameApplicant.endsWith('-')
    ) {
      console.log('-');
      newErrors.push({
        id: 'nameApplicant',
        text: errorSymbol + ': дефис вначале или конце строки',
        // text: 'Удалите дефисы в начале и конце строки',
      });
    }
    if (formData.nameApplicant.length > 30) {
      newErrors.push({
        id: 'nameApplicant',
        text: errorMaxSymbols(30),
        // text: 'Введите не более 30 символов',
      });
    }
    // проверка поле Фамилия
    if (formData.surnameApplicant.trim() === '') {
      newErrors.push({
        id: 'surnameApplicant',
        text: '',
      });
    }
    if (
      formData.surnameApplicant.startsWith('-') ||
      formData.surnameApplicant.endsWith('-')
    ) {
      newErrors.push({
        id: 'surnameApplicant',
        text: errorSymbol + ': дефис в начале или конце',
        // text: 'Удалите дефисы в начале и конце строки',
      });
    }
    if (
      !regexNameSurname.test(formData.surnameApplicant) ||
      !regexText.test(formData.surnameApplicant)
    ) {
      newErrors.push({
        id: 'surnameApplicant',
        // text: 'Некорректное значение в поле',
        text: errorSymbol,
      });
    }

    if (formData.surnameApplicant.length > 30) {
      newErrors.push({
        id: 'surnameApplicant',
        text: errorMaxSymbols(30),
        // text: 'Введите не более 30 символов',
      });
    }
    // город
    if (formData.city.trim() === '') {
      newErrors.push({
        id: 'city',
        text: '',
      });
    } else if (
      !regexCity.test(formData.city) ||
      !regexText.test(formData.city)
    ) {
      newErrors.push({
        id: 'city',
        text: errorSymbol,
        // text: 'Некорректное значение в поле',
      });
    }
    if (formData.city.length > 50) {
      newErrors.push({
        id: 'city',
        text: errorMaxSymbols(50),
        // text: 'Введите не более 50 символов',
      });
    }
    //email
    if (formData.email.trim() === '') {
      newErrors.push({
        id: 'email',
        text: '',
      });
    } else if (formData.email.includes('--')) {
      newErrors.push({
        id: 'email',
        text: errorSymbol + ': подряд два дефиса',
        // text: 'Некорректное значение в поле: подряд два дефиса',
      });
    } else if (formData.email.includes('——') || formData.email.includes('––')) {
      newErrors.push({
        id: 'email',
        text: errorSymbol + ': подряд два тире',
        // text: 'Некорректное значение в поле: подряд два тире',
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
        // text: 'Некорректное значение в поле: подряд два нижних подчеркивания',
      });
    } else if (!regexEmail.test(formData.email)) {
      newErrors.push({
        id: 'email',
        text: errorEmailFormat,
        // text: 'Некорректное значение в поле',
      });
    }
    if (formData.email.length < 6) {
      newErrors.push({
        id: 'email',
        text: errorMinSymbols(6),
        // text: 'Введите не менее 6 и не более 254 символов',
      });
    }
    if (formData.email.length > 254) {
      newErrors.push({
        id: 'email',
        text: errorMaxSymbols(254),
        // text: 'Введите не менее 6 и не более 254 символов',
      });
    }
    //phone
    if (formData.phone.trim() === '') {
      newErrors.push({
        id: 'phone',
        text: '',
      });
    }
    if (formData.phone.length < 18) {
      newErrors.push({
        id: 'phone',
        text: errorMinSymbols(11),
        // text: 'Заполните поле полностью',
      });
    } else if (formData.phone.length > 18) {
      newErrors.push({
        id: 'phone',
        text: errorMaxSymbols(11),
        // text: 'Заполните поле полностью',
      });
    }
    if (!regexPhone.test(formData.phone)) {
      newErrors.push({
        id: 'phone',
        text: errorPhoneFormat,
        // text: 'Некорректное значение в поле',
      });
    }

    //дата
    if (formData.birthDate === null || formData.birthDate === '') {
      setErrorDate((prevDate) => ({
        ...prevDate,
        day: 'errorDay',
        month: 'errorMonth',
        year: 'errorYear',
      }));
      newErrors.push({
        id: 'errorDate',
        text: errorEmpty,
      });
    } else {
      setErrorDate((prevDate) => ({
        ...prevDate,
        day: '',
        month: '',
        year: '',
      }));
    }
    if (storeDate.dateObject.day === null || storeDate.dateObject.day === '') {
      setErrorDate((prevDate) => ({
        ...prevDate,
        day: 'errorDay',
      }));
      newErrors.push({
        id: 'errorDate',
        text: errorEmpty,
      });
    } else {
      setErrorDate((prevDate) => ({
        ...prevDate,
        day: '',
      }));
    }
    if (
      storeDate.dateObject.month === null ||
      storeDate.dateObject.month === ''
    ) {
      setErrorDate((prevDate) => ({
        ...prevDate,
        month: 'errorMonth',
      }));
      newErrors.push({
        id: 'errorDate',
        text: errorEmpty,
      });
    } else {
      setErrorDate((prevDate) => ({
        ...prevDate,
        month: '',
      }));
    }
    if (
      storeDate.dateObject.year === null ||
      storeDate.dateObject.year === ''
    ) {
      setErrorDate((prevDate) => ({
        ...prevDate,
        year: 'errorYear',
      }));
      newErrors.push({
        id: 'errorDate',
        text: errorEmpty,
      });
    } else {
      setErrorDate((prevDate) => ({
        ...prevDate,
        year: '',
      }));
    }
    if (
      storeDate.dateObject.day !== null &&
      storeDate.dateObject.day !== '' &&
      storeDate.dateObject.month !== null &&
      storeDate.dateObject.month !== '' &&
      storeDate.dateObject.year !== null &&
      storeDate.dateObject.year !== ''
    ) {
      const differnce = Math.abs(
        new Date(new Date() - new Date(storeDate.date)).getUTCFullYear() - 1970
      );

      if (differnce < 16) {
        newErrors.push({
          id: 'date',
          text: errorUserAge,
          // text: 'Вам меньше 16 лет',
        });
        setErrorDate((prevDate) => ({
          ...prevDate,
          day: 'errorDay',
          month: 'errorMonth',
          year: 'errorYear',
        }));
        newErrors.push({
          id: 'errorDate',
          text: errorEmpty,
        });
      } else {
        const birthDate = storeDate.date;
        // Используем обновленное значение немедленно
        const updatedFormData = {
          ...formData,
          birthDate: birthDate,
        };
        console.log(updatedFormData.birthDate);
        setFormData(updatedFormData);
        // Продолжаем валидацию с updatedFormData, если нужно
      }
    } //пол
    if (formData.sex.trim() === '') {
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
    return errors.some((error) => error.id === fieldId)
      ? styles.errorInput
      : '';
  };

  // инициализация валидации и отправки данных
  const handleNext = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    const isValid = validateForm();
    if (isValid) {
      dispatch(updatePage2(formData));
    }
    return isValid;
  };

  const handleBack = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    dispatch(updatePage2(formData));

    return true;
  };

  useEffect(() => {
    console.log(formData);
    console.log(errors);
  }, [formData]);

  return (
    <div className={styles.form__page2}>
      <div className={styles.box}>
        <div className={styles.imgwrap}>
          <FormAvatar
            id="applicantPhoto"
            nameFile="applicantPhoto"
            accept=".jpg, .jpeg, .png, .bmp"
            onImageChange={handleAvatarChange}
            storeImage={formData.avatarFile}
          />
        </div>
        <div className={styles.formbox}>
          {/* обертка для добавления ошибки после элемента */}
          <div className={styles.inputWrapper}>
            {/* обертка для добавления ошибки после элемента */}
            <FormInput
              id="nameApplicant"
              label="Имя"
              type="text"
              inputName="nameApplicant"
              // добавить и изменить для реакции на изменения FormInput (между этими комментариями)
              value={formData.nameApplicant}
              onChange={handleInputChange}
              className={getErrorClass('nameApplicant')}
              // добавить и изменить для реакции на изменения FormInput (между этими комментариями)
            />
            {/* обертка для добавления ошибки после элемента */}
            {errors.find((error) => error.id === 'nameApplicant') && (
              <ErrorMessage
                text={errors.find((error) => error.id === 'nameApplicant').text}
              />
            )}
          </div>
          {/* обертка для добавления ошибки после элемента */}
          <div className={styles.inputWrapper}>
            <FormInput
              id="surnameApplicant"
              label="Фамилия"
              type="text"
              inputName="surnameApplicant"
              value={formData.surnameApplicant}
              onChange={handleInputChange}
              className={getErrorClass('surnameApplicant')}
            />
            {errors.find((error) => error.id === 'surnameApplicant') && (
              <ErrorMessage
                text={
                  errors.find((error) => error.id === 'surnameApplicant').text
                }
              />
            )}
          </div>
          <div className={styles.inputWrapper}>
            <FormRadioButton
              label="Пол"
              labelFirst="Женский"
              labelSecond="Мужской"
              valueFirst="female"
              valueSecond="male"
              nameRadio="sex"
              idFirst="female"
              idSecond="male"
              // добавить и изменить для реакции на изменения FormRadioButton (между этими комментариями)
              selectedValue={formData.sex}
              onChange={(value) => handleRadioChange('sex', value)}
              // добавить и изменить для реакции на изменения FormRadioButton (между этими комментариями)
            />
            {errors.find((error) => error.id === 'sex') && (
              <ErrorMessage
                text={errors.find((error) => error.id === 'sex').text}
              />
            )}
          </div>
          <div className={styles.group}>
            <div className={styles.inputWrapper}>
              <FormDate
                label="Дата рождения"
                // className={getErrorClass('date')}
                selectedValue={formData.birthDate}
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
              nameCheckbox="showOnlyYear"
              id="showOnlyYear"
              // добавить и изменить для реакции на изменения FormCheckbox (между этими комментариями)
              selectedValues={formData.showOnlyYear}
              onChange={(value) => handleCheckboxChange('showOnlyYear', value)}
              className={getErrorClass('showOnlyYear')}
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
                value={formData.city}
                onChange={handleInputChange}
                className={getErrorClass('city')}
              />
              {errors.find((error) => error.id === 'city') && (
                <ErrorMessage
                  text={errors.find((error) => error.id === 'city').text}
                />
              )}
            </div>
            <FormCheckbox
              array={['Можно удалённо']}
              nameCheckbox="remoteWork"
              id="remoteWork"
              selectedValues={formData.remoteWork}
              onChange={(value) => handleCheckboxChange('remoteWork', value)}
              className={getErrorClass('remoteWork')}
            />
          </div>
          <div className={styles.inputWrapper}>
            <FormInput
              id="email"
              label="Email"
              type="email"
              inputName="email"
              placeholder="example@gmail.com"
              value={formData.email}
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
      />
    </div>
  );
};

export default MainInfo;
