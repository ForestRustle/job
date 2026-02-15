'use client';

import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './EmployerCard.module.scss';
import { setCurrentId, setIsRender } from '@/store/favPageSlice';
import {
    deleteVacancyFromApplicantFavorite,
    postVacancyToApplicantFavorite,
} from '@/store/API/vacanciesSlice';
import { getMonthString, getYearString } from '@/helpers/ageAndMonthCalculaiter';
import { formatNumWithSpaces } from '@/helpers/formatNumberInput';
import { salaryByAgreement } from '@/constants/textConstants';

const EmployerCard = (props) => {
    const dispatch = useDispatch();
    const currentCardId = useSelector((state) => state.favPage.currentId);

    const data = props.item || {};
    const id = data.id;
    const onOptionClick = props.onOptionClick;

    const handleClick = (id) => {
        dispatch(setCurrentId(id));
        if (onOptionClick) onOptionClick();
    };

    const handleLike = (id, e) => {
        e.stopPropagation();
        if (data.is_favorited === true) {
            dispatch(deleteVacancyFromApplicantFavorite(id));
            dispatch(setIsRender());
        } else {
            dispatch(postVacancyToApplicantFavorite(id));
            dispatch(setIsRender());
        }
    };

    const isAuthorization = Boolean(
        useSelector((state) => state.accountUser.applicant?.user?.email)
    );

    // Безопасное получение данных работодателя
    const employerName = data.employer?.company_name || 'Название компании не указано';
    const employerLogo = data.employer?.logo || '/images/card/avatars_def/logo_def_company1.svg';

    return (
        <div
            className={`${styles.card} ${currentCardId === id ? styles.card_active : ''}`}
            onClick={(e) => handleClick(id)}
        >
            <div className={styles.card__header}>
                <div className={styles.card__header__logo}>
                    <img className={styles.card__header__logo__img} src={employerLogo} alt="logo" />
                    <p className={styles.card__header__logo__title}>{employerName}</p>
                </div>
                {isAuthorization && (
                    <button
                        className={styles.card__header__fav}
                        onClick={(e) => handleLike(data.id, e)}
                    >
                        <img
                            className={styles.card__header__fav}
                            alt="like"
                            src={
                                data.is_favorited
                                    ? '/images/card/hearts-fill.png'
                                    : '/images/card/heart.svg'
                            }
                        />
                    </button>
                )}
            </div>
            <h3 className={styles.card__title}>{data.position || 'Должность не указана'}</h3>
            <div className={styles.card__data}>
                <div className={styles.card__data__city}>
                    <img
                        className={styles.card__data__img}
                        src="/images/card/location.svg"
                        alt="location"
                    />
                    <p className={styles.card__data__title}>
                        {data.city || 'Город не указан'}
                        {data.remote_is_available ? ' (Можно удалённо)' : ''}
                    </p>
                </div>
                <div className={styles.card__data__exp}>
                    <img
                        className={styles.card__data__img}
                        src="/images/card/experience.svg"
                        alt="experience"
                    />
                    <p className={styles.card__data__title}>
                        {data.no_experience
                            ? 'Нет опыта'
                            : `${data.experience_from || '0'}-${data.experience_to || '0'} ${getYearString(
                                  data.experience_to || 0
                              )}`}
                    </p>
                </div>
            </div>
            <h2 className={styles.card__salary}>
                {data.salary_to && data.salary_from
                    ? `${formatNumWithSpaces(data.salary_from)} - ${formatNumWithSpaces(
                          data.salary_to
                      )} ₽`
                    : salaryByAgreement}
            </h2>
        </div>
    );
};

export default EmployerCard;
