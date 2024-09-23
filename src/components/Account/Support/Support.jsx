'use client';

import React, { useState } from 'react';
import styles from './Support.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import FormInput from '@/components/UI/Form/FormText/FormText';
import FormButtonSend from '@/components/UI/Form/FormButtonSend/FormButtonSend';

const Support = () => {
  const page = useSelector((state) => state.page);
  const dispatch = useDispatch();
  const [isFileAdd, setIaFileAdd] = useState(false);
  const handleClick = () => {
    console.log("Click!");
  }
  const handleAddFile = () => {
    console.log("Add!");
    setIaFileAdd(true);
  }

  return <div className={styles.container}>
    <div className={styles.content}>
      <div className={styles.content__inputBox}>
        <label className={styles.content__inputBox__lable}>Отправить сообщение в службу поддержки</label>
        <FormInput 
          type="text"
          placeholder="Введите не менее 50 символов"
          name="support"
          minlenght="50"
          rows="7"
        />
      </div>
      {isFileAdd ? (<div className={styles.content__addBox}>
        <button className={styles.content__addBox__btn}>Имя файла</button>
        <img src='../../../images/form/delete.svg' className={styles.content__addBox__btn_del}/>
        </div>)
        : (<div className={styles.content__addBox}>
        <button className={styles.content__addBox__btn} onClick={handleAddFile}>Прикрепить файл</button>
        <p className={styles.content__addBox__p}>jpg, png, не более 5 Мб</p>
        </div>) }
    </div>
    <FormButtonSend value="Отправить" handleClick={handleClick}/>    
  </div>;
};

export default Support;
