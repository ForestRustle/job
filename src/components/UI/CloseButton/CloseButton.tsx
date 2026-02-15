import styles from './CloseButton.module.scss';
import React from 'react';

export const CloseButton = (props) => {
    return (
        <img
            onClick={props.onClick}
            className={styles.close_button}
            src={'/images/modals/close.svg'}
            alt="Close"
        />
    );
};
