'use client';

import React, { useState } from 'react';
import styles from './Support.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import FormInput from '@/components/UI/Form/FormText/FormText';
import FormButtonSend from '@/components/UI/Form/FormButtonSend/FormButtonSend';

const Support = () => {
  const page = useSelector((state) => state.page);
  const dispatch = useDispatch();
  const [isFileAdd, setIsFileAdd] = useState(false);
  const handleClick = () => {
    console.log("Click!");
  }
  const handleAddFile = (event) => {
    setIsFileAdd(true);
    const actualBtn = document.getElementById('add-button');
    const fileChosen = document.getElementById('file-chosen');
    actualBtn.addEventListener('change', function(){
      fileChosen.textContent = this.files[0].name
  })
    
  }
  const hendleDelFile = () => {
    setIsFileAdd(false);
    const fileChosen = document.getElementById('file-chosen');
    fileChosen.textContent = "Прикрепить файл";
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
        <div className={styles.content__addBox}>
          <input className={styles.content__addBox__btn} 
                type="file" 
                id='add-button'
                hidden
                onClick={handleAddFile}
           />
          <label htmlFor="add-button" id="file-chosen" className={styles.content__addBox__btn_label}>Прикрепить файл</label>
          <p className={styles.content__addBox__p}>{isFileAdd ? (<img src='../../../images/form/delete.svg' className={styles.content__addBox__btn_del}  onClick={hendleDelFile}/>) : "jpg, png, не более 5 Мб" }</p>
        </div>
    </div>
    <FormButtonSend value="Отправить" handleClick={handleClick}/>    
  </div>;
};

export default Support;
