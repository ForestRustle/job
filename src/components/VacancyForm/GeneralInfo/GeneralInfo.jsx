import React from 'react';
import { useDispatch } from 'react-redux';
import { turnPageNext, turnPageBack } from '@/store/pageSlice';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import styles from './GeneralInfo.module.scss';

const GeneralInfo = () => {
  const dispatch = useDispatch();
  const handleNext = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    const isValid = true;
    // const isValid = true;

    return isValid;
  };

  return (
    <div className={styles.form__page_0}>
      <h2>General Information</h2>


      <FormButton
        // добавить вызов функции проверки и записи
        onClickNext={handleNext}
      />
    </div>
  );
};

export default GeneralInfo;