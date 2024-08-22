'use client';
import styles from './FormRadio.module.scss';
import { useState, useEffect } from 'react';

function FormRadio({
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
                <input
                    className={styles.input}
                    name={nameRadio}
                    type="radio"
                    value={valueFirst}
                    id={idFirst}
                />
                <label className={styles.label} htmlFor={idFirst}>
                    {labelFirst}
                </label>
                <input
                    className={styles.input}
                    name={nameRadio}
                    type="radio"
                    value={valueSecond}
                    id={idSecond}
                />
                <label className={styles.label} htmlFor={idSecond}>
                    {labelSecond}
                </label>
            </div>
        </div>
    );
}

export default FormRadio;
