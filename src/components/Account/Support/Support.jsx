'use client';

import React from 'react';
import styles from './Support.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import FormInput from '@/components/UI/Form/FormText/FormText';
import FormButtonSend from '@/components/UI/Form/FormButtonSend/FormButtonSend';

const Support = () => {
  const page = useSelector((state) => state.page);
  const dispatch = useDispatch();
  const handleClick = () => {
    console.log("Click!");
  }

  return <div className={styles.container}>
    <div className={styles.content}>
      <div className={styles.inputBox}>
        <label className={styles.inputBox__lable}>Отправить сообщение в службу поддержки</label>
        <FormInput 
          type="text"
          placeholder="Введите не менее 50 символов"
          name="support"
          minlenght="50"
          rows="7"
        />
      </div>
      <FormButtonSend value="Отправить" handleClick={handleClick}/>
    </div>
    
  </div>;
};

export default Support;
