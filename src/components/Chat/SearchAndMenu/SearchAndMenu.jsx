import { useDispatch } from 'react-redux';
import styles from './SearchAndMenu.module.scss';

const SearchAndMenu = () => {
  // const dispatch = useDispatch();
  const dataChats = [];

  return <div className={styles.container}>
    <form className={styles.container__input}>
      <input className={styles.input} type="search" placeholder="Поиск"/>
      <button className={styles.btn} type="submit">search</button>
    </form>
    {/* <input className={styles.container__input} type='text'/>
    <i className={styles.container__input_searchBtn}
      ></i> */}
    <div className={styles.container__chats}>
      <p className={styles.container__chats__message}>У Вас нет начатых диалогов</p>
      <div className={styles.chat}>
        <img className={styles.chat__avatar}/>
        <div className={styles.chat__content}>
          <div className={styles.chat__content__title}>
            <h3 className={styles.chat__content__title__header}>Алиса Алисова</h3>
            <p className={styles.chat__content__title__time}>13:58</p>
          </div>
          <p className={styles.chat__content__message}>Добрый день! Подскажите, пожалуйста, возможно ли работать удалённо?</p>
          {/* _invitation   _refusal */}
          <p className={styles.chat__content__status}>Вы пригласили</p> 
       </div>
      </div>
    </div>
  </div>;
};

export default SearchAndMenu;
