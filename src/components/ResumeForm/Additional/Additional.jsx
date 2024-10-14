import React, { useState, useEffect } from 'react';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormInput from '@/components/UI/Form/FormInput/FormInput';
import FormSelect from '@/components/UI/Form/FormSelect/FormSelect';
import Tooltip from '@/components/UI/Tooltip/Tooltip';
import { useDispatch, useSelector } from 'react-redux';
import {
  addCourse,
  deleteCourse,
  addPortfolio,
  deletePortfolio,
  addLanguage,
  deleteLanguage,
  updateLanguage,
  updateCourse,
  updatePortfolio,
} from '@/store/formDataSlice';
import { updatePage5 } from '@/store/resumeDataSlice';
import styles from './Additional.module.scss';
import { regexUrl, regexText } from '@/regex';

const Additional = () => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.formData);
  const birthDate = useSelector((state) => state.resumeData.page2.birthDate);
  const [errors, setErrors] = useState({});

  // Validate form
  const validateForm = () => {
    let newErrors = {};
    let isValid = true;

    // Валидация языков
    formData.languages.forEach((language, index) => {
      if (language.level && !language.language) {
        newErrors[`language-${index}`] = 'Пожалуйста, выберите язык';
        isValid = false;
      }
      if (language.language && !language.level) {
        newErrors[`level-${index}`] = 'Пожалуйста, выберите уровень языка';
        isValid = false;
      }
    });

    // Валидация курсов
    formData.courses.forEach((course, index) => {
      const { institute, faculty, speciality, year } = course;

      // Проверяем, если хотя бы одно поле заполнено
      if (institute || faculty || speciality || year) {
        if (!institute) {
          newErrors[`institute-${index}`] =
            'Пожалуйста, укажите учебное заведение';
          isValid = false;
        }
        if (!faculty) {
          newErrors[`faculty-${index}`] = 'Пожалуйста, укажите факультет';
          isValid = false;
        }
        if (!speciality) {
          newErrors[`speciality-${index}`] =
            'Пожалуйста, укажите специальность';
          isValid = false;
        }
        if (!year) {
          newErrors[`year-${index}`] = 'Пожалуйста, укажите год окончания';
          isValid = false;
        } else {
          const birthYear = new Date(birthDate).getFullYear();
          if (year < birthYear) {
            newErrors[`year-${index}`] = 'Год окончания не может быть раньше года рождения';
            isValid = false;
          }
        }
      }
    });

    // Валидация ссылки портфолио
    formData.portfolios.forEach((portfolio, index) => {
      if (
        portfolio.url &&
        !regexUrl.test(portfolio.url)
      ) {
        newErrors[`portfolio-link-${index}`] =
          'Пожалуйста, введите корректную ссылку';
        isValid = false;
      }
    });

    setErrors(newErrors);

    return isValid && Object.keys(newErrors).length === 0;
  };

  const languages = [
    'Русский',
    'Английский',
    'Китайский',
    'Немецкий',
    'Французский',
    'Турецкий',
    'Итальянский',
    'Португальский',
    'Арабский',
    'Корейский',
    'Японский',
  ];
  const languageLevels = [
    'Начальный',
    'Средний',
    'Продвинутый',
    'В совершенстве',
    'Родной',
  ];

  const handleAddLanguage = (e) => {
    e.preventDefault();
    dispatch(addLanguage());
  };

  const handleAddCourse = (e) => {
    e.preventDefault();
    dispatch(addCourse());
  };

  const handleAddPortfolio = (e) => {
    e.preventDefault();
    dispatch(addPortfolio());
  };

  const handleDeleteLanguage = (index) => {
    if (formData.languages.length > 1) {
      dispatch(deleteLanguage(index));
    }
  };

  const handleDeleteCourse = (index, courseId) => {
    if (formData.courses.length > 1) {
      dispatch(deleteCourse(courseId));
    }
  };

  const handleDeletePortfolio = (index, portfolioId) => {
    if (formData.portfolios.length > 1) {
      dispatch(deletePortfolio(portfolioId));
    }
  };

  const handleChange = (e, index, key) => {
    let value = e.target.value;

    value = value.trim();

    value = value.replace(/\s{2,}/g, ' ');

    const capitalizedValue = value.charAt(0).toUpperCase() + value.slice(1);

    dispatch(
      updateCourse({
        index,
        key,
        value: capitalizedValue,
      })
    );
    // Сбрасываем ошибку для этого поля
    setErrors((prevErrors) => ({ ...prevErrors, [`${key}-${index}`]: '' }));
  };

  const handleFileChange = (e, index, type) => {
    const file = e.target.files[0];
    if (file) {
      if (type === 'certificate') {
        dispatch(updateCourse({ index, key: 'certificate', value: file }));
      } else if (type === 'portfolio') {
        dispatch(updatePortfolio({ index, key: 'file', value: file }));
      }
    }
  };

  const handleClickFileInput = (event, id) => {
    event.preventDefault();
    document.getElementById(id)?.click();
  };

  const handleRemoveFile = (type, index) => {
    if (type === 'certificate') {
      dispatch(updateCourse({ index, key: 'certificate', value: null }));
    } else if (type === 'portfolio') {
      dispatch(updatePortfolio({ index, key: 'file', value: null }));
    }
  };

  const years = [];
  for (
    let i = new Date().getFullYear() + 10;
    i !== new Date(1970, 0, 1).getFullYear() - 1;
    i--
  ) {
    years.push(i);
  }

  const handleNext = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    const isValid = validateForm();

    if (isValid) {
      dispatch(updatePage5(formData));
    }
    return isValid;
  };

  const handleYearChange = (selectedValue, index) => {
    const birthYear = new Date(birthDate).getFullYear();
    if (selectedValue < birthYear) {
      alert('Год окончания не может быть раньше года рождения');
      return;
    }
    dispatch(
      updateCourse({ index, key: 'year', value: selectedValue })
    );
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  return (
    <div className={styles.form__page4}>
      {formData.languages.map((language, index) => (
        <div
          key={index}
          className={`${styles.box} ${
            formData.languages.length > 1 ? styles.showDelete : ''
          }`}
        >
          <div className={styles.label__wrap}>
            <label>Владение языками</label>
            <div className={styles.period__line}></div>
            {formData.languages.length > 1 && (
              <button
                className={styles.period__btnwrap}
                onClick={(e) => {
                  e.preventDefault();
                  handleDeleteLanguage(index);
                }}
              >
                <img
                  className={styles.label__deletebtn}
                  src="/images/form/delete.svg"
                  alt="Delete"
                />
              </button>
            )}
          </div>
          <div className={styles.languageContainer}>
            <FormSelect
              array={languages}
              label="Язык"
              className={styles.date}
              id={`language-${index}`}
              name={`language-${index}`}
              value={language.language}
              onChange={(selectedValue) =>
                dispatch(
                  updateLanguage({
                    index,
                    key: 'language',
                    value: selectedValue,
                  })
                )
              }
            />
            {errors[`language-${index}`] && (
              <p className={styles.errorInput}>{errors[`language-${index}`]}</p>
            )}
            <FormSelect
              array={languageLevels}
              label="Уровень"
              className={styles.date}
              id={`level-${index}`}
              name={`level-${index}`}
              value={language.level}
              onChange={(selectedValue) =>
                dispatch(
                  updateLanguage({
                    index,
                    key: 'level',
                    value: selectedValue,
                  })
                )
              }
            />
            {errors[`level-${index}`] && (
              <p className={styles.errorInput}>{errors[`level-${index}`]}</p>
            )}
          </div>
        </div>
      ))}
      <button
        id="addLanguageButton"
        onClick={handleAddLanguage}
        type="button"
        className={styles.addButton}
      >
        Добавить язык
      </button>

      {formData.courses.map((course, index) => (
        <div
          key={index}
          className={`${styles.box} ${
            formData.courses.length > 1 ? styles.showDelete : ''
          }`}
        >
          <div className={styles.label__wrap}>
            <label>Повышение квалификации и курсы</label>
            <div className={styles.period__line}></div>
            {formData.courses.length > 1 && (
              <button
                className={styles.period__btnwrap}
                onClick={(e) => {
                  e.preventDefault();
                  handleDeleteCourse(index, course.id);
                }}
              >
                <img
                  className={styles.label__deletebtn}
                  src="/images/form/delete.svg"
                  alt="Delete"
                />
              </button>
            )}
          </div>
          <FormInput
            id={`institute-${index}`}
            label="Учебное заведение"
            type="text"
            inputName={`institute-${index}`}
            value={course.institute}
            isCleanedInput={true}
            onChange={(e) => handleChange(e, index, 'institute')}
            className={errors[`institute-${index}`] ? styles.errorInput : ''}
          />
          {errors[`institute-${index}`] && (
            <p className={styles.errorInput}>{errors[`institute-${index}`]}</p>
          )}
          <FormInput
            id={`faculty-${index}`}
            label="Факультет"
            type="text"
            inputName={`faculty-${index}`}
            value={course.faculty}
            isCleanedInput={true}
            onChange={(e) => handleChange(e, index, 'faculty')}
            className={errors[`faculty-${index}`] ? styles.errorInput : ''}
          />
          {errors[`faculty-${index}`] && (
            <p className={styles.errorInput}>{errors[`faculty-${index}`]}</p>
          )}
          <FormInput
            id={`speciality-${index}`}
            label="Специальность"
            type="text"
            inputName={`speciality-${index}`}
            value={course.speciality}
            isCleanedInput={true}
            onChange={(e) => handleChange(e, index, 'speciality')}
            className={errors[`speciality-${index}`] ? styles.errorInput : ''}
          />
          {errors[`speciality-${index}`] && (
            <p className={styles.errorInput}>{errors[`speciality-${index}`]}</p>
          )}
          <div className={styles.year}>
            <label htmlFor="year" className={styles.year__label}>
              Год окончания
            </label>
            <div className={styles.year__box}>
              <FormSelect
                array={years}
                className={styles.year__item}
                value={course.year}
                onChange={(selectedValue) => handleYearChange(selectedValue, index)}
              />
              <Tooltip text="Если еще учитесь, укажите примерный год окончания" />
              {errors[`year-${index}`] && (
                <p className={styles.error}>{errors[`year-${index}`]}</p>
              )}
            </div>
            <button
              onClick={(e) =>
                handleClickFileInput(e, `certificate-upload-${index}`)
              }
              className={styles.attachmentButton}
              type="button"
            >
              <img src="/images/form/clip.svg" alt="Attachment" />
              {course.certificate ? (
                <span className={styles.fileInfo}>
                  {course.certificate.name}
                  <button
                    type="button"
                    className={styles.removeFileButton}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFile('certificate', index);
                    }}
                  >
                    <img
                      className={styles.removeFileIcon}
                      src="/images/form/cleanInput.svg"
                      alt="Remove"
                    />
                  </button>
                </span>
              ) : (
                'Прикрепить сертификат'
              )}
            </button>
            <input
              id={`certificate-upload-${index}`}
              type="file"
              accept=".pdf, .doc, .docx, .jpg, .jpeg, .png"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.target.files[0];
                if (file.size > 6 * 1024 * 1024) {
                  alert('Файл должен быть не более 6МБ');
                  return;
                }
                handleFileChange(e, index, 'certificate');
              }}
            />
          </div>
        </div>
      ))}
      <button
        id="addCourseButton"
        onClick={handleAddCourse}
        type="button"
        className={styles.addButton}
      >
        Добавить курс
      </button>

      {formData.portfolios.map((portfolio, index) => (
        <div
          key={index}
          className={`${styles.box} ${
            formData.portfolios.length > 1 ? styles.showDelete : ''
          }`}
        >
          <div className={styles.label__wrap}>
            <label>Портфолио</label>
            <div className={styles.period__line}></div>
            {formData.portfolios.length > 1 && (
              <button
                className={styles.period__btnwrap}
                onClick={(e) => {
                  e.preventDefault();
                  handleDeletePortfolio(index, portfolio.id);
                }}
              >
                <img
                  className={styles.label__deletebtn}
                  src="/images/form/delete.svg"
                  alt="Delete"
                />
              </button>
            )}
          </div>
          <FormInput
            id={`portfolio-link-${index}`}
            label="Ссылка"
            type="text"
            placeholder="Введите адрес"
            inputName={`portfolio-link-${index}`}
            value={portfolio.url || ''}
            onChange={(e) =>
              dispatch(
                updatePortfolio({
                  index,
                  key: 'url',
                  value: e.target.value,
                })
              )
            }
            className={
              errors[`portfolio-link-${index}`] ? styles.errorInput : ''
            }
          />
          {errors[`portfolio-link-${index}`] && (
            <p className={styles.errorInput}>
              {errors[`portfolio-link-${index}`]}
            </p>
          )}
          <button
            onClick={(e) =>
              handleClickFileInput(e, `portfolio-upload-${index}`)
            }
            className={styles.attachmentButton}
            type="button"
          >
            <img src="/images/form/clip.svg" alt="Attachment" />
            {portfolio.file ? (
              <span className={styles.fileInfo}>
                {portfolio.file.name}
                <button
                  type="button"
                  className={styles.removeFileButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveFile('portfolio', index);
                  }}
                >
                  <img
                    className={styles.removeFileIcon}
                    src="/images/form/cleanInput.svg"
                    alt="Remove"
                  />
                </button>
              </span>
            ) : (
              'Файл'
            )}
          </button>
          <input
            id={`portfolio-upload-${index}`}
            type="file"
            accept=".pdf, .doc, .docx, .jpg, .jpeg, .png"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files[0];
              if (file.size > 6 * 1024 * 1024) {
                alert('Файл должен быть не более 6МБ');
                return;
              }
              handleFileChange(e, index, 'portfolio');
            }}
          />
          <textarea
            id={`portfolio-description-${index}`}
            label="Описание"
            type="text"
            inputName={`portfolio-description-${index}`}
            value={portfolio.description}
            onChange={(e) =>
              dispatch(
                updatePortfolio({
                  index,
                  key: 'description',
                  value: e.target.value,
                })
              )
            }
            className={styles.portfolioDescription}
          />
        </div>
      ))}
      <button
        id="addPortfolioButton"
        onClick={handleAddPortfolio}
        type="button"
        className={styles.addButton}
      >
        Добавить портфолио
      </button>

      <div>
        <FormButton onClickNext={handleNext} />
      </div>
    </div>
  );
};

export default Additional;
