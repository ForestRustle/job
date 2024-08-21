'use client';
import styles from './FormRadio.module.scss';
import { useState, useEffect } from 'react';

function FormRadio({ nameRadio, valueFirst, valueSecond }) {
    return (
        <div className={styles.box}>
            <label className={styles.label}>
                <input
                    className={styles.input}
                    name={nameRadio}
                    type="radio"
                    value={valueFirst}
                />
                {valueFirst}
            </label>
            <label className={styles.label}>
                <input
                    className={styles.input}
                    name={nameRadio}
                    type="radio"
                    value={valueSecond}
                />
                {valueSecond}
            </label>
        </div>
    );
}

export default FormRadio;
