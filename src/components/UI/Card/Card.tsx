'use client';

import React, { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './Card.module.scss';
import { dateFormat } from '@/helpers/dateCreationFormated';
import { getDayString } from '@/helpers/ageAndMonthCalculaiter';
import {
    deleteVacancy,
    getVacancyForEmployer,
    setPublish,
    setSelectedVacancyStore,
} from '@/store/API/vacanciesSlice';
import {
    linkHrefAccountResumes,
    linkHrefAccountVacancy,
    linkHrefCreateResume,
    linkHrefEditResume,
    linkHrefEditVacancy,
} from '@/Links';
import Link from 'next/link';
import { formatNumWithSpaces } from '@/helpers/formatNumberInput';
import { setIsPatch } from '@/store/CompanyVacanciesSlice';
import { usePathname, useRouter } from 'next/navigation';
import { setFirstPageForm } from '@/store/pageSlice';
import { setStep } from '@/store/progressSlice';
import { removeFormState } from '@/utils/formStateStorage';
import { openWarningModal } from '@/store/formSlice';
import { setAsideVisible } from '@/store/uiSlice';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { deleteResume, getResumeDetailById } from '@/store/API/resumeSlice';
import { useUserRole } from '@/hooks/useUserRole';
import DevelopmentNotification from '@/components/UI/DevelopmentNotification/DevelopmentNotification';
import { salaryByAgreement } from '@/constants/textConstants';

const Card = ({ item, isSelected = false }) => {
    const dispatch = useDispatch();
    const { isMobile } = useResponsiveLayout();
    const router = useRouter();
    const pathname = usePathname();
    const notificationRef = useRef(null);
    const isActive = Boolean(item.is_active === true);
    const { isApplicant, isEmployer } = useUserRole();
    const isModerated = !isApplicant && Boolean(item.is_moderated === true);
    const isArchieved = Boolean(item.is_archieved === true);
    const [isDelCard, setIsDelCard] = useState(false);
    const selectedVacancy = useSelector((state) => state.vacancies.selectedVacancy);
    const statusInfo = (item) => {
        let dateCreate = 0;
        if (item.activated_at === null) dateCreate = new Date(item.created_at);
        else dateCreate = new Date(item.activated_at);
        if (isApplicant) {
            // return  "25 просмотров  3 приглашения"
            return '';
        }
        if (item.is_active === true) {
            const days = leftDays(dateCreate);
            return `Осталось ${days} ${getDayString(days)}`;
        }
        if (item.is_archieved === true) return 'Вакансия в архиве';
        if (item.is_moderated === true) return 'вакансия на модерации';
    };

    const statusDate = (item) => {
        let dateCreate = 0;
        if (item.activated_at === null) dateCreate = new Date(item.created_at);
        else dateCreate = new Date(item.activated_at);
        return dateFormat(dateCreate);
    };

    const leftDays = (date) => {
        let currentDate = Date.parse(new Date());
        let days = (currentDate - Date.parse(date)) / 86400000; //86400000 - ms в дне
        let result = 30 - Math.round(days);
        if (result < 0) return 0;
        return result;
    };

    const years = () => {
        if (item.experience_to === 1) return 'год';
        if (item.experience_to <= 4) return 'года';
        if (item.experience_to >= 5) return 'лет';
        if (isApplicant) {
            if (item.exp_total.years === 1) return 'год';
            if (item.exp_total.years <= 4) return 'года';
            if (item.exp_total.years >= 5 && item.exp_total.years <= 20) return 'лет';
            if (item.exp_total.years > 20 && item.exp_total.years % 10 === 1) return 'год';
            if (item.exp_total.years > 20 && item.exp_total.years % 10 <= 4) return 'года';
            if (item.exp_total.years > 20 && item.exp_total.years % 10 >= 5) return 'лет';
        }
    };

    // const months = () => {
    //     if (item.exp_total.months === 1) return "месяц";
    //     if (item.exp_total.months <= 4) return "месяца";
    //     if (item.exp_total.months >= 5) return "месяцев";
    // };

    const handlelink = (id) => {
        if (!isApplicant && id !== selectedVacancy?.id) {
            dispatch(setSelectedVacancyStore(item));
            // dispatch(getVacancyForEmployer(id));
            localStorage.setItem('selectedVacancyId', id);
        } else if (isApplicant) {
            dispatch(getResumeDetailById(id));
            localStorage.setItem('selectedResumeId', id);
        }

        if (isMobile) {
            dispatch(setAsideVisible(false));
            setTimeout(() => {
                if (isEmployer && pathname !== linkHrefAccountVacancy) {
                    router.push(linkHrefAccountVacancy);
                } else if (isApplicant && pathname !== linkHrefAccountResumes) {
                    router.push(linkHrefAccountResumes);
                }
            }, 0);
        } else {
            // Для desktop версии переходим сразу
            if (isEmployer && pathname !== linkHrefAccountVacancy) {
                router.push(linkHrefAccountVacancy);
            } else if (isApplicant && pathname !== linkHrefAccountResumes) {
                router.push(linkHrefAccountResumes);
            }
        }
    };

    const handleToggleStatus = (item, e, publishValue) => {
        e.stopPropagation();
        if (setPublish) {
            dispatch(setPublish(publishValue));
        }
        dispatch(setSelectedVacancyStore(item));
        localStorage.setItem('selectedVacancyId', item.id);

        dispatch(openWarningModal());
    };

    const openDeleteModal = (e) => {
        e.stopPropagation();
        setIsDelCard(true);
    };

    const closeDeleteModal = () => {
        setIsDelCard(false);
    };

    const hendleRedact = (id, e) => {
        e.stopPropagation();
        dispatch(setFirstPageForm());
        dispatch(setStep(0));
        if (isEmployer) {
            removeFormState();
            localStorage.setItem('selectedVacancyId', id);
            dispatch(getVacancyForEmployer(id));
        } else if (isApplicant) {
            localStorage.setItem('selectedResumeId', id);
            dispatch(getResumeDetailById(id));
        }
    };

    const handleDelete = (id) => {
        if (!isApplicant) {
            dispatch(deleteVacancy(id));
            // Запускаем получение нового листа вакансий с бэка
            dispatch(setIsPatch());
            setIsDelCard(false);
        } else {
            dispatch(deleteResume(id));
            setIsDelCard(false);
        }
        // dispatch(deleteVacancy(id));
        // // Запускаем получение нового листа вакансий с бэка
        // dispatch(setIsPatch());
        // setIsDelCard(false);
    };

    const handleShowNotification = (e) => {
        e.stopPropagation();
        notificationRef.current?.show();
    };

    return (
        <>
            {isDelCard ? (
                <div className={styles.delCard}>
                    <h2 className={styles.delCard__header}>
                        {isApplicant ? 'Удалить резюме' : 'Удалить вакансию'}
                    </h2>
                    <div className={styles.delCard__footer}>
                        <div
                            className={styles.delCard__footer__left}
                            onClick={() => handleDelete(item.id)}
                        >
                            <img
                                className={styles.delCard__footer__left__img}
                                src="/images/card/trash.svg"
                                alt="delete"
                            />
                            <p className={styles.delCard__footer__left__txt}>удалить</p>
                        </div>
                        <button
                            className={styles.delCard__footer__right}
                            onClick={() => closeDeleteModal()}
                        >
                            отмена
                        </button>
                    </div>
                </div>
            ) : (
                <div
                    className={`${styles.card} ${isActive ? styles.card_active : ''} ${isArchieved ? styles.card_archive : ''} ${isSelected ? styles.selected : ''}`}
                    onClick={(e) => handlelink(item.id, e)}
                >
                    <div className={styles.card__header}>
                        <DevelopmentNotification ref={notificationRef} />
                        <h2
                            className={`${styles.card__title} ${
                                !isActive ? styles.card__archive : ''
                            }`}
                        >
                            {item.position}
                        </h2>
                        <div className={styles.card__actions}>
                            {isActive && !isApplicant && (
                                <img
                                    src="/images/card/archive.svg"
                                    alt="archive"
                                    className={styles.card__options__icons__img}
                                    onClick={(e) => handleToggleStatus(item, e, 0)}
                                />
                            )}

                            {isArchieved && !isApplicant && (
                                <img
                                    src="/images/card/active.png"
                                    alt="active"
                                    className={styles.card__options__icons__img}
                                    onClick={(e) => handleToggleStatus(item, e, 1)}
                                />
                            )}

                            {/* // TODO: Код не удалять. Раскомментировать после добавления функционала видимости для соискателя. */}
                            {/* {isActive && isApplicant && (
                    <div
                      onClick={handleShowNotification}
                    >
                      <img
                        src="/images/card/visibility.svg"
                        alt="visibility"
                        className={styles.card__options__icons__img}
                        
                      />
                    </div>
                  )} */}

                            {/* // TODO: Код не удалять. Раскомментировать после добавления функционала заметки для соискателя. */}
                            {/* { isApplicant && (
                    <div
                      onClick={handleShowNotification}
                    >
                      <img
                        src="/images/card/note.svg"
                        alt="note"
                        className={styles.card__options__icons__img}
                      />
                    </div>
                  )} */}

                            {/* Кнопка редактирования для активных и архивированных вакансий */}
                            {(isActive || isArchieved) && (
                                <Link
                                    className={'123'}
                                    href={isApplicant ? linkHrefEditResume : linkHrefEditVacancy}
                                    onClick={(e) => hendleRedact(item.id, e)}
                                >
                                    <img
                                        src="/images/card/redact.svg"
                                        alt="redact"
                                        className={styles.card__options__icons__img}
                                    />
                                </Link>
                            )}

                            {/* Кнопка удаления для всех статусов кроме неактивных */}
                            {(isActive || isArchieved || isModerated) && !isApplicant && (
                                <img
                                    src="/images/card/trash.svg"
                                    alt="delete"
                                    className={styles.card__options__icons__img}
                                    onClick={(e) => openDeleteModal(e)}
                                />
                            )}
                            {isApplicant && (
                                <img
                                    src="/images/card/trash.svg"
                                    alt="delete"
                                    className={styles.card__options__icons__img}
                                    onClick={(e) => openDeleteModal(e)}
                                />
                            )}
                        </div>
                    </div>
                    <div className={styles.card__content}>
                        <div className={styles.data}>
                            <img
                                className={styles.data__img}
                                src="/images/card/location.svg"
                                alt="location"
                            />
                            <p className={styles.data__title}>
                                {item.remote_is_available ? 'Можно удалённо' : `${item.city}`}
                                {/* ${item.address} */}
                            </p>
                        </div>
                        <div className={styles.data}>
                            <img
                                className={styles.data__img}
                                src="/images/card/experience.svg"
                                alt="experience"
                            />
                            <p className={styles.data__title}>
                                {item.no_experience
                                    ? isApplicant
                                        ? 'Нет опыта'
                                        : 'Можно без опыта'
                                    : isApplicant
                                      ? item.exp_total
                                      : `${item?.experience_from}-${item?.experience_to} ${years()}`}
                            </p>
                        </div>
                    </div>
                    <p
                        className={`${styles.card__salary} ${
                            !isActive ? styles.card__archive : ''
                        }`}
                    >
                        {item.salary_from
                            ? formatNumWithSpaces(item.salary_from) + ' ₽'
                            : `${salaryByAgreement}`}
                        {/*  {item.salary_from.toLocaleString()} ₽ */}
                    </p>
                    <div className={styles.card__options}>
                        <p
                            className={
                                isActive
                                    ? styles.card__options__days
                                    : `${styles.card__options__days} ${styles.card__options__archive}`
                            }
                        >
                            {statusInfo(item)}
                        </p>
                        <p
                            className={
                                isActive || isArchieved || isModerated
                                    ? styles.card__options__days
                                    : `${styles.card__options__days} ${styles.card__options__archive}`
                            }
                        >
                            {isArchieved
                                ? (() => {
                                      const days = leftDays(item.archived_at ?? item.created_at);
                                      return (
                                          <span>
                                              до удаления: {days} {getDayString(days)}
                                          </span>
                                      );
                                  })()
                                : statusDate(item)}
                        </p>
                    </div>
                </div>
            )}
        </>
    );
};

export default Card;
