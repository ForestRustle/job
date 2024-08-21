'use client';
import styles from './ResumeForm.module.scss';
import FormButton from '../FormButton/FormButton';
import FormInput from '../FormInput/FormInput';
import FormCheckbox from '../FormCheckbox/FormCheckbox';
import { useDispatch, useSelector } from 'react-redux';
import { turnPageBack, turnPageNext } from '@/store/pageSlice';
import FormRadio from '../FormRadio/FormRadio';

const ResumeForm = () => {
    const dispatch = useDispatch();
    const page = useSelector(({ page }) => page);
    return (
        <form className={styles.form}>
            {page === 0 ? (
                <>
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
                    <FormButton
                        nameButtonBack="Назад"
                        nameButtonNext="Далее"
                        themeBack="none"
                        onClickNext={() => {
                            dispatch(turnPageNext());
                        }}
                    />
                </>
            ) : null}
            {page === 1 ? (
                <>
                    <div className={styles.imgbox}>
                        <div className={styles.imgwrap}>
                            <img src="#" alt="Photo" />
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
                                valueFirst="Женский"
                                valueSecond="Мужской"
                                nameRadio="sex"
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
                </>
            ) : null}
        </form>
    );
};

export default ResumeForm;
