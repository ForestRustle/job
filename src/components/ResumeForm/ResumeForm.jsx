'use client';
import styles from './ResumeForm.module.scss';
import FormButton from '../FormButton/FormButton';
import FormInput from '../FormInput/FormInput';
import FormCheckbox from '../FormCheckbox/FormCheckbox';
import { useDispatch, useSelector } from 'react-redux';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import FormRadio from '../FormRadio/FormRadio';
import FormDate from '../FormDate/FormDate';
import FormFile from '../FormFile/FormFile';

const ResumeForm = () => {
    const dispatch = useDispatch();
    const page = useSelector(({ page }) => page);
    return (
        <form className={styles.form}>
            {page === 0 ? (
                <div className={styles.form__page1}>
                    <div className={styles.input}>
                        <FormInput
                            id="prof"
                            label="Профессия"
                            type="text"
                            inputName="profession"
                        />
                        <FormInput
                            limit="от"
                            id="salary"
                            label="Заработная плата"
                            type="text"
                            inputName="salaryLimitLow"
                        />
                        <div className={styles.checkbox}>
                            <FormCheckbox
                                label="График работы"
                                array={[
                                    'Полный день',
                                    'Гибкий график',
                                    'Удалённая работа',
                                    'Сменный график',
                                    'Вахта',
                                ]}
                                nameCheckbox="schedule"
                                id="schedule"
                            />
                            <FormCheckbox
                                label="Формат работы"
                                array={[
                                    'Полная занятость',
                                    'Частичная занятость',
                                    'Стажировка',
                                    'Проектная работа',
                                ]}
                                nameCheckbox="format"
                                id="format"
                            />
                        </div>
                    </div>
                    <FormButton
                        nameButtonBack="Назад"
                        nameButtonNext="Далее"
                        themeBack="none"
                        onClickNext={() => {
                            dispatch(turnPageNext());
                        }}
                    />
                </div>
            ) : null}
            {page === 1 ? (
                <div className={styles.form__page2}>
                    <div className={styles.box}>
                        <div className={styles.imgwrap}>
                            <FormFile
                                id="applicantPhoto"
                                nameFile="applicantPhoto"
                                accept=".jpg, .jpeg, .png, .bmp"
                            />
                        </div>
                        <div className={styles.formbox}>
                            <FormInput
                                id="name"
                                label="Имя"
                                type="text"
                                inputName="name"
                            />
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
                                <FormInput
                                    id="city"
                                    label="Город"
                                    type="text"
                                    inputName="city"
                                />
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
            ) : null}
        </form>
    );
};

export default ResumeForm;
