'use client';
import styles from './Education.module.scss';
import FormButton from '../../FormButton/FormButton';
import FormInput from '../../FormInput/FormInput';
import { useDispatch, useSelector } from 'react-redux';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import FormRadio from '../../FormRadio/FormRadio';
import Tooltip from '../../Tooltip/Tooltip';
import {
  addEducationPlace,
  deleteEducationPlace,
} from '@/store/educationPlaceSlice';

const Education = () => {
  const dispatch = useDispatch();
  const { institutes, multiply } = useSelector(
    ({ educationPlace }) => educationPlace
  );

  const levels = [
    'Среднее',
    'Среднее специальное',
    'Высшее',
    'Без образования',
  ];
  const years = [];
  for (
    let i = new Date().getFullYear() + 10;
    i !== new Date(1970, 0, 1).getFullYear() - 1;
    i--
  ) {
    years.push(i);
  }
  const handleAddEducationPlace = (e) => {
    e.preventDefault();
    dispatch(addEducationPlace());
  };
  return (
    <div className={styles.form__page4}>
      <div className={styles.box}>
        {institutes.map((count) => (
          <div className={styles.place} key={count} id={count}>
            <div className={styles.radio}>
              {multiply ? (
                <div className={styles.label__wrap}>
                  <label className={styles.label__title}>
                    Уровень образования
                  </label>
                  <div className={styles.label__line}></div>
                  <button
                    className={styles.label__btnwrap}
                    onClick={() => {
                      dispatch(deleteEducationPlace(count));
                    }}
                  >
                    <img
                      className={styles.label__deletebtn}
                      src="/images/form/delete.svg"
                      alt="Delete"
                    />
                  </button>
                </div>
              ) : (
                <label className={styles.label__title}>
                  Уровень образования
                </label>
              )}
              {levels.map((level, index) => (
                <FormRadio
                  key={index}
                  label={level}
                  idRadio={index}
                  nameRadio="education"
                  value={level}
                />
              ))}
            </div>
            <FormInput
              id="institute"
              label="Учебное заведение"
              type="text"
              inputName="institute"
            />
            <FormInput
              id="faculty"
              label="Факультет"
              type="text"
              inputName="faculty"
            />
            <FormInput
              id="speciality"
              label="Специальность"
              type="text"
              inputName="speciality"
            />
            <div className={styles.year}>
              <label htmlFor="year" className={styles.year__label}>
                Год окончания
              </label>
              <div className={styles.year__box}>
                <select className={styles.date} id="year">
                  {years.map((year, index) => (
                    <option
                      key={index}
                      index={index}
                      value={year}
                      className={styles.year__item}
                    >
                      {year}
                    </option>
                  ))}
                </select>
                {/* <div className={styles.tooltip}>
                  <img
                    className={styles.tooltip__img}
                    src="/images/form/info_16_16.svg"
                    alt="info"
                  />
                  <div className={styles.tooltiptext}>
                    Если еще учитесь, укажите примерный год окончания
                  </div>
                </div> */}
                <Tooltip text="Если еще учитесь, укажите примерный год окончания" />
              </div>
            </div>
          </div>
        ))}
        <button
          id="addButton"
          onClick={handleAddEducationPlace}
          className={styles.addButton}
        >
          Добавить учебное заведение
        </button>
      </div>
      <FormButton
        nameButtonBack="Назад"
        nameButtonNext="Далее"
        onClickNext={() => {
          dispatch(turnPageNext());
        }}
        onClickBack={() => {
          dispatch(turnPageBack());
        }}
      />
    </div>
  );
};

export default Education;
