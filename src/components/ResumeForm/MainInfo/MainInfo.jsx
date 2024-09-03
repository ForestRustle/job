'use client';
import FormButton from '../../UI/Form/FormButton/FormButton';
import FormInput from '../../UI/Form/FormInput/FormInput';
import FormCheckbox from '../../UI/Form/FormCheckbox/FormCheckbox';
import FormRadio from '../../UI/Form/FormRadioButton/FormRadioButton';
import FormDate from '../../UI/Form/FormDate/FormDate';
import FormAvatar from '../../UI/Form/FormAvatar/FormAvatar';
import { useDispatch } from 'react-redux';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import styles from './MainInfo.module.scss';

const MainInfo = () => {
  const dispatch = useDispatch();
  return (
    <div className={styles.form__page2}>
      <div className={styles.box}>
        <div className={styles.imgwrap}>
          <FormAvatar
            id="applicantPhoto"
            nameFile="applicantPhoto"
            accept=".jpg, .jpeg, .png, .bmp"
          />
        </div>
        <div className={styles.formbox}>
          <FormInput id="name" label="Имя" type="text" inputName="name" />
          <FormInput
            id="surname"
            label="Фамилия"
            type="text"
            inputName="surname"
          />
          <FormRadio
            label="Пол"
            labelFirst="Женский"
            labelSecond="Мужской"
            valueFirst="female"
            valueSecond="male"
            nameRadio="sex"
            idFirst="female"
            idSecond="male"
          />
          <FormDate label="Дата рождения" />
          <div className={styles.city}>
            <FormInput id="city" label="Город" type="text" inputName="city" />
            <FormCheckbox
              array={['Можно удалённо']}
              nameCheckbox="format"
              id="format"
            />
          </div>
          <FormInput
            id="mail"
            label="Email"
            type="email"
            inputName="mail"
            placeholder="example@gmail.com"
          />
          <FormInput
            id="tel"
            label="Номер телефона"
            type="tel"
            inputName="tel"
            placeholder="+7 (777) 777 77 77"
          />
        </div>
      </div>
      <FormButton
        nameButtonBack="Назад"
        nameButtonNext="Далее"
        onClickNext={() => {
          dispatch(turnPageNext());
        }}
        onClickBack={() => {
          dispatch(turnPageBack());
        }}
      />
    </div>
  );
};

export default MainInfo;
