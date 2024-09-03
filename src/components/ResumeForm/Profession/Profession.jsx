'use client';
import FormButton from '../../UI/Form/FormButton/FormButton';
import FormInput from '../../UI/Form/FormInput/FormInput';
import FormCheckbox from '../../UI/Form/FormCheckbox/FormCheckbox';
import { useDispatch } from 'react-redux';
import { turnPageNext } from '@/store/pageSlice';
import styles from './Profession.module.scss';

const Profession = () => {
  const dispatch = useDispatch();
  return (
    <div className={styles.form__page1}>
      <div className={styles.input}>
        <FormInput
          id="prof"
          label="Профессия"
          type="text"
          inputName="profession"
        />
        <FormInput
          limit="от"
          id="salary"
          label="Заработная плата"
          type="text"
          inputName="salaryLimitLow"
        />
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
          />
        </div>
      </div>
      <FormButton
        nameButtonBack="Назад"
        nameButtonNext="Далее"
        themeBack="none"
        onClickNext={() => {
          dispatch(turnPageNext());
        }}
      />
    </div>
  );
};

export default Profession;
