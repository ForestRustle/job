'use client';

import { getResumeDetailById } from '@/store/API/resumeSlice';
import styles from './ApplicantCard.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { getYearString } from '@/helpers/ageAndMonthCalculaiter';

import { formatNumWithSpaces } from '@/helpers/formatNumberInput';
import { salaryByAgreement } from '@/constants/textConstants';

const ApplicantCard = (props) => {
    const dispatch = useDispatch();
    const data = props.item;
    const onOptionClick = props.onOptionClick;
    const expString = data.total_exp ? data.total_exp : 'Нет опыта';
    const ageString = `${data.age} ${getYearString(data.age)}`;
    const currentCardId = useSelector((state) => state.resumeCard.currentId);
    const idResume = useSelector((state) => state.resume.resume.id);
    const handleClick = () => {
        dispatch(getResumeDetailById(data.id));
        if (onOptionClick) onOptionClick();
    };

    return (
        <div
            className={`${styles.card} ${idResume === data.id ? styles.card_active : ''}`}
            onClick={handleClick}
        >
            <div className={styles.card__header}>
                <div className={styles.card__header__logo}>
                    <img
                        className={styles.card__header__logo__img}
                        src={
                            data.photo !== null
                                ? `${data.photo}`
                                : '/images/card/avatars_def/logo_def_company2.svg'
                        }
                        alt="avatar"
                    />
                    <p className={styles.card__header__logo__title}>
                        {data.first_name} {data.last_name}
                    </p>
                </div>
                <p className={styles.card__header__age}>{ageString}</p>
            </div>
            <h3 className={styles.card__title}>{data.job_title}</h3>
            <div className={styles.card__data}>
                <div className={styles.card__data__city}>
                    <img
                        className={styles.card__data__img}
                        src="/images/card/location.svg"
                        alt="location"
                    />
                    <p className={styles.card__data__title}>
                        {data.city}
                        {data.remote_is_available ? ', можно удалённо' : ''}
                    </p>
                </div>
                <div className={styles.card__data__exp}>
                    <img
                        className={styles.card__data__img}
                        src="/images/card/experience.svg"
                        alt="experience"
                    />
                    <p className={styles.card__data__title}>
                        {data.no_experience ? 'нет опыта' : expString}
                    </p>
                </div>
            </div>
            <h2 className={styles.card__salary}>
                {data.salary && data.salary > 0
                    ? `${formatNumWithSpaces(data.salary)} ₽`
                    : salaryByAgreement}
            </h2>
        </div>
    );
};

export default ApplicantCard;
