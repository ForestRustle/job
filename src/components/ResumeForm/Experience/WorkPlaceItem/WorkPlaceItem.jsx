'use client';
import styles from './WorkPlace.module.scss';
import { useDispatch } from 'react-redux';
import FormCheckbox from '@/components/FormCheckbox/FormCheckbox';
import FormInput from '@/components/FormInput/FormInput';
import FormText from '@/components/FormText/FormText';
import { deleteWorkPlace } from '@/store/workPlaceSlice';
import Period from '@/components/FormDate/Period/Period';

const WorkPlaceItem = ({ multiply, id }) => {
  const dispatch = useDispatch();
  return (
    <div id="workplace" className={styles.workperiod}>
      {multiply ? (
        <div className={styles.label__wrap}>
          <label className={styles.period__label}>Период работы</label>
          <div className={styles.period__line}></div>
          <button
            className={styles.period__btnwrap}
            onClick={() => {
              dispatch(deleteWorkPlace(id));
            }}
          >
            <img
              className={styles.period__deletebtn}
              src="/images/form/delete.svg"
              alt="Delete"
            />
          </button>
        </div>
      ) : (
        <label className={styles.period__label}>Период работы</label>
      )}
      <div className={styles.period}>
        <Period />
        <FormCheckbox
          array={['по настоящее время']}
          nameCheckbox="presenttime"
          id="presenttime"
        />
      </div>
      <FormInput
        id="company_name"
        label="Название компании"
        type="text"
        inputName="company_name"
      />
      <FormInput
        id="profession"
        label="Профессия"
        type="text"
        inputName="profession"
      />
      <FormText
        id="responsibilities"
        label="Обязанности"
        inputName="responsibilities"
        rows={7}
        min={50}
        placeholder="Введите не менее 50 символов"
      />
      <FormText
        id="achievements"
        label="Достижения"
        inputName="achievements"
        rows={7}
        min={50}
        placeholder="Введите не менее 50 символов"
      />
    </div>
  );
};

export default WorkPlaceItem;
