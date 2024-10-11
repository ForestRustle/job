'use client'

import { useDispatch, useSelector } from 'react-redux';
import styles from './SearchAndMenu.module.scss';
import {chats} from '../DataChats'
import { useEffect } from 'react';
import { setAllChats } from '@/store/chatsSlice';
import avatar1 from '../../../../public/images/chats/avatars/avatar1.png'

const SearchAndMenu = () => {
  // usePreventScroll
  const dispatch = useDispatch();
  const chatsData = chats;
  useEffect(() => {
    dispatch(setAllChats(chatsData));
  }, [])
  const dataChats = useSelector(state => state.userChats.allChats);
  // console.log(dataChats);

  return <div className={styles.container}>
    <form className={styles.container__input}>
      {/* type="search" */}  
      <input className={styles.input}  placeholder="Поиск"/> 
      <button className={styles.btn} type="submit">search</button>
    </form>
    <div className={styles.container__chats}>
      
      {dataChats.length === 0? <p className={styles.container__chats__message}>У Вас нет начатых диалогов</p>:
        dataChats.map((chat) => {
          console.log(chat.status);
          return (
            <div className={styles.chat} key={chat.id}>
              <img className={styles.chat__avatar} src={chat.avatarUrl} alt='avatar'/>
              <span className={styles.chat__avatar__span}></span>
              <div className={styles.chat__content}>
                <div className={styles.chat__content__title}>
                  <h3 className={styles.chat__content__title__header}>{chat.author}</h3>
                <p className={styles.chat__content__title__time}>{chat.time}</p>
                </div>
                <div className={styles.chat__content__middle}>
                  <p className={styles.chat__content__middle__message}>{chat.lastMessage}</p>
                  <p className={styles.chat__content__middle__net}></p>
                </div>
                
              
                <p className={styles.chat__content__status}>{chat.status === true ? "Приглашение" : chat.status === null ? "Вы откликнулись" : "Отказ"}
                </p> 
              </div>
            </div>
          )
        })
      }
      {/* <div className={styles.chat}>
        <img className={styles.chat__avatar}/>
        <div className={styles.chat__content}>
          <div className={styles.chat__content__title}>
            <h3 className={styles.chat__content__title__header}>Алиса Алисова</h3>
            <p className={styles.chat__content__title__time}>13:58</p>
          </div>
          <p className={styles.chat__content__message}>Добрый день! Подскажите, пожалуйста, возможно ли работать удалённо?</p>
         
          <p className={styles.chat__content__status}>Вы пригласили</p> 
       </div>
      </div> */}
    </div> {/* _invitation   _refusal */}
  </div>;
};

export default SearchAndMenu;
