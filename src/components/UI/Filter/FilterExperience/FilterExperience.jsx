'use client';
import styles from './FilterExperience.module.scss';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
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

const FilterExperience = ({ currentExperience, onSelect }) => {
  const [errors, setErrors] = useState([]);

  const [formData, setFormData] = useState({
    experienceMin: '',
    experienceMax: '',
    noExperience: [],
  });

  const [disabledExperience, setDisabledExperience] = useState(
    // storeData.noExperience.length !== 0 ? true :
    false
  );

  const handleCheckboxChange = (name, response) => {
    const updatedErrors = errors.filter((error) => error.id !== name);
    setErrors(updatedErrors);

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
    let { name, value } = e.target;

    const idsToRemove = [];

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

    value = value.trim();
    let newErrors = [];

    if (name === 'experienceMin') {
      if (!regexSalary.test(value)) {
        newErrors.push({
          id: 'experienceMin',
          text: errorSymbol + ' в поле "от"',
        });
      }
      if (parseInt(value) < 1 || parseInt(value) > 5) {
        newErrors.push({
          id: 'experienceMin',
          text: errorExperienceRange(1, 5, '"от"'),
        });
      }
      if (formData.experienceMax.trim() !== '') {
        if (value.trim() !== '' && formData.experienceMax.trim() !== '') {
          if (parseInt(formData.experienceMax) - parseInt(value) < 0) {
            newErrors.push({
              id: 'experience',
              text: errorDifference,
            });
          }
        }
      }
    }

    if (name === 'experienceMax') {
      if (!regexSalary.test(value)) {
        newErrors.push({
          id: 'experienceMax',
          text: errorSymbol + ' в поле "до"',
        });
      }
      if (parseInt(value) < 1 || parseInt(value) > 10) {
        newErrors.push({
          id: 'experienceMax',
          text: errorExperienceRange(1, 10, '"до"'),
        });
      }
      if (formData.experienceMin.trim() !== '') {
        if (formData.experienceMin.trim() !== '' && value.trim() !== '') {
          if (parseInt(value) - parseInt(formData.experienceMin) < 0) {
            newErrors.push({
              id: 'experience',
              text: errorDifference,
            });
          }
        }
      }
    }

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const getErrorClass = (fieldId) => {
    return errors.some((error) => error.id === fieldId)
      ? styles.errorInput
      : '';
  };

  useEffect(() => {
    if (formData.noExperience.length > 0) {
      onSelect(formData.noExperience);
    }
    if (
      formData.noExperience.length === 0 &&
      formData.experienceMax.length === 0 &&
      formData.experienceMin.length === 0
    ) {
      onSelect(formData.noExperience);
    }
    if (
      formData.experienceMax.length > 0 &&
      formData.experienceMin.length === 0
    ) {
      onSelect(`До ${formData.experienceMax} лет`);
    }
    if (
      formData.experienceMax.length === 0 &&
      formData.experienceMin.length > 0
    ) {
      onSelect(`От ${formData.experienceMin} лет`);
    }
    if (
      formData.experienceMax.length > 0 &&
      formData.experienceMin.length > 0
    ) {
      onSelect(`От ${formData.experienceMin} до ${formData.experienceMax} лет`);
    }
  }, [formData]);

  return (
    <div className={styles.experience}>
      <div className={styles.inputWrapper}>
        <div className={styles.box}>
          <FormInput
            // limit="от"
            id="experience"
            type="number"
            inputName="experienceMin"
            placeholder="от, лет"
            value={formData.experienceMin}
            disabled={disabledExperience}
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
            placeholder="до, лет"
            value={formData.experienceMax}
            disabled={disabledExperience}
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
  );
};

export default FilterExperience;
