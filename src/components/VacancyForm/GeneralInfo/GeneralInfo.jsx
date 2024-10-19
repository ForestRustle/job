import styles from './GeneralInfo.module.scss';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormAddress from '@/components/UI/Form/FormAddress/FormAddress';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addAddress, deleteLastDeletedAddress } from '@/store/addressSlice';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import Notification from '@/components/UI/Notification/Notification';
import { updatePage } from '@/store/vacancyDataSlice';
import {
  regexEmail,
  regexText,
  regexNameSurname,
  regexCity,
  regexPhone,
  regexSalary,
  regexProfessionEducationWork,
} from '@/regex';
import {
  errorEmpty,
  errorExperienceRange,
  errorFileFormat,
  errorFileSize,
  errorPhoneFormat,
  errorEmailFormat,
  errorMaxSalary,
  errorMaxSymbols,
  errorUserAge,
  errorMinSymbols,
  errorEndYear,
  errorChoice,
  errorEducationLevel,
  errorUrlFormat,
  errorTaxNumberFormat,
  errorDifference,
  errorSymbol,
} from '@/error';

const GeneralInfo = () => {
  const dispatch = useDispatch();

  const [showNotification, setShowNotification] = useState(false);
  const lastDeletedAddress = useSelector(
    (state) => state.addresses.lastDeletedAddress
  );
  const storeData = useSelector((state) => state.vacancyData.page0);
  const [formData, setFormData] = useState({
    profession: storeData.profession || '',
    salaryMin: storeData.salaryMin || '',
    salaryMax: storeData.salaryMax || '',
    city: storeData.city || '',
    checkedAddress: storeData.checkedAddress || '',
    remoteWork: storeData.remoteWork || [],
    experienceMin: storeData.experienceMin || '',
    experienceMax: storeData.experienceMax || '',
    noExperience: storeData.noExperience || [],
    format: storeData.format || [],
    schedule: storeData.schedule || [],
  });
  const [errors, setErrors] = useState([]);
  const [disabledCity, setDisabledCity] = useState(
    storeData.remoteWork.length !== 0 ? true : false
  );
  const [disabledExperience, setDisabledExperience] = useState(
    storeData.noExperience.length !== 0 ? true : false
  );

  useEffect(() => {
    setShowNotification(lastDeletedAddress !== '');
  }, [lastDeletedAddress]);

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
    if (name === 'remoteWork') {
      setDisabledCity(!disabledCity);
      const updatedErrors = errors.filter(
        (error) => error.id !== 'city' && error.id !== 'address'
      );
      setErrors(updatedErrors);
    }
    if (name === 'noExperience') {
      setDisabledExperience(!disabledExperience);
      const updatedErrors = errors.filter(
        (error) =>
          error.id !== 'experience' &&
          error.id !== 'experienceMin' &&
          error.id !== 'experienceMax'
      );
      setErrors(updatedErrors);
    }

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    const idsToRemove = [];

    if (name === 'salaryMin' || name === 'salaryMax') {
      idsToRemove.push(
        'salary',
        name === 'salaryMin' ? 'salaryMin' : 'salaryMax'
      );
    } else {
      idsToRemove.push(name);
    }

    if (name === 'experienceMin' || name === 'experienceMax') {
      idsToRemove.push(
        'experience',
        name === 'experienceMin' ? 'experienceMin' : 'experienceMax'
      );
    } else {
      idsToRemove.push(name);
    }

    let updatedErrors = errors.filter(
      (error) => !idsToRemove.includes(error.id)
    );

    setErrors(updatedErrors);

    let updatedValue = value;
    if (name === 'profession' || name === 'city') {
      updatedValue = value.replace(/\s{2,}/g, ' ').replace(/^\s+|\s+$/g, '');
      if (updatedValue.length > 0) {
        updatedValue = updatedValue[0].toUpperCase() + updatedValue.slice(1);
      }
    }
    if (
      name === 'salaryMin' ||
      name === 'salaryMax' ||
      name === 'experienceMin' ||
      name === 'experienceMax'
    ) {
      updatedValue = value.trim();
    }
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: updatedValue,
    }));
  };

  const validateForm = () => {
    let newErrors = [];

    // Профессия
    if (formData.profession.trim() === '') {
      newErrors.push({
        id: 'profession',
        text: '',
      });
    } else if (
      !regexProfessionEducationWork.test(formData.profession) ||
      !regexText.test(formData.profession)
    ) {
      newErrors.push({
        id: 'profession',
        text: errorSymbol,
      });
    }
    if (formData.profession.length > 100) {
      newErrors.push({
        id: 'profession',
        text: errorMaxSymbols(100),
      });
    }

    // зарплата
    if (formData.salaryMin.trim() !== '') {
      if (formData.salaryMin.length > 10) {
        newErrors.push({
          id: 'salaryMin',
          // id: 'salary',
          text: errorMaxSymbols(10) + ' в поле "от"',
        });
      }
      if (!regexSalary.test(formData.salaryMin)) {
        newErrors.push({
          id: 'salaryMin',
          // id: 'salary',
          text: errorSymbol + ' в поле "от"',
        });
      }
      if (parseInt(formData.salaryMin) > 2147483647) {
        newErrors.push({
          id: 'salaryMin',
          // id: 'salary',
          text: errorMaxSalary(2147483647) + ' в поле "от"',
        });
      }
    }
    if (formData.salaryMax.trim() !== '') {
      if (formData.salaryMax.length > 10) {
        newErrors.push({
          id: 'salaryMax',
          // id: 'salary',
          text: errorMaxSymbols(10) + ' в поле "до"',
        });
      }
      if (!regexSalary.test(formData.salaryMax)) {
        newErrors.push({
          id: 'salaryMax',
          // id: 'salary',
          text: errorSymbol + ' в поле "до"',
        });
      }
      if (parseInt(formData.salaryMax) > 2147483647) {
        newErrors.push({
          id: 'salaryMax',
          // id: 'salary',
          text: errorMaxSalary(2147483647) + ' в поле "до"',
        });
      }
    }
    if (formData.salaryMin.trim() !== '' && formData.salaryMax.trim() !== '') {
      if (parseInt(formData.salaryMax) - parseInt(formData.salaryMin) < 0) {
        newErrors.push({
          id: 'salary',
          text: errorDifference,
        });
      }
    }

    // город
    if (!disabledCity) {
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
        });
      }
      if (formData.city.length > 50) {
        newErrors.push({
          id: 'city',
          text: errorMaxSymbols(50),
        });
      }

      // адрес
      if (formData.checkedAddress.trim() === '') {
        newErrors.push({
          id: 'address',
          text: '',
        });
      } else if (
        !regexProfessionEducationWork.test(formData.checkedAddress) ||
        !regexText.test(formData.checkedAddress)
      ) {
        newErrors.push({
          id: 'address',
          text: errorSymbol,
        });
      }
      if (formData.checkedAddress.length > 100) {
        newErrors.push({
          id: 'address',
          text: errorMaxSymbols(100),
        });
      }
    }

    // опыт
    if (!disabledExperience) {
      if (
        formData.experienceMin.trim() === '' ||
        formData.experienceMax.trim() === ''
      ) {
        newErrors.push({
          id: 'experience',
          text: '',
        });
      } else if (
        !regexSalary.test(formData.experienceMin) ||
        !regexSalary.test(formData.experienceMax)
      ) {
        if (!regexSalary.test(formData.experienceMin)) {
          newErrors.push({
            id: 'experienceMin',
            text: errorSymbol + ' в поле "от"',
          });
        } else if (!regexSalary.test(formData.experienceMax)) {
          newErrors.push({
            id: 'experienceMax',
            text: errorSymbol + ' в поле "до"',
          });
        }
      }
      if (
        parseInt(formData.experienceMin) < 1 ||
        parseInt(formData.experienceMin) > 5
      ) {
        newErrors.push({
          id: 'experienceMin',
          text: errorExperienceRange(1, 5, '"от"'),
        });
      }
      if (
        parseInt(formData.experienceMax) < 1 ||
        parseInt(formData.experienceMax) > 10
      ) {
        newErrors.push({
          id: 'experienceMax',
          text: errorExperienceRange(1, 10, '"до"'),
        });
      }
      if (
        formData.experienceMin.trim() !== '' &&
        formData.experienceMax.trim() !== ''
      ) {
        if (
          parseInt(formData.experienceMax) - parseInt(formData.experienceMin) <
          0
        ) {
          newErrors.push({
            id: 'experience',
            text: errorDifference,
          });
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
    // const isValid = true;

    if (isValid) {
      dispatch(updatePage({ pageIndex: 0, data: formData }));
    }
    return isValid;
  };

  const handleBack = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    dispatch(updatePage({ pageIndex: 0, data: formData }));

    return true;
  };

  const getErrorClass = (fieldId) => {
    return errors.some((error) => error.id === fieldId)
      ? styles.errorInput
      : '';
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  return (
    <div className={styles.form__page_0}>
      {showNotification && (
        <div className={styles.notification}>
          <Notification
            text="Адрес удалён"
            btnName="Отменить"
            onClick={handleCancel}
            onClose={() => setShowNotification(false)}
          />
        </div>
      )}
      <div className={styles.form}>
        <div className={styles.inputWrapper}>
          <FormInput
            id="profession"
            label="Профессия"
            type="text"
            inputName="profession"
            value={formData.profession}
            onChange={handleInputChange}
            className={getErrorClass('profession')}
          />
          {errors.find((error) => error.id === 'profession') && (
            <ErrorMessage
              text={errors.find((error) => error.id === 'profession').text}
            />
          )}
        </div>
        <div className={styles.inputWrapper}>
          <div className={styles.wrap}>
            <label className={styles.label}>Заработная плата</label>
            <div className={styles.box}>
              <FormInput
                limit="от"
                id="salaryMin"
                type="number"
                inputName="salaryMin"
                value={formData.salaryMin}
                onChange={handleInputChange}
                className={
                  getErrorClass('salary') || getErrorClass('salaryMin')
                }
                pattern={regexSalary}
              />
              <FormInput
                // limit="до"
                id="salary"
                type="salaryMax"
                inputName="salaryMax"
                placeholder="до, &#x20bd;"
                // placeholder=", &#x20bd;"
                value={formData.salaryMax}
                pattern={regexSalary}
                onChange={handleInputChange}
                className={
                  getErrorClass('salary') || getErrorClass('salaryMax')
                }
              />
            </div>
          </div>

          {/* {errors.find((error) => error.id === 'salaryMin') &&
          errors.find((error) => error.id === 'salaryMax') &&
          errors.find((error) => error.id === 'salaryMin').text ===
            errors.find((error) => error.id === 'salaryMax').text ? (
            <ErrorMessage
              text={errors.find((error) => error.id === 'salaryMin').text}
            />
          ) : (
            <>
              {errors.find((error) => error.id === 'salaryMin') && (
                <ErrorMessage
                  text={errors.find((error) => error.id === 'salaryMin').text}
                />
              )}
              {errors.find((error) => error.id === 'salaryMax') && (
                <ErrorMessage
                  text={errors.find((error) => error.id === 'salaryMax').text}
                />
              )}
            </>
          )} */}
          {errors.find((error) => error.id === 'salaryMin') && (
            <ErrorMessage
              text={errors.find((error) => error.id === 'salaryMin').text}
            />
          )}
          {errors.find((error) => error.id === 'salaryMax') && (
            <ErrorMessage
              text={errors.find((error) => error.id === 'salaryMax').text}
            />
          )}
          {errors.find((error) => error.id === 'salary') && (
            <ErrorMessage
              text={errors.find((error) => error.id === 'salary').text}
            />
          )}
        </div>
        <div className={styles.city}>
          <div className={styles.inputWrapper}>
            <FormInput
              id="city"
              label="Город"
              type="text"
              inputName="city"
              disabled={disabledCity}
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
          <FormAddress
            disabled={disabledCity}
            id="address"
            selectedInfo={formData.checkedAddress}
            className={getErrorClass('address')}
            onChange={(value) => {
              const updatedErrors = errors.filter(
                (error) => error.id !== 'address'
              );
              setErrors(updatedErrors);
              setFormData((prevFormData) => ({
                ...prevFormData,
                checkedAddress: value,
              }));
            }}
          />
          {errors.find((error) => error.id === 'address') && (
            <ErrorMessage
              text={errors.find((error) => error.id === 'address').text}
            />
          )}
        </div>
        <div className={styles.wrap}>
          <div className={styles.inputWrapper}>
            <label
              className={
                disabledExperience
                  ? `${styles.label} ${styles.disabled}`
                  : `${styles.label} `
              }
            >
              Опыт работы
            </label>
            <div className={styles.box}>
              <FormInput
                // limit="от"
                id="experience"
                type="number"
                inputName="experienceMin"
                placeholder="от, лет"
                disabled={disabledExperience}
                value={formData.experienceMin}
                onChange={handleInputChange}
                className={
                  getErrorClass('experience') || getErrorClass('experienceMin')
                }
              />
              <FormInput
                // limit="до"
                id="experience"
                type="number"
                inputName="experienceMax"
                disabled={disabledExperience}
                placeholder="до, лет"
                value={formData.experienceMax}
                onChange={handleInputChange}
                className={
                  getErrorClass('experience') || getErrorClass('experienceMax')
                }
              />
            </div>
            {errors.find((error) => error.id === 'experienceMin') && (
              <ErrorMessage
                text={errors.find((error) => error.id === 'experienceMin').text}
              />
            )}
            {errors.find((error) => error.id === 'experienceMax') && (
              <ErrorMessage
                text={errors.find((error) => error.id === 'experienceMax').text}
              />
            )}
            {errors.find((error) => error.id === 'experience') && (
              <ErrorMessage
                text={errors.find((error) => error.id === 'experience').text}
              />
            )}
          </div>
          <FormCheckbox
            array={['Без опыта']}
            nameCheckbox="noExperience"
            id="experience"
            onChange={(value) => handleCheckboxChange('noExperience', value)}
            selectedValues={formData.noExperience}
          />
        </div>
        <div className={styles.checkbox}>
          <FormCheckbox
            label="График работы"
            array={[
              'Полный день',
              'Гибкий график',
              'Удалённая работа',
              'Сменный график',
              'Вахта',
            ]}
            nameCheckbox="schedule"
            id="schedule"
            selectedValues={formData.schedule}
            onChange={(value) => handleCheckboxChange('schedule', value)}
            className={getErrorClass('schedule')}
          />
          <FormCheckbox
            label="Формат работы"
            array={[
              'Полная занятость',
              'Частичная занятость',
              'Стажировка',
              'Проектная работа',
            ]}
            nameCheckbox="format"
            id="format"
            selectedValues={formData.format}
            onChange={(value) => handleCheckboxChange('format', value)}
            className={getErrorClass('format')}
          />
        </div>
      </div>{' '}
      <FormButton
        themeBack="none"
        onClickNext={handleNext}
        onClickBack={handleBack}
      />
    </div>
  );
};

export default GeneralInfo;
