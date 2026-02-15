'use client';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './ResumeDescription.module.scss';
import ResponseModalForEmployer from '@/components/Response/ResponseModalForEmployer/ResponseModalForEmployer';
import { getYearString, monthConvert } from '@/helpers/ageAndMonthCalculaiter';
import { expPeriodToString, format, schedule } from '@/helpers/formatAndScheduleCalculater';
import {
    educationLevel,
    languageLevel,
    languageName,
} from '@/helpers/educationAndLanguageCalculater';
import { setIdForReaction } from '@/store/favPageSlice';
import { linkHrefEmployerChat } from '@/Links';
import { parseText } from '@/hooks/useDivideIntoParagraphs';
import { salaryByAgreement } from '@/constants/textConstants';
import { getChat, getChatMessages } from '@/store/API/chatsSlice';
import { useRouter } from 'next/navigation';
import { setCurrentChat } from '@/store/chatsSlice';
import { useUserRole } from '@/hooks/useUserRole';
import { formatNumWithSpaces } from '@/helpers/formatNumberInput';

const ResumeDescription = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { isApplicant, isEmployer } = useUserRole();
    const [showResponseModalAccount, setShowResponseModalAccount] = useState(false);
    const reactionList = useSelector((state) => state.reaction.reactionList);
    const data = useSelector((state) => state.resume.resume);

    const currentCardId = useSelector((state) => state.resumeCard.currentId);

    const [isReaction, setIsReaction] = useState(
        Boolean(reactionList.find((el) => el.resume === data.id))
        // false
    );
    const [isReactionByOtherSide, setIsReactionByOtherSide] = useState(
        Boolean(reactionList.find((el) => el.resume === data.id && el.reaction_to_vacancy === 0))
    );

    // Прокрутка страницы резюме вверх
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

    // useEffect(() => {
    //   // console.log(isReaction, 'карта', reactionList.length > 0);
    //   setIsReaction(Boolean(reactionList.find((el) => el.resume === data.id)));
    // }, [currentCardId, dispatch, reactionList]);
    // Обновляем isReaction только после закрытия модалки
    useEffect(() => {
        if (!showResponseModalAccount) {
            setIsReaction(Boolean(reactionList.find((el) => el.resume === data.id)));
        }
    }, [currentCardId, reactionList, showResponseModalAccount, data.id]);
    // Вызываем getChat только после закрытия модалки
    useEffect(() => {
        if (isEmployer) {
            if (!showResponseModalAccount) {
                dispatch(getChat());
            }
        }
    }, [isReaction, showResponseModalAccount, dispatch, isEmployer]);

    // переход в чат
    const currentChatsList = useSelector((state) => state.chats.chats);
    const [currentChatId, setCurrentChatId] = useState(null);
    useEffect(() => {
        if (isEmployer) {
            let chat = currentChatsList.filter((el) => el.resume === data.id);
            if (chat[chat.length - 1]) {
                dispatch(setCurrentChat(chat[chat.length - 1]));
                setCurrentChatId(chat[chat.length - 1].id);
            }
        }
    }, [data.id, currentChatsList, isEmployer, dispatch]);

    const handleChat = () => {
        if (isEmployer && currentChatId) {
            dispatch(getChatMessages(currentChatId));
            router.push(linkHrefEmployerChat);
        }
    };
    //  Проверяем указан ли возраст и опыт и возврвщаем строку с ответом
    const ageString = `${data.age} ${getYearString(data.age)}`;
    const expString = data.total_exp ? data.total_exp : 'Нет опыта';

    // Проверяем выбран ли формат работы и возврвщаем строку с ответом
    const workFormat = () => {
        return data.work_format.length > 0 ? format(data.work_format) : 'любой формат';
    };

    // Проверяем выбран ли график работы и возвращаем строку с ответом
    const workSchedule = () => {
        return data.schedule.length > 0 ? schedule(data.schedule) : 'любой график';
    };

    const isTraining = () => {
        if (!Array.isArray(data.training) || data.training.length === 0) return false;

        return data.training.some((item) => item.faculty !== null && item.faculty !== '');
    };

    const isPrtfolio = () => {
        if (!Array.isArray(data.portfolio) || data.portfolio.length === 0) return false;
        return data.portfolio.some((item) => {
            if (!item || typeof item !== 'object') return false;
            const { portfolio_link, portfolio_file, portfolio_description } = item;
            const hasLink = portfolio_link !== null && String(portfolio_link).trim() !== '';
            const hasFile = portfolio_file !== null && String(portfolio_file).trim() !== '';
            const hasDesc =
                portfolio_description !== null && String(portfolio_description).trim() !== '';
            return hasLink || hasFile || hasDesc;
        });
    };

    const getFilledPortfolio = () => {
        if (!Array.isArray(data.portfolio) || data.portfolio.length === 0) return [];
        return data.portfolio.filter((item) => {
            if (!item || typeof item !== 'object') return false;
            const { portfolio_link, portfolio_file, portfolio_description } = item;
            const hasLink = portfolio_link !== null && String(portfolio_link).trim() !== '';
            const hasFile = portfolio_file !== null && String(portfolio_file).trim() !== '';
            const hasDesc =
                portfolio_description !== null && String(portfolio_description).trim() !== '';
            return hasLink || hasFile || hasDesc;
        });
    };

    const hendleReaction = (id) => {
        setShowResponseModalAccount(true);
        dispatch(setIdForReaction(id));
    };

    return (
        <div className={styles.card}>
            {isApplicant && (
                <div className={styles.card__headerActions}>
                    {/* TODO: Код не удалять. Раскомментировать после добавления функционала скачать резюме и добавления статусов резюме. */}
                    {/* <div className={styles.card__headerActions__wrapper}>
					<DevelopmentNotification ref={notificationRef} />
					{!isMobile && (
					<button 
						className={styles.card__visibilityDropdown}
						onClick={handleShowNotification}
					>
						<span className={styles.card__visibilityDropdown__text}>Открыто для всех</span>
						<img
							className={styles.card__visibilityDropdown__chevron}
							src='/images/card/drop-down.svg'
							alt='arrow'
						/>
					</button>
					)}
					<button 
						className={styles.card__downloadBtn}
						onClick={handleShowNotification}
					>
						<img
							src="/images/download-rounded.svg"
							alt="download"
							className={styles.card__downloadBtn__icon}
						/>
					</button>
				</div> */}
                </div>
            )}
            <div className={styles.card__info}>
                <div className={styles.card__img_wrap}>
                    <img
                        className={styles.card__info__img}
                        src={
                            data.photo !== null
                                ? `${data.photo}`
                                : // : (data.sex === "FEMALE" ? '/images/card/avatars_def/ava_def_woman.svg'
                                  '/images/card/avatars_def/logo_def_company2.svg'
                            // )
                        }
                        alt="avatar"
                    />
                </div>
                <div className={styles.card__info__data}>
                    <div className={styles.head}>
                        <div className={styles.head__title}>
                            <p className={styles.head__title__name}>
                                {data.first_name} {data.last_name}
                            </p>
                            <p className={styles.head__title__position}>{data.job_title}</p>
                        </div>
                        <div className={styles.head__extra}>
                            <p className={styles.head__extra__txt}>
                                {data.city === 'Null' ? ageString : `${data.city}, ${ageString}`}
                            </p>
                            <p className={styles.head__extra__txt}>Опыт работы: {expString}</p>
                        </div>
                        {data.salary && data.salary > 0 ? (
                            <p className={styles.head__salary}>
                                {formatNumWithSpaces(data.salary)} ₽
                            </p>
                        ) : (
                            <p className={styles.head__salary}>{salaryByAgreement}</p>
                        )}
                    </div>
                    <div className={styles.card__info__bottom}>
                        {isReaction ? (
                            <>
                                {isEmployer && (
                                    <>
                                        <div className={styles.card__info__bottom__reaction}>
                                            {/* <img
											className={styles.card__info__bottom__reaction__icon}
											src="/images/card/info.svg"
										/> */}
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
                                                {isReactionByOtherSide
                                                    ? 'Кандидат уже откликнулся на вашу вакансию'
                                                    : 'Вы отправили приглашение'}
                                            </p>
                                        </div>
                                        <div className={styles.card__info__bottom__btnblock}>
                                            <button
                                                className={styles.card__info__bottom__btnblock__btn}
                                                onClick={handleChat}
                                            >
                                                {/* <span
												className={styles.card__info__bottom__btnblock__btn}
												// href={linkHrefEmployerChat}
											> */}
                                                Перейти в чат
                                                {/* </span> */}
                                            </button>
                                        </div>
                                    </>
                                )}
                            </>
                        ) : (
                            <>
                                {' '}
                                {isEmployer && (
                                    <div className={styles.card__info__bottom__btnblock}>
                                        <button
                                            className={styles.card__info__bottom__btnblock__btn}
                                            onClick={() => hendleReaction(data.id)}
                                        >
                                            Пригласить
                                        </button>
                                        {showResponseModalAccount && (
                                            <ResponseModalForEmployer
                                                onClose={() => setShowResponseModalAccount(false)}
                                            />
                                        )}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
            <div className={styles.card__description}>
                <div className={styles.smallBox}>
                    <div className={styles.smallBox__header}>
                        <h2 className={styles.smallBox__header__title}>График и формат</h2>
                        <span className={styles.smallBox__header__period}></span>
                    </div>
                    <div className={styles.smallBox__content}>
                        <div
                            className={` ${styles.smallBox__content__str} ${styles.smallBox__content__format_schedule}`}
                        >
                            <p className={styles.smallBox__content__str__title}>график</p>
                            <p
                                className={` ${styles.smallBox__content__str__data} ${styles.smallBox__format_schedule}`}
                            >
                                {workSchedule()}
                            </p>
                        </div>
                        <div
                            className={` ${styles.smallBox__content__str} ${styles.smallBox__content__format_schedule}`}
                        >
                            <p className={styles.smallBox__content__str__title}>формат</p>
                            <p
                                className={` ${styles.smallBox__content__str__data} ${styles.smallBox__format_schedule}`}
                            >
                                {workFormat()}
                            </p>
                        </div>
                    </div>
                </div>
                {data.experience.length > 0 ? (
                    <div className={styles.smallBox}>
                        <div className={styles.smallBox__header}>
                            <h2 className={styles.smallBox__header__title}>Опыт работы</h2>
                            <span className={styles.smallBox__header__period}></span>
                        </div>
                        {data.experience.map((item) => {
                            return (
                                <div className={styles.smallBox__content} key={item.id}>
                                    <div className={styles.smallBox__content__str}>
                                        <p className={styles.smallBox__content__str__title}>
                                            {expPeriodToString(item, monthConvert)}
                                        </p>
                                        <div className={styles.smallBox__content__exp}>
                                            <div className={styles.smallBox__content__exp__header}>
                                                <p className={styles.smallBox__content__exp__title}>
                                                    {item.company_name}
                                                </p>
                                                <p className={styles.smallBox__content__exp__txt}>
                                                    {item.profession}
                                                </p>
                                            </div>
                                            {item.responsibility !== '' ? (
                                                <div
                                                    className={styles.smallBox__content__exp__main}
                                                >
                                                    <p
                                                        className={
                                                            styles.smallBox__content__exp__main__title
                                                        }
                                                    >
                                                        Обязанности
                                                    </p>
                                                    <div
                                                        className={
                                                            styles.smallBox__content__exp__main__txt
                                                        }
                                                    >
                                                        {parseText(item.responsibility)}
                                                    </div>
                                                </div>
                                            ) : (
                                                ''
                                            )}
                                            {item.achievements !== '' ? (
                                                <div
                                                    className={styles.smallBox__content__exp__main}
                                                >
                                                    <p
                                                        className={
                                                            styles.smallBox__content__exp__main__title
                                                        }
                                                    >
                                                        Достижения
                                                    </p>
                                                    <div
                                                        className={
                                                            styles.smallBox__content__exp__main__txt
                                                        }
                                                    >
                                                        {parseText(item.achievements)}
                                                    </div>
                                                </div>
                                            ) : (
                                                ''
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    ''
                )}
                {isTraining() ? (
                    <div className={styles.smallBox}>
                        <div className={styles.smallBox__header}>
                            <h2 className={styles.smallBox__header__title}>Курсы</h2>
                            <span className={styles.smallBox__header__period}></span>
                        </div>
                        {data.training.map((item) => {
                            return (
                                <div className={styles.smallBox__content} key={item.id}>
                                    <div className={styles.smallBox__content__str}>
                                        <p className={styles.smallBox__content__str__title}>
                                            {item.training_end_year}
                                        </p>
                                        <div className={styles.smallBox__content__exp}>
                                            <div className={styles.smallBox__content__exp__header}>
                                                <p className={styles.smallBox__content__exp__title}>
                                                    {item.institute_name}
                                                </p>
                                                <p className={styles.smallBox__content__exp__txt}>
                                                    {item.profession}
                                                </p>
                                            </div>
                                            {item.certificate !== null && (
                                                <a
                                                    className={styles.smallBox__link}
                                                    // href="#"
                                                    href={item.certificate}
                                                >
                                                    Посмотреть сертификат
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    ''
                )}
                {data.education.length > 0 ? (
                    <div className={styles.smallBox}>
                        <div className={styles.smallBox__header}>
                            <h2 className={styles.smallBox__header__title}>Образование</h2>
                            <span className={styles.smallBox__header__period}></span>
                        </div>
                        {data.education.map((item) => {
                            return (
                                <div className={styles.smallBox__content} key={item.id}>
                                    <div className={styles.smallBox__content__str}>
                                        <p className={styles.smallBox__content__str__title}>
                                            {item.education_end_year}
                                        </p>
                                        <div className={styles.smallBox__content__exp}>
                                            <div className={styles.smallBox__content__exp__header}>
                                                {item.education_level !== 4 ? (
                                                    <p
                                                        className={
                                                            styles.smallBox__content__exp__title
                                                        }
                                                    >
                                                        {item.institute_name}
                                                    </p>
                                                ) : (
                                                    ''
                                                )}
                                                <p className={styles.smallBox__content__exp__txt}>
                                                    {educationLevel(item.education_level)}
                                                </p>
                                            </div>
                                            {item.education_level !== 4 ? (
                                                <div
                                                    className={styles.smallBox__content__exp__main}
                                                >
                                                    <p
                                                        className={
                                                            styles.smallBox__content__exp__main__title
                                                        }
                                                    >
                                                        Факультет
                                                    </p>
                                                    <p
                                                        className={
                                                            styles.smallBox__content__exp__main__txt
                                                        }
                                                    >
                                                        {item.faculty}
                                                    </p>
                                                </div>
                                            ) : (
                                                ''
                                            )}
                                            {item.education_level !== 4 ? (
                                                <div
                                                    className={styles.smallBox__content__exp__main}
                                                >
                                                    <p
                                                        className={
                                                            styles.smallBox__content__exp__main__title
                                                        }
                                                    >
                                                        Специальность
                                                    </p>
                                                    <p
                                                        className={
                                                            styles.smallBox__content__exp__main__txt
                                                        }
                                                    >
                                                        {item.profession}
                                                    </p>
                                                </div>
                                            ) : (
                                                ''
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : null}
                {data.language.length > 0 ? (
                    <div className={styles.smallBox}>
                        <div className={styles.smallBox__header}>
                            <h2 className={styles.smallBox__header__title}>Владение языками</h2>
                            <span className={styles.smallBox__header__period}></span>
                        </div>
                        {data.language.map((item) => {
                            return (
                                <div className={styles.smallBox__content} key={item.id}>
                                    <div className={styles.smallBox__content__str}>
                                        <div className={styles.smallBox__content__exp}>
                                            <div className={styles.smallBox__content__exp__header}>
                                                <p className={styles.smallBox__content__exp__title}>
                                                    {languageName(item.language)}
                                                </p>
                                                <p className={styles.smallBox__content__exp__txt}>
                                                    {languageLevel(item.language_level)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : null}
                {isPrtfolio() ? (
                    <div className={styles.smallBox}>
                        <div className={styles.smallBox__header}>
                            <h2 className={styles.smallBox__header__title}>Портфолио</h2>
                            <span className={styles.smallBox__header__period}></span>
                        </div>
                        {getFilledPortfolio().map((item) => {
                            return (
                                <div className={styles.smallBox__container} key={item.id}>
                                    {item.portfolio_description && (
                                        <div className={styles.smallBox__container__txt}>
                                            {parseText(item.portfolio_description)}
                                        </div>
                                    )}
                                    {item.portfolio_link && (
                                        <a
                                            className={styles.smallBox__link}
                                            // href="#"
                                            href={item.portfolio_link}
                                        >
                                            Ссылка на портфолио
                                        </a>
                                    )}
                                    {item.portfolio_file && (
                                        <a
                                            className={styles.smallBox__link}
                                            // href="#"
                                            href={item.portfolio_file}
                                        >
                                            Прикрепленный файл
                                        </a>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ) : null}
                {data.about_self && data.about_self.length > 0 ? (
                    <div className={styles.smallBox}>
                        <div className={styles.smallBox__header}>
                            <h2 className={styles.smallBox__header__title}>О себе</h2>
                            <span className={styles.smallBox__header__period}></span>
                        </div>
                        <div className={styles.smallBox__container}>
                            <div className={styles.smallBox__container__txt}>
                                {parseText(data.about_self)}
                            </div>
                        </div>
                    </div>
                ) : (
                    ''
                )}
            </div>
            {/* <button onClick={() => setShowResponseModalAccount(true)}>
               SearchResume
            </button>
            {showResponseModalAccount && (
               <ResponseModalForAccount
                  onClose={() => setShowResponseModalAccount(false)}
               />
            )} */}
        </div>
    );
};

export default ResumeDescription;
