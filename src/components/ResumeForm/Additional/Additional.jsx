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
} from '@/store/API/resumeSlice';
import { updatePage5 } from '@/store/resumeDataSlice';
import styles from './Additional.module.scss';
import { regexUrl, regexText, regexLetterNumberSymbol } from '@/regex';
import ErrorMessage from '@/components/UI/ErrorMessage/ErrorMessage';
import {
  errorEmpty,
  errorFileFormat,
  errorFileSize,
  errorMaxSymbols,
  errorMinSymbols,
  errorSymbol,
  errorUrlFormat,
} from '@/error';

const Additional = () => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.resume.resume);
  // const formData = useSelector((state) => state.formData);

  const birthDate = useSelector((state) => state.resume.resume.birthDate);
  // const [formData, setFormData] = useState({
  //   id: resumeStoreData.id || null,
  //   language: resumeStoreData.language || [
  //     {
  //       id: null, //integer
  //       language: null, //integer
  //       language_level: null, //integer
  //       resume: null, //integer
  //       vacancy: null, //integer
  //     },
  //   ],
  //   training: resumeStoreData.training || [
  //     {
  //       id: null, //integer
  //       institute_name: null,
  //       faculty: null,
  //       profession: null,
  //       training_end_year: null, //integer
  //       certificate: null,
  //       resume: null, //integer
  //     },
  //   ],
  //   portfolio: resumeStoreData.portfolio || [
  //     {
  //       id: null, //integer
  //       portfolio_description: null,
  //       portfolio_link: null,
  //       portfolio_file: null,
  //       resume: null, //integer
  //     },
  //   ],
  // });
  const [errors, setErrors] = useState({});
  const validTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/jpeg',
    'image/jpg',
    'image/png',
  ];
  const birthYear = new Date(birthDate).getFullYear();

  // Validate form
  const validateForm = () => {
    let newErrors = {};
    let isValid = true;

    // Валидация языков
    formData.language.forEach((language, index) => {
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
    formData.training.forEach((course, index) => {
      const { institute, faculty, speciality, year } = course;

      // Проверяем, если хотя бы одно поле заполнено
      if (institute || faculty || speciality || year) {
        if (!institute) {
          newErrors[`institute-${index}`] =
            // 'Пожалуйста, укажите учебное заведение';
            errorEmpty;
          isValid = false;
        } else {
          if (!regexLetterNumberSymbol.test(institute)) {
            newErrors[`institute-${index}`] = errorSymbol;
            isValid = false;
          }
          if (institute.length > 100) {
            newErrors[`institute-${index}`] = errorMaxSymbols(100);
            isValid = false;
          }
        }
        if (!faculty) {
          newErrors[`faculty-${index}`] = errorEmpty;
          // 'Пожалуйста, укажите факультет';
          isValid = false;
        } else {
          if (!regexLetterNumberSymbol.test(faculty)) {
            newErrors[`faculty-${index}`] = errorSymbol;
            isValid = false;
          }
          if (faculty.length > 50) {
            newErrors[`faculty-${index}`] = errorMaxSymbols(50);
            isValid = false;
          }
        }
        if (!speciality) {
          newErrors[`speciality-${index}`] = errorEmpty;
          isValid = false;
        } else {
          if (!regexLetterNumberSymbol.test(speciality)) {
            newErrors[`speciality-${index}`] = errorSymbol;
            isValid = false;
          }
          if (speciality.length > 50) {
            newErrors[`speciality-${index}`] = errorMaxSymbols(50);
            isValid = false;
          }
        }
        if (!year) {
          newErrors[`year-${index}`] = errorEmpty;
          // 'Пожалуйста, укажите год окончания';
          isValid = false;
        } else {
          const birthYear = new Date(birthDate).getFullYear();
          if (year < birthYear) {
            newErrors[`year-${index}`] =
              'Год окончания не может быть раньше года рождения';
            isValid = false;
          }
        }
      }
    });

    // Валидация ссылки портфолио
    formData.portfolio.forEach((portfolio, index) => {
      if (portfolio.url && !regexUrl.test(portfolio.url)) {
        newErrors[`portfolio-link-${index}`] = errorUrlFormat;
        isValid = false;
      }
      if (!regexLetterNumberSymbol.test(portfolio.description)) {
        newErrors[`portfolio-description-${index}`] = errorSymbol;
        isValid = false;
      }
      if (
        portfolio.description.length > 0 &&
        portfolio.description.length < 50
      ) {
        newErrors[`portfolio-description-${index}`] = errorMinSymbols(50);
        isValid = false;
      }
      if (portfolio.description.length > 1000) {
        newErrors[`portfolio-description-${index}`] = errorMaxSymbols(1000);
        isValid = false;
      }
    });

    setErrors(newErrors);

    return isValid && Object.keys(newErrors).length === 0;
  };

  const language = [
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
    if (formData.language.length > 1) {
      dispatch(deleteLanguage(index));
    }
  };

  const handleDeleteCourse = (index, courseId) => {
    if (formData.training.length > 1) {
      dispatch(deleteCourse(courseId));
    }
  };

  const handleDeletePortfolio = (index, portfolioId) => {
    if (formData.portfolio.length > 1) {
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

  const handleBack = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    dispatch(updatePage5(formData));

    return true;
  };
  // onClickBack={handleBack}

  const handleYearChange = (selectedValue, index) => {
    const birthYear = new Date(birthDate).getFullYear();
    if (selectedValue < birthYear) {
      alert('Год окончания не может быть раньше года рождения');
      return;
    }
    dispatch(updateCourse({ index, key: 'year', value: selectedValue }));
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  return (
    <div className={styles.form__page4}>
      {formData.language.map((language, index) => (
        <div
          key={index}
          className={`${styles.box} ${
            formData.language.length > 1 ? styles.showDelete : ''
          }`}
        >
          <div className={styles.label__wrap}>
            <label>Владение языками</label>
            <div className={styles.period__line}></div>
            {formData.language.length > 1 && (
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
              array={language}
              label="Язык"
              className={`${styles.date} ${
                errors[`language-${index}`] && styles.errorInput
              }`}
              id={`language-${index}`}
              name={`language-${index}`}
              value={language.language}
              onChange={(selectedValue) => {
                dispatch(
                  updateLanguage({
                    index,
                    key: 'language',
                    value: selectedValue,
                  })
                );

                setErrors((prevErrors) => {
                  const newErrors = { ...prevErrors };
                  delete newErrors[`language-${index}`];
                  return newErrors;
                });
              }}
            />
            {/* {errors[`language-${index}`] && (
              <p className={styles.errorInput}>{errors[`language-${index}`]}</p>
              <ErrorMessage text={errors[`language-${index}`]} />
            )} */}
            <FormSelect
              array={languageLevels}
              label="Уровень"
              className={`${styles.date} ${
                errors[`level-${index}`] && styles.errorInput
              }`}
              id={`level-${index}`}
              name={`level-${index}`}
              value={language.level}
              onChange={(selectedValue) => {
                dispatch(
                  updateLanguage({
                    index,
                    key: 'level',
                    value: selectedValue,
                  })
                );
                setErrors((prevErrors) => {
                  const newErrors = { ...prevErrors };
                  delete newErrors[`level-${index}`];
                  return newErrors;
                });
              }}
            />
            {/* {errors[`level-${index}`] && (
              <p className={styles.errorInput}>{errors[`level-${index}`]}</p>
              <ErrorMessage text={errors[`level-${index}`]} />
            )} */}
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

      {formData.training.map((course, index) => (
        <div
          key={index}
          className={`${styles.box} ${
            formData.training.length > 1 ? styles.showDelete : ''
          }`}
        >
          <div className={styles.label__wrap}>
            <label>Повышение квалификации и курсы</label>
            <div className={styles.period__line}></div>
            {formData.training.length > 1 && (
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
          <div className={styles.inputWrapper}>
            <FormInput
              id={`institute-${index}`}
              label="Учебное заведение"
              type="text"
              inputName={`institute-${index}`}
              value={course.institute}
              maxLength={100}
              isCleanedInput={true}
              onChange={(e) => handleChange(e, index, 'institute')}
              className={errors[`institute-${index}`] ? styles.errorInput : ''}
            />
            {errors[`institute-${index}`] && (
              // <p className={styles.errorInput}>{errors[`institute-${index}`]}</p>
              <ErrorMessage
                text={
                  errors[`institute-${index}`] === errorEmpty
                    ? ''
                    : errors[`institute-${index}`]
                }
              />
            )}
          </div>
          <div className={styles.inputWrapper}>
            <FormInput
              id={`faculty-${index}`}
              label="Факультет"
              maxLength={50}
              type="text"
              inputName={`faculty-${index}`}
              value={course.faculty}
              isCleanedInput={true}
              onChange={(e) => handleChange(e, index, 'faculty')}
              className={errors[`faculty-${index}`] ? styles.errorInput : ''}
            />
            {errors[`faculty-${index}`] && (
              <ErrorMessage
                text={
                  errors[`faculty-${index}`] === errorEmpty
                    ? ''
                    : errors[`faculty-${index}`]
                }
              />
              // <p className={styles.errorInput}>{errors[`faculty-${index}`]}</p>
            )}
          </div>
          <FormInput
            id={`speciality-${index}`}
            label="Специальность"
            maxLength={50}
            type="text"
            inputName={`speciality-${index}`}
            value={course.speciality}
            isCleanedInput={true}
            onChange={(e) => handleChange(e, index, 'speciality')}
            className={errors[`speciality-${index}`] ? styles.errorInput : ''}
          />
          {errors[`speciality-${index}`] && (
            <ErrorMessage
              text={
                errors[`speciality-${index}`] === errorEmpty
                  ? ''
                  : errors[`speciality-${index}`]
              }
            />
            // <p className={styles.errorInput}>{errors[`speciality-${index}`]}</p>
          )}
          <div className={`${styles.year} ${styles.inputWrapper}`}>
            <label htmlFor="year" className={styles.year__label}>
              Год окончания
            </label>
            <div className={styles.year__box}>
              <FormSelect
                array={years}
                className={`${styles.year__item} ${
                  errors[`year-${index}`] && styles.errorInput
                }`}
                value={course.year}
                onChange={(selectedValue) => {
                  if (selectedValue < birthYear) {
                    return alert(
                      'Дата окончания обучения не может быть раньше даты рождения'
                    );
                  }
                  dispatch(
                    updateCourse({ index, key: 'year', value: selectedValue })
                  );
                  setErrors((prevErrors) => {
                    const newErrors = { ...prevErrors };
                    delete newErrors[`year-${index}`];
                    return newErrors;
                  });
                }}
              />
              <Tooltip text="Если еще учитесь, укажите примерный год окончания" />
              {errors[`year-${index}`] && (
                // <p className={styles.error}>{errors[`year-${index}`]}</p>
                <ErrorMessage
                  text={
                    errors[`year-${index}`] === errorEmpty
                      ? ''
                      : errors[`year-${index}`]
                  }
                />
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
                if (file.size > 10 * 1024 * 1024) {
                  alert(errorFileSize(10));
                  return;
                }
                if (!validTypes.includes(file.type)) {
                  alert(errorFileFormat);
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

      {formData.portfolio.map((portfolio, index) => (
        <div
          key={index}
          className={`${styles.box} ${
            formData.portfolio.length > 1 ? styles.showDelete : ''
          }`}
        >
          <div className={styles.label__wrap}>
            <label>Портфолио</label>
            <div className={styles.period__line}></div>
            {formData.portfolio.length > 1 && (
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
          <div className={styles.inputWrapper}>
            <FormInput
              id={`portfolio-link-${index}`}
              label="Ссылка"
              type="url"
              placeholder="Введите адрес"
              inputName={`portfolio-link-${index}`}
              value={portfolio.url || ''}
              onChange={(e) => {
                dispatch(
                  updatePortfolio({
                    index,
                    key: 'url',
                    value: e.target.value,
                  })
                );
                setErrors((prevErrors) => {
                  const newErrors = { ...prevErrors };
                  delete newErrors[`portfolio-link-${index}`];
                  return newErrors;
                });
              }}
              className={
                errors[`portfolio-link-${index}`] ? styles.errorInput : ''
              }
            />
            {errors[`portfolio-link-${index}`] && (
              // <p className={styles.errorInput}>
              //   {errors[`portfolio-link-${index}`]}
              // </p>
              <ErrorMessage text={errors[`portfolio-link-${index}`]} />
            )}
          </div>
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
              if (file.size > 10 * 1024 * 1024) {
                alert(errorFileSize(10));
                return;
              }
              if (!validTypes.includes(file.type)) {
                alert(errorFileFormat);
                return;
              }
              handleFileChange(e, index, 'portfolio');
            }}
          />
          <div className={styles.inputWrapper}>
            <textarea
              id={`portfolio-description-${index}`}
              label="Описание"
              type="text"
              inputName={`portfolio-description-${index}`}
              value={portfolio.description}
              onChange={(e) => {
                let description = e.target.value;
                description = description.replace(/\s{2,}/g, ' ');
                if (description.startsWith(' ')) {
                  description = description.slice(1);
                }
                if (description.length > 0) {
                  description =
                    description[0].toUpperCase() + description.slice(1);
                }
                dispatch(
                  updatePortfolio({
                    index,
                    key: 'description',
                    // value: e.target.value,
                    value: description,
                  })
                );
                setErrors((prevErrors) => {
                  const newErrors = { ...prevErrors };
                  delete newErrors[`portfolio-description-${index}`];
                  return newErrors;
                });
              }}
              // className={styles.portfolioDescription}
              className={`${styles.portfolioDescription} ${
                errors[`portfolio-description-${index}`] && styles.errorInput
              }`}
            />
            {errors[`portfolio-description-${index}`] && (
              <ErrorMessage
                noimg={true}
                text={errors[`portfolio-description-${index}`]}
              />
            )}
          </div>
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
        <FormButton onClickNext={handleNext} onClickBack={handleBack} />
      </div>
    </div>
  );
};

export default Additional;
