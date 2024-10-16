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
    experienceMin: currentExperience.experienceMin || '',
    experienceMax: currentExperience.experienceMax || '',
    noExperience: currentExperience.noExperience || [],
  });
  // const [formData, setFormData] = useState({
  //   experienceMin: '',
  //   experienceMax: '',
  //   noExperience: [],
  // });

  const [disabledExperience, setDisabledExperience] = useState(
    formData.noExperience.length !== 0 ? true : false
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

      if (value === 'Без опыта') {
        return {
          experienceMin: '',
          experienceMax: '',
          noExperience: updatedValues,
        };
      }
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

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const validateForm = () => {
    let newErrors = [];

    if (!disabledExperience) {
      if (formData.experienceMin.trim() !== '') {
        if (
          parseInt(formData.experienceMin) < 1 ||
          parseInt(formData.experienceMin) > 5
        ) {
          newErrors.push({
            id: 'experienceMin',
            text: errorExperienceRange(1, 5, '"от"'),
          });
        }
      }
      if (formData.experienceMax.trim() !== '') {
        if (
          parseInt(formData.experienceMax) < 1 ||
          parseInt(formData.experienceMax) > 10
        ) {
          newErrors.push({
            id: 'experienceMax',
            text: errorExperienceRange(1, 10, '"до"'),
          });
        }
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
      if (
        formData.experienceMin !== '' &&
        !regexSalary.test(formData.experienceMin)
      ) {
        newErrors.push({
          id: 'experienceMin',
          text: errorSymbol + ' в поле "от"',
        });
      }
      if (
        formData.experienceMax !== '' &&
        !regexSalary.test(formData.experienceMax)
      ) {
        newErrors.push({
          id: 'experienceMax',
          text: errorSymbol + ' в поле "до"',
        });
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

  useEffect(() => {
    validateForm();
    onSelect(formData);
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
            min={1}
            max={5}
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
            min={1}
            max={10}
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
