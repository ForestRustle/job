'use client';
import FormCheckbox from '../FormCheckbox/FormCheckbox';
import styles from './FormDate.module.scss';
import { useState, useEffect } from 'react';

function FormDate({
    label,
    nameRadio,
    valueFirst,
    valueSecond,
    idFirst,
    idSecond,
    labelFirst,
    labelSecond,
}) {
    return (
        <div className={styles.container}>
            <label className={styles.container__title}>{label}</label>
            <div className={styles.box}>
                <input className={styles.box__input} type="date" />
            </div>
            <FormCheckbox
                array={['Показывать только год рождения']}
                nameCheckbox="birthYear"
                id="birthYear"
            />
        </div>
    );
}

export default FormDate;
