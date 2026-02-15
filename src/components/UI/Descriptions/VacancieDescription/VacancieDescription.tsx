'use client';

import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styles from './VacancieDescription.module.scss';
import ResponseModalForAccount from '@/components/Response/ResponseModalForAccount/ResponseModalForAccount';
import { format, schedule } from '@/helpers/formatAndScheduleCalculater';
import { dayOfPublication, getYearString } from '@/helpers/ageAndMonthCalculaiter';
import {
    deleteVacancyFromApplicantFavorite,
    postVacancyToApplicantFavorite,
} from '@/store/API/vacanciesSlice';
import { setIdForReaction, setIsRender } from '@/store/favPageSlice';
import { linkHrefApplicantAboutEmployer, linkHrefApplicantChat } from '@/Links';
import { getEmployerDataForApplicant } from '@/store/API/accountUserSlice';
import Link from 'next/link';
import { parseText } from '@/hooks/useDivideIntoParagraphs';
import { usePathname, useRouter } from 'next/navigation';
import {
    backPageEmployerAccountVacancy,
    backPageFavoritesVacancy,
    backPageFilterVacancy,
    backPageSearchVacancy,
} from '@/store/navigationSlice';
import { getChat, getChatMessages } from '@/store/API/chatsSlice';
import { setCurrentChat } from '@/store/chatsSlice';

const VacancieDescription = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const pathname = usePathname();
    const [showResponseModalAccount, setShowResponseModalAccount] = useState(false);

    // const isAuthorization = Boolean(
    //   useSelector((state) => state.accountUser.applicant.user.email)
    // );

    const isAuthorization = useSelector((state) => state.authorization);
    const currentVacancy = useSelector((state) => state.vacancies.vacancy);
    const currentCardId = useSelector((state) => state.favPage.currentId);
    const reactionList = useSelector((state) => state.reaction.reactionList);
    const data = currentVacancy;
    const [isReaction, setIsReaction] = useState(
        Boolean(reactionList.find((el) => el.vacancy === data.id))
    );

    // Прокрутка страницы вакансии вверх
    useEffect(() => {
        document.documentElement.style.scrollBehavior = 'smooth';
        document.body.style.scrollBehavior = 'smooth';

        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;

        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    }, [data?.id]);

    useEffect(() => {
        setIsReaction(Boolean(reactionList.find((el) => el.vacancy === data.id)));
    }, [currentCardId, dispatch, reactionList]);

    useEffect(() => {
        if (
            pathname.includes('account') &&
            pathname.includes('employer') &&
            pathname.includes('vacancy')
        ) {
            dispatch(backPageEmployerAccountVacancy());
        } else if (pathname.includes('filter')) {
            dispatch(backPageFilterVacancy());
        } else if (pathname.includes('favorites')) {
            dispatch(backPageFavoritesVacancy());
        } else {
            dispatch(backPageSearchVacancy());
        }
    }, [pathname, dispatch]);

    const hendleLike = (id, e) => {
        e.stopPropagation();
        if (data.is_favorited === true) {
            dispatch(deleteVacancyFromApplicantFavorite(id));
            setIsRender();
            dispatch(setIsRender());
        } else {
            dispatch(postVacancyToApplicantFavorite(id));
            dispatch(setIsRender());
        }
    };

    // переход в чат
    const currentChatsList = useSelector((state) => state.chats.chats);
    const [currentChatId, setCurrentChatId] = useState(null);

    useEffect(() => {
        let chat = currentChatsList.filter((el) => el.vacancy === data.id);
        if (chat[chat.length - 1]) {
            dispatch(setCurrentChat(chat[chat.length - 1]));
            console.log(chat, currentChatsList, data.id);
            setCurrentChatId(chat[chat.length - 1].id);
        }
    }, [data.id, currentChatsList]);

    useEffect(() => {
        dispatch(getChat());
    }, [isReaction]);

    const handleChat = () => {
        console.log('Handle chat');
        dispatch(getChatMessages(currentChatId));
    };

    const hendleReaction = (id) => {
        console.log('Handle reaction');

        setShowResponseModalAccount(true);
        dispatch(setIdForReaction(id));
    };
    return (
        <div className={styles.card}>
            <div className={styles.card__info}>
                <div className={styles.card__info__head}>
                    <div className={styles.title}>
                        <h3 className={styles.title__position}>{data.position}</h3>
                        <button
                            className={styles.title__logo}
                            onClick={(e) => {
                                e.preventDefault();
                                dispatch(getEmployerDataForApplicant(data.employer.user));
                                router.push(linkHrefApplicantAboutEmployer);
                            }}
                        >
                            <img
                                className={styles.title__logo__img}
                                src={
                                    data &&
                                    data?.employer?.logo !== null &&
                                    data?.employer?.logo !== undefined
                                        ? `${data.employer.logo}`
                                        : '/images/card/avatars_def/logo_def_company1.svg'
                                }
                                alt="logo"
                            />

                            <p className={styles.title__logo__company}>
                                {data?.employer?.company_name}
                            </p>
                            <img
                                className={styles.title__logo__chevron}
                                src="/images/card/chevron.svg"
                                alt="arrow"
                            />
                        </button>
                    </div>
                    <div className={styles.extra}>
                        <div className={styles.extra__box}>
                            <img
                                className={styles.extra__box__img}
                                src="/images/card/location.svg"
                                alt="location"
                            />
                            <p className={styles.extra__box__title}>
                                {data.remote_is_available
                                    ? `Можно удаленно`
                                    : `${data.city}, ${data.address}`}
                            </p>
                        </div>
                        <div className={styles.extra__box}>
                            <img
                                className={styles.extra__box__img}
                                src="/images/card/experience.svg"
                                alt="experience"
                            />
                            <p className={styles.extra__box__title}>
                                Опыт работы:{' '}
                                {data.no_experience
                                    ? 'нет опыта'
                                    : `${data.experience_from}-${
                                          data.experience_to
                                      } ${getYearString(data.experience_to)}`}
                            </p>
                        </div>
                        <p className={styles.extra__box}>{dayOfPublication(data.created_at)}</p>
                    </div>
                </div>
                {isAuthorization ? (
                    <div className={styles.card__info__bottom}>
                        {isReaction ? (
                            <>
                                <div className={styles.card__info__bottom__reaction}>
                                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24ZM10.6666 10.6663C10.6666 9.92996 11.2636 9.33301 12 9.33301C12.7363 9.33301 13.3333 9.92996 13.3333 10.6663V17.333C13.3333 18.0694 12.7363 18.6663 12 18.6663C11.2636 18.6663 10.6666 18.0694 10.6666 17.333V10.6663ZM12.0833 8.16687C12.8657 8.16687 13.5 7.5326 13.5 6.75018C13.5 5.96777 12.8657 5.3335 12.0833 5.3335C11.3009 5.3335 10.6666 5.96777 10.6666 6.75018C10.6666 7.5326 11.3009 8.16687 12.0833 8.16687Z"
                                            fill="#606E80"
                                        />
                                    </svg>

                                    <p className={styles.card__info__bottom__reaction__txt}>
                                        Вы откликнулись
                                    </p>
                                </div>
                                <div className={styles.card__info__bottom__btnblock}>
                                    <button
                                        className={styles.card__info__bottom__btnblock__btn}
                                        onClick={handleChat}
                                    >
                                        <Link
                                            className={styles.card__info__bottom__btnblock__btn}
                                            href={linkHrefApplicantChat}
                                        >
                                            Перейти в чат
                                        </Link>
                                    </button>
                                    <button
                                        className={styles.card__info__bottom__btnblock__like}
                                        onClick={(e) => hendleLike(data.id, e)}
                                    >
                                        <img
                                            className={
                                                styles.card__info__bottom__btnblock__like__img
                                            }
                                            src={
                                                data.is_favorited
                                                    ? '/images/card/hearts-fill.png'
                                                    : '/images/card/heart.svg'
                                            }
                                            alt="like"
                                        />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className={styles.card__info__bottom__btnblock}>
                                    <button
                                        className={styles.card__info__bottom__btnblock__btn}
                                        onClick={() => hendleReaction(data.id)}
                                    >
                                        Откликнуться
                                    </button>
                                    <button
                                        className={styles.card__info__bottom__btnblock__like}
                                        onClick={(e) => hendleLike(data.id, e)}
                                    >
                                        <img
                                            className={
                                                styles.card__info__bottom__btnblock__like__img
                                            }
                                            src={
                                                data.is_favorited
                                                    ? '/images/card/hearts-fill.png'
                                                    : '/images/card/heart.svg'
                                            }
                                            alt="like"
                                        />
                                    </button>
                                </div>
                            </>
                        )}
                        {showResponseModalAccount && (
                            <ResponseModalForAccount
                                onClose={() => {
                                    setShowResponseModalAccount(false);
                                }}
                                id={data.id}
                            />
                        )}
                    </div>
                ) : (
                    ''
                )}
                <p className={styles.card__info__period}></p>
            </div>
            <div className={styles.card__description}>
                <div className={styles.card__description__info}>{parseText(data.description)}</div>
                {(data.work_schedule.length > 0 || data.work_format.length > 0) && (
                    <div className={styles.smallBox}>
                        <div className={styles.smallBox__header}>
                            <h2 className={styles.smallBox__header__title}>График и формат</h2>
                            <span className={styles.smallBox__header__period}></span>
                        </div>
                        <div className={styles.smallBox__content}>
                            {data.work_schedule.length > 0 && (
                                <div
                                    className={` ${styles.smallBox__content__str} ${styles.smallBox__content__format_schedule}`}
                                >
                                    <p className={styles.smallBox__content__str__title}>график</p>
                                    <p
                                        className={` ${styles.smallBox__content__str__data} ${styles.smallBox__format_schedule}`}
                                    >
                                        {schedule(data.work_schedule)}
                                    </p>
                                </div>
                            )}
                            {data.work_format.length > 0 && (
                                <div
                                    className={` ${styles.smallBox__content__str} ${styles.smallBox__content__format_schedule}`}
                                >
                                    <p className={styles.smallBox__content__str__title}>формат</p>
                                    <p
                                        className={` ${styles.smallBox__content__str__data} ${styles.smallBox__format_schedule}`}
                                    >
                                        {format(data.work_format)}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
                <div className={styles.bigBox}>
                    <div className={styles.bigBox__header}>
                        <h2 className={styles.bigBox__header__title}>Требования</h2>
                        <span className={styles.bigBox__header__period}></span>
                    </div>
                    <div className={styles.bigBox__content}>
                        {parseText(data.qualification_requirements)}
                    </div>
                </div>
                <div className={styles.bigBox}>
                    <div className={styles.bigBox__header}>
                        <h2 className={styles.bigBox__header__title}>Обязанности</h2>
                        <span className={styles.bigBox__header__period}></span>
                    </div>
                    <div className={styles.bigBox__content}>{parseText(data.responsibilities)}</div>
                </div>
                <div className={styles.bigBox}>
                    <div className={styles.bigBox__header}>
                        <h2 className={styles.bigBox__header__title}>Условия</h2>
                        <span className={styles.bigBox__header__period}></span>
                    </div>
                    <div className={styles.bigBox__content}>{parseText(data.conditions)}</div>
                </div>
            </div>
        </div>
    );
};

export default VacancieDescription;
