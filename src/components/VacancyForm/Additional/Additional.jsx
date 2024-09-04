import FormCheckbox from '@/components/UI/Form/FormCheckbox/FormCheckbox';
import styles from './Additional.module.scss';
import FormCheckboxSmall from '@/components/UI/Form/FormCheckboxSmall/FormCheckboxSmall';

const Additional = () => {

  const array = ["Среднее", "Среднее специальное", "Высшее", "Не требуется"];

  return <div className={styles.form__page_2}>
    <div className={styles.rightBlock}>
      <div className={styles.rightBlock__education}>
        {/* <div className={styles.education__checkboxBlock}> */}
        <FormCheckboxSmall
          label={"Уровень образования кандидата"} 
          array={array} 
          nameCheckbox={"education"} 
          id={"education"} 
          // onChange={onChange} 
          // disabled={disabled}
        />
        {/* </div> */}
      </div>
      <div className={styles.rightBlock__languages}>
        <div className={styles.languages__level}></div>
        <div className={styles.languages__button}></div>
      </div>
      <div className={styles.rightBlock__buttons}>
        <button className={styles.button__left}>Найти</button>
        <button className={styles.button__right}>Отправить</button>
      </div>
    </div>

  </div>;
};

export default Additional;
