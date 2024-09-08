import styles from './Additional.module.scss';
import FormCheckboxSmall from '@/components/UI/Form/FormCheckboxSmall/FormCheckboxSmall';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormLanguages from '@/components/UI/Form/FormLanguages/FormLanguages';

const Additional = () => {

  const array = [
    "Среднее", 
    "Среднее специальное",
    "Высшее", 
    "Не требуется"
  ];

  return (
    <div className={styles.rightBlock}>
      <div className={styles.rightBlock__education}>
        <FormCheckboxSmall
          label={"Уровень образования кандидата"} 
          array={array} 
          nameCheckbox={"education"} 
          id={"education"} 
        />
        
      </div>
      <div className={styles.rightBlock__languages}>
         <FormLanguages />
      </div>
      <div className={styles.rightBlock__buttons}>
        <FormButton 
         nameButtonBack="Назад"
         nameButtonNext="Отправить"
         onClickNext={() => {
          dispatch(turnPageNext());
        }}
        onClickBack={() => {
          dispatch(turnPageBack());
        }}
         />
      </div>
    </div>
  )
};

export default Additional;
