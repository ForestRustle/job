'use client'

import { useDispatch, useSelector } from 'react-redux';
import styles from './SearchAndMenu.module.scss';
import { applicantChats, employerChats } from '../DataChats'
import { useEffect } from 'react';
import { setAllChats, setCurrentChat, setInputValue, setCurrentChatsList } from '@/store/chatsSlice';

const SearchAndMenu = () => {
  const mode = useSelector(({ mode }) => mode); 
  const dispatch = useDispatch();
  
  const chatsData = mode === true ? applicantChats : employerChats;
  const dataChats = useSelector(state => state.userChats.allChats);
  const currentChat = useSelector(state => state.userChats.currentChat);
  const inputValue = useSelector(state => state.userChats.inputValue);
  const setCurrentChatList = useSelector(state => state.userChats.currentChatList);
  // const currentChat = useSelector(state => state.userChats.currentChat);
  console.log(inputValue);
  useEffect(() => {
    dispatch(setAllChats(chatsData));
    // dispatch(setCurrentChat(chatsData[0]));
  }, [])

  const hendleSelectChat = (id) => {
    const newCurrentChat = chatsData.find(el => el.id === id);
    // console.log(id);
    // console.log(newCurrentChat);
    dispatch(setCurrentChat(newCurrentChat));
  }
  const hendleSearch = (inputValue) => {
    let newChatsList = dataChats.filter((el) => 
      el.applicant?.toLowerCase().includes(inputValue.toLowerCase()) 
      || el.employer?.toLowerCase().includes(inputValue.toLowerCase())
    );
    console.log(newChatsList);
    dispatch(setCurrentChatsList(newChatsList));
      
  }
  // usePreventScroll
  return <div className={styles.container}>
    <form className={styles.container__input}>
      {/* type="search" || type="text"*/}  
      <input className={styles.input}  placeholder="Поиск" onChange={(e) => dispatch(setInputValue(e.target.value))}/> 
      <p className={styles.btn} type="submit" onClick={() => hendleSearch(inputValue)}>search</p>
    </form>
    <div className={styles.container__chats}>
      
      {dataChats.length === 0? <p className={styles.container__chats__message}>У Вас нет начатых диалогов</p>:
        dataChats.map((chat) => {
          let id = chat.id;
          let name = mode? chat.applicant : chat.employer;
          
          return (
            <div className={id === currentChat.id ? `${styles.chat} ${styles.chat_active}` : styles.chat} key={id} onClick={() => hendleSelectChat(id)}>
              <img className={styles.chat__avatar} src={chat.avatarUrl} alt='avatar'/>
              <p className={styles.chat__avatar__span}></p>
              <div className={styles.chat__content}>
                <div className={styles.chat__content__title}>
                  <h3 className={styles.chat__content__title__header}>{name}</h3>
                <p className={styles.chat__content__title__time}>{chat.time}</p>
                </div>
                <div className={chat.lastMessage.length === 0? styles.hidden : styles.chat__content__middle}>
                  <p className={styles.chat__content__middle__message}>{chat.lastMessage}</p>
                  <p className={styles.chat__content__middle__net}></p>
                </div>
                <p className={chat.status == true ? styles.chat__content__status_invitation : chat.status === null ? styles.chat__content__status : styles.chat__content__status_refusal} >
                  {chat.status == true ? "Приглашение" : chat.status === null ? "Вы откликнулись" : "Отказ"}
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
