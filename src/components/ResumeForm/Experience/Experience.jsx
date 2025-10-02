// нерабочий новый код

'use client';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import WorkPlaceItem from './WorkPlaceItem/WorkPlaceItem';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './Experience.module.scss';
import { regexLetterNumberSymbol, regexText } from '@/regex';
import { errorMaxSymbols, errorMinSymbols, errorSymbol, errorXSSDetected } from '@/error';
import { initXSSProtection, hasXSSPatternsSync } from '@/utils/xssProtection';
import {
  addExperience,
  deleteExperience,
  deleteResumeExperience,
  patchResume,
  patchResumeExperience,
  postResumeExperience,
  updateExperience,
  updateResume,
} from '@/store/API/resumeSlice';
import { useDivideIntoParagraphs } from '@/hooks/useDivideIntoParagraphs';
import { normalizeText } from '@/helpers/normalizeText';

const Experience = () => {
  const dispatch = useDispatch();

  const resumeStoreData = useSelector((state) => state.resume.resume);


  const [formData, setFormData] = useState(resumeStoreData || null);

  const defaultWorkPlace = {
    id: null,
    responsibility: null,
    achievements: null,
    start_month: null,
    start_year: null,
    end_month: null,
    end_year: null,
    to_date: false,
    company_name: null,
    profession: null,
    resume: null,
  };

  useEffect(() => {
    console.log("resumeStoreData changed:", resumeStoreData.no_experience, formData.no_experience);
    if (resumeStoreData && typeof resumeStoreData === 'object') {
      setFormData({
        id: resumeStoreData.id || null,
        no_experience: !!resumeStoreData.no_experience,
        experience: resumeStoreData.no_experience
          ? []
          : Array.isArray(resumeStoreData.experience)
            ? resumeStoreData.experience.length > 0
              ? resumeStoreData.experience
              : [defaultWorkPlace]
            : [defaultWorkPlace],
      });

      // Инициализируем periodErrors для каждого элемента experience
      const experienceArray = resumeStoreData.no_experience
        ? []
        : Array.isArray(resumeStoreData.experience)
          ? resumeStoreData.experience.length > 0
            ? resumeStoreData.experience
            : [defaultWorkPlace]
          : [defaultWorkPlace];

      const initialPeriodErrors = experienceArray.map(() => ({
        start_month: false,
        start_year: false,
        end_month: false,
        end_year: false,
      }));

      setPeriodErrors(initialPeriodErrors);
    }
  }, [resumeStoreData]);



  const [disabled, setDisabled] = useState(!!resumeStoreData.no_experience);
  const [errors, setErrors] = useState([]);
  const [periodErrors, setPeriodErrors] = useState([]);

  useEffect(() => {
    setDisabled(!!resumeStoreData.no_experience);
  }, [resumeStoreData.no_experience]);

  // Инициализация XSS защиты
  useEffect(() => {
    const initProtection = async () => {
      await initXSSProtection()
    };
    initProtection();
  }, []);

  const [checkboxValue, setCheckboxValue] = useState({
    no_experience: resumeStoreData.no_experience ? ['Без опыта'] : [],
  });

  useEffect(() => {
    setCheckboxValue({
      no_experience: resumeStoreData.no_experience ? ['Без опыта'] : [],
    });
  }, [resumeStoreData.no_experience]);

  const handleDisabled = (e) => {
    setDisabled(e.target.checked);
    const value = e.target.checked ? ['Без опыта'] : [''];
    if (value === '') {
      // Выполняем валидацию в следующем тике, чтобы избежать setState во время рендера
      setTimeout(() => validateForm(), 0);
    } else {
      setErrors([]);
      setPeriodErrors([{
        start_month: false,
        start_year: false,
        end_month: false,
        end_year: false,
      }]);
    }
    setFormData((prevFormData) => ({
      ...prevFormData,
      no_experience: e.target.checked,
      experience: value
        ? [
          {
            id: null,
            responsibility: null,
            achievements: null,
            start_month: null,
            start_year: null,
            end_month: null,
            end_year: null,
            to_date: false,
            company_name: null,
            profession: null,
            resume: null,
          },
        ]
        : prevFormData.experience,
    }));
    setCheckboxValue((prev) => {
      return {
        ...prev,
        no_experience: value,
      };
    });

    dispatch(updateResume({ key: 'no_experience', data: e.target.checked }));
  };


  const handleAddWorkPlace = e => {
    e.preventDefault();
    dispatch(addExperience());
    // Добавляем новый объект periodErrors для нового места работы
    setPeriodErrors(prev => [...prev, {
      start_month: false,
      start_year: false,
      end_month: false,
      end_year: false,
    }]);
  };

  const handleDeleteWorkPlace = (count, id) => {
    dispatch(deleteExperience(count));
    // Удаляем соответствующий элемент из periodErrors
    setPeriodErrors(prev => prev.filter((_, index) => index !== count));
    if (id !== null && id !== '') {
      dispatch(deleteResumeExperience(id));
    }
  };

  // Функция для обновления periodErrors конкретного элемента
  const updatePeriodErrors = (index, errorData) => {
    setPeriodErrors(prev => {
      const newErrors = [...prev];
      if (newErrors[index]) {
        const updatedItem = { ...newErrors[index], ...errorData };
        const hasChanges = Object.keys(errorData).some(
          key => newErrors[index][key] !== updatedItem[key]
        );
        if (hasChanges) {
          newErrors[index] = updatedItem;
          return newErrors;
        }
      }
      return prev;
    });
  };

  const validateForm = () => {
    // Очищаем ошибки перед валидацией
    setErrors([]);

    const newErrors = [];
    if (formData.no_experience === true) {
      return true;
    }

    if (!resumeStoreData.no_experience && resumeStoreData.experience.length === 0) {
      return alert(
        'Добавьте хотя бы одно место работы или выберите "Без опыта"'
      );
    }

    // Валидация каждого WorkPlaceItem
    resumeStoreData.experience.forEach((workPeriod, index) => {
      // company
      if (workPeriod.start_month === '') {
        newErrors.push({
          id: `timePeriod_${index}`,
          text: '',
        });
        updatePeriodErrors(index, { start_month: true });
      }
      if (workPeriod.start_year === '') {
        newErrors.push({
          id: `timePeriod_${index}`,
          text: '',
        });
        updatePeriodErrors(index, { start_year: true });
      }
      if (!workPeriod.end_month && !workPeriod.to_date) {
        newErrors.push({
          id: `timePeriod_${index}`,
          text: '',
        });
        updatePeriodErrors(index, { end_month: true });
      }
      if (!workPeriod.end_year && !workPeriod.to_date) {
        newErrors.push({
          id: `timePeriod_${index}`,
          text: '',
        });
        updatePeriodErrors(index, { end_year: true });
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
      if (!workPeriod.responsibility || workPeriod.responsibility.length < 50) {
        newErrors.push({
          id: `responsibility_${index}`,
          text: errorMinSymbols(50),
          // text: 'Введите не менее 50 символов',
        });
      }

      // XSS проверка для обязанностей
      if (workPeriod.responsibility && hasXSSPatternsSync(workPeriod.responsibility)) {
        newErrors.push({
          id: `responsibility_${index}`,
          text: errorXSSDetected,
        });
      }

      if (
        workPeriod.responsibility &&
        workPeriod.responsibility.length > 3000
      ) {
        newErrors.push({
          id: `responsibility_${index}`,
          text: errorMaxSymbols(3000),
        });
      }

      if (workPeriod.achievements && workPeriod.achievements.length < 50) {
        newErrors.push({
          id: `achievements_${index}`,
          text: errorMinSymbols(50),
        });
      }

      // XSS проверка для достижений
      if (workPeriod.achievements && hasXSSPatternsSync(workPeriod.achievements)) {
        newErrors.push({
          id: `achievements_${index}`,
          text: errorXSSDetected,
        });
      }

      if (workPeriod.achievements && workPeriod.achievements.length > 3000) {
        newErrors.push({
          id: `achievements_${index}`,
          text: errorMaxSymbols(3000),
        });
      }

    });

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const [requestErrors, setRequestErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);



  const handleNext = async () => {
    setIsSubmitting(true);
    setRequestErrors([]);

    if (formData.no_experience) {
      const hasPreviousExperience = Array.isArray(resumeStoreData.experience) && resumeStoreData.experience.some(item => Boolean(item?.id));
      if (!hasPreviousExperience) {
        setIsSubmitting(false);
        return true;
      }
      try {
        await dispatch(patchResume({
          id_resume: formData.id,
          data: { no_experience: true }
        }))
          .unwrap();
      }
      catch (error) {
        console.log("Error patching resume:", error);
        setIsSubmitting(false);
        return false;
      }
      dispatch(updateResume({ key: 'no_experience', data: true }));
      dispatch(updateResume({ key: 'experience', data: [] }));
      setIsSubmitting(false);
      return true;
    }

    const isValid = validateForm();
    if (!isValid) {
      return false;
    }

    if (formData.id) {
      console.log("Updating no_experience to false");
      try {
        await dispatch(patchResume({
          id_resume: formData.id,
          data: { no_experience: false }
        })).unwrap();
        dispatch(updateResume({ key: 'no_experience', data: false }));
      }
      catch (error) {
        console.log("Error patching resume:", error);
        return false;
      }
    }

    let hasError = false;
    for (let i = 0; i < resumeStoreData.experience.length; i++) {
      const item = resumeStoreData.experience[i];
      const normalizedResponsibility = normalizeText(item.responsibility || '', { preserveLineBreaks: true });
      const normalizedAchievements = normalizeText(item.achievements || '', { preserveLineBreaks: true });
      const normalizedCompanyName = normalizeText(item.company_name || '', { preserveLineBreaks: true });
      const normalizedProfession = normalizeText(item.profession || '', { preserveLineBreaks: true });

      const fetchData = {
        responsibility: useDivideIntoParagraphs(normalizedResponsibility),
        achievements: useDivideIntoParagraphs(normalizedAchievements),
        start_month: item.start_month,
        start_year: item.start_year,
        to_date: item.to_date,
        company_name: normalizedCompanyName,
        profession: normalizedProfession,
        resume: formData.id,
        ...(item.to_date === true ? {
          end_month: null,
          end_year: null,
        } : {
          end_month: item.end_month,
          end_year: item.end_year,
        }),
      };
      let res;
      if (item.id) {
        res = await dispatch(patchResumeExperience({ id_resume: item.id, data: fetchData }));
      } else {
        res = await dispatch(postResumeExperience(fetchData));
        if (res.payload && res.payload.id) {
          dispatch(
            updateExperience({
              index: i,
              key: "id",
              value: res.payload.id,
            })
          );
        }
      }
      if (res?.error) {
        console.log("res.error", res?.error)
        hasError = true;
        setRequestErrors(prev => [...prev, i]);
      }
    }

    if (hasError) {
      return false;
    }

    setIsSubmitting(false);
    return true;
  };


  const handleBack = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    return true;
  };

  if (!formData) return null;

  return (
    <div className={styles.form__page3}>
      <div className={styles.formbox}>
        <div className={styles.wrapCheckbox}>
          <FormCheckbox
            array={['Без опыта']}
            nameCheckbox="experience"
            id="experience"
            onChange={handleDisabled}
            selectedValues={checkboxValue.no_experience}
          />
          {errors.find((error) => error.id === 'experience') && (
            <ErrorMessage
              text={errors.find((error) => error.id === 'experience').text}
            />
          )}
        </div>

        {resumeStoreData.experience.map((item, index) => {
          return (
            <WorkPlaceItem
              key={item.id || `experience-${index}`}
              count={index}
              disabled={disabled}
              multiply={resumeStoreData.experience.length > 1}
              errors={errors}
              setErrors={setErrors}
              periodErrors={periodErrors[index] || {
                start_month: false,
                start_year: false,
                end_month: false,
                end_year: false,
              }}
              setPeriodErrors={(errorData) => updatePeriodErrors(index, errorData)}
              handleDelete={handleDeleteWorkPlace}
              className={requestErrors.includes(index) ? styles.errorInput : ""}
            />
          );
        })}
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
        disabled={isSubmitting || requestErrors.length > 0 || errors.length > 0}
      />
    </div>
  );
};

export default Experience;


