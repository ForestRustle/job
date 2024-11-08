'use client';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import WorkPlaceItem from './WorkPlaceItem/WorkPlaceItem';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addWorkPlace } from '@/store/workPlaceSlice';
import { updatePage3 } from '@/store/resumeDataSlice';
import styles from './Experience.module.scss';
import { regexLetterNumberSymbol, regexText } from '@/regex';
import { errorMaxSymbols, errorMinSymbols, errorSymbol } from '@/error';

const Experience = () => {
  const dispatch = useDispatch();

  const allData = useSelector((state) => state.resumeData);
  console.log(allData);

  const storeData = useSelector((state) => state.resumeData.page3);
  const [formData, setFormData] = useState({
    noExperience: storeData.noExperience || '',
    workPeriods: storeData.workPeriods || [],
  });
  const workPlace = useSelector(({ workPlace }) => workPlace);
  const [disabled, setDisabled] = useState(false);
  const [errors, setErrors] = useState([]);
  const [periodErrors, setPeriodErrors] = useState({
    startMonth: false,
    startYear: false,
    endMonth: false,
    endYear: false,
  });
  useEffect(() => {
    storeData.noExperience === '' ? setDisabled(false) : setDisabled(true);
  }, []);

  const handleDisabled = (e) => {
    setDisabled(!disabled);
    const value = e.target.checked ? 'Без опыта' : '';
    if (value === '') {
      validateForm();
    } else {
      setErrors([]);
      setPeriodErrors({
        startMonth: false,
        startYear: false,
        endMonth: false,
        endYear: false,
      });
    }
    setFormData((prevFormData) => ({
      ...prevFormData,
      noExperience: value,
      workPeriods: value ? [] : prevFormData.workPeriods,
    }));
  };

  const handleAddWorkPlace = (e) => {
    e.preventDefault();
    dispatch(addWorkPlace());
  };

  const validateForm = () => {
    const newErrors = [];
    if (formData.noExperience === 'Без опыта') {
      return true;
    }
    // const regex = /^[A-Za-zА-Яа-яЁё0-9\s\-,.!@#$%^&*()_+=[\]{};:'"<>?]*$/;

    if (!formData.noExperience && formData.workPeriods.length === 0) {
      return alert(
        'Добавьте хотя бы одно место работы или выберите "Без опыта"'
      );
      // newErrors.push({
      //   id: 'experience',
      //   text: 'Добавьте хотя бы одно место работы или выберите "Без опыта"',
      // });
    }

    // Валидация каждого WorkPlaceItem
    formData.workPeriods.forEach((workPeriod, index) => {
      // company
      if (workPeriod.startMonth === '') {
        newErrors.push({
          id: `timePeriod_${index}`,
          text: '',
        });
        setPeriodErrors((prev) => ({ ...prev, startMonth: true }));
      }
      if (workPeriod.startYear === '') {
        newErrors.push({
          id: `timePeriod_${index}`,
          text: '',
        });
        setPeriodErrors((prev) => ({ ...prev, startYear: true }));
      }
      if (workPeriod.endMonth === '' && !workPeriod.presenttime) {
        newErrors.push({
          id: `timePeriod_${index}`,
          text: '',
        });
        setPeriodErrors((prev) => ({ ...prev, endMonth: true }));
      }
      if (workPeriod.endYear === '' && !workPeriod.presenttime) {
        newErrors.push({
          id: `timePeriod_${index}`,
          text: '',
        });
        setPeriodErrors((prev) => ({ ...prev, endYear: true }));
      }
      if (!workPeriod.company_name) {
        newErrors.push({
          id: `company_name_${index}`,
          text: '',
        });
      }
      if (
        workPeriod.company_name &&
        (workPeriod.company_name.startsWith('-') ||
          workPeriod.company_name.endsWith('-'))
      ) {
        newErrors.push({
          id: `company_name_${index}`,
          text: errorSymbol + ': дефис вначале или конце строки',
          // text: 'Удалите дефисы в начале и конце строки',
        });
      }
      if (workPeriod.company_name && workPeriod.company_name.length > 100) {
        newErrors.push({
          id: `company_name_${index}`,
          text: errorMaxSymbols(100),
          // text: 'Введите не более 100 символов',
        });
      }
      if (
        workPeriod.company_name &&
        (!regexLetterNumberSymbol.test(workPeriod.company_name) ||
          !regexText.test(workPeriod.company_name))
      ) {
        newErrors.push({
          id: `company_name_${index}`,
          text: errorSymbol,
          // text: 'Некорректное значение в поле',
        });
      }
      // profession
      if (!workPeriod.profession) {
        newErrors.push({
          id: `profession_${index}`,
          text: '',
        });
      }
      if (
        workPeriod.profession &&
        (!regexLetterNumberSymbol.test(workPeriod.profession) ||
          !regexText.test(workPeriod.profession))
      ) {
        newErrors.push({
          id: `profession_${index}`,
          text: errorSymbol,
        });
      }
      if (workPeriod.profession && workPeriod.profession.length > 100) {
        newErrors.push({
          id: `profession_${index}`,
          text: errorMaxSymbols(100),
        });
      }
      if (
        !workPeriod.responsibilities ||
        workPeriod.responsibilities.length < 50
      ) {
        newErrors.push({
          id: `responsibilities_${index}`,
          text: errorMinSymbols(50),
          // text: 'Введите не менее 50 символов',
        });
      }
      if (
        workPeriod.responsibilities &&
        workPeriod.responsibilities.length > 1000
      ) {
        newErrors.push({
          id: `responsibilities_${index}`,
          text: errorMaxSymbols(1000),
          // text: 'Введите не более 1000 символов',
        });
      }
      if (
        workPeriod.responsibilities &&
        (!regexLetterNumberSymbol.test(workPeriod.responsibilities) ||
          !regexText.test(workPeriod.responsibilities))
      ) {
        newErrors.push({
          id: `responsibilities_${index}`,
          text: errorSymbol,
          // text: 'Некорректное значение в поле',
        });
      }
      if (workPeriod.achievements && workPeriod.achievements.length < 50) {
        newErrors.push({
          id: `achievements_${index}`,
          text: errorMinSymbols(50),
          // text: 'Введите не менее 50 символов',
        });
      }
      if (workPeriod.achievements && workPeriod.achievements.length > 1000) {
        newErrors.push({
          id: `achievements_${index}`,
          text: errorMaxSymbols(1000),
          // text: 'Введите не более 1000 символов',
        });
      }
      if (
        workPeriod.achievements &&
        (!regexLetterNumberSymbol.test(workPeriod.achievements) ||
          !regexText.test(workPeriod.achievements))
      ) {
        newErrors.push({
          id: `achievements_${index}`,
          text: errorSymbol,
          // text: 'Некорректное значение в поле',
        });
      }
    });

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleNext = () => {
    const isValid = validateForm();
    if (isValid) {
      dispatch(updatePage3(formData));
    }
    return isValid;
  };

  const handleBack = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    dispatch(updatePage3(formData));

    return true;
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  return (
    <div className={styles.form__page3}>
      <div className={styles.formbox}>
        <div className={styles.wrapCheckbox}>
          <FormCheckbox
            array={['Без опыта']}
            nameCheckbox="experience"
            id="experience"
            onChange={handleDisabled}
            selectedValues={formData.noExperience}
          />
          {errors.find((error) => error.id === 'experience') && (
            <ErrorMessage
              text={errors.find((error) => error.id === 'experience').text}
            />
          )}
        </div>

        {workPlace.workCounts.map((count) => (
          <WorkPlaceItem
            key={count}
            count={count}
            disabled={disabled}
            multiply={workPlace.multiply}
            formData={formData}
            setFormData={setFormData}
            errors={errors}
            setErrors={setErrors}
            periodErrors={periodErrors}
            setPeriodErrors={setPeriodErrors}
          />
        ))}
        <button
          id="addButton"
          onClick={handleAddWorkPlace}
          className={styles.addButton}
          disabled={disabled}
        >
          Добавить место работы
        </button>
      </div>
      <FormButton
        // добавить вызов функции проверки и записи
        onClickNext={handleNext}
        onClickBack={handleBack}
      />
    </div>
  );
};

export default Experience;
