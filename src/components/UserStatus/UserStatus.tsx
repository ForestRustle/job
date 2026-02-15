// // import Link from "next/link";
// // import styles from "./UserStatus.module.scss";

// // const UserStatus = ({ currentChat }) => {
// //   if (!currentChat?.id) {
// //     return (
// //       <div className={styles.emptyState}>
// //         Выберите чат, чтобы узнать детали отклика, приглашения или отказа
// //       </div>
// //     );
// //   }
// //   return (
// //     <div className={styles.chatHeader}>
// //       <div className={styles.headerLeft}>
// //         <div className={styles.logoContainer}>
// //           <img
// //             src="/images/chats/company.svg"
// //             alt="logo"
// //             className={styles.logo}
// //           />
// //         </div>
// //         <div className={styles.statusContainer}>
// //           <p className={styles.companyName}>Сбербанк</p>
// //           <p className={styles.status}>Онлайн</p>
// //         </div>
// //       </div>
// //       <div className={styles.headerRight}>
// //         <Link href="/">О компании</Link>
// //       </div>
// //     </div>
// //   );
// // };

// // export default UserStatus;
'use client';
import styles from './UserStatus.module.scss';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getEmployerDataForApplicant } from '@/store/API/accountUserSlice';
import { useCookie } from '@/hooks/useCookie';
import {
    linkHrefAccountVacancy,
    linkHrefApplicantAboutEmployer,
    linkHrefApplicantAboutEmployersVacancies,
    linkHrefEmployerChatResume,
} from '@/Links';
import BackButton from '../UI/BackButton/BackButton';
import { usePathname, useRouter } from 'next/navigation';
import { getVacancyForApplicant, getVacancyForEmployer } from '@/store/API/vacanciesSlice';
import { BASE_URL } from '@/store/API/path';
import { backPageApplicantChat } from '@/store/navigationSlice';
import Cookies from 'js-cookie';
import { setCurrentId } from '@/store/favPageSlice';

const UserStatus = ({ isMobile, isAsideVisible, onGoBack }) => {
    const dispatch = useDispatch();
    const router = useRouter();
    const pathname = usePathname();
    const currentChat = useSelector((state) => state.userChats.currentChat);
    const vacancyData = useSelector((state) => state.vacancies.vacancy);
    const employerData = useSelector((state) => state.accountUser.employer);
    const applicantData = useSelector((state) => state.accountUser.applicant);
    const userMode = useCookie('user_mode');

    const chatPartner = userMode === 'employer' ? applicantData : employerData;
    const isApplicantChat = pathname.includes('applicant');
    const profileImage = isApplicantChat
        ? currentChat.employer && currentChat.employer.logo
            ? `${BASE_URL}${currentChat.employer.logo}`
            : '/images/card/avatars_def/logo_def_company2.svg'
        : currentChat.applicant && currentChat.applicant.photo
          ? `${BASE_URL}${currentChat.applicant.photo}`
          : '/images/card/avatars_def/logo_def_company1.svg';

    useEffect(() => {
        isApplicantChat
            ? dispatch(getVacancyForApplicant(currentChat.vacancy))
            : dispatch(getVacancyForEmployer(currentChat.vacancy));
    }, [currentChat]);

    return (
        <div className={styles.chatHeader}>
            <div className={styles.headerLeft}>
                {isMobile && !isAsideVisible && (
                    <div className={styles.backBtn}>
                        <BackButton
                            isMobile={isMobile}
                            isAsideVisible={isAsideVisible}
                            onGoBack={onGoBack}
                        />
                    </div>
                )}
                <div className={styles.logoContainer}>
                    <img
                        alt="profile"
                        src={
                            profileImage
                                ? profileImage
                                : '/images/card/avatars_def/logo_def_company1.svg'
                        }
                        className={
                            styles.logo
                                ? styles.logo
                                : '/images/card/avatars_def/logo_def_company1.svg'
                        }
                    />
                </div>
                <div className={styles.statusContainer}>
                    <p className={styles.companyName}>
                        {isApplicantChat
                            ? currentChat.employer?.company_name
                            : `${currentChat.applicant?.first_name} ${currentChat.applicant?.last_name}`}
                    </p>
                    {/* <p className={styles.status}>Онлайн</p> */}
                </div>
            </div>
            <div className={styles.headerRight}>
                {isApplicantChat && chatPartner && (
                    <button
                        onClick={() => {
                            dispatch(getEmployerDataForApplicant(currentChat.employer.uuid));
                            dispatch(backPageApplicantChat());
                            router.push(linkHrefApplicantAboutEmployer);
                        }}
                        className={styles.link}
                    >
                        О компании
                    </button>
                )}
                {!isApplicantChat && chatPartner && (
                    <button
                        onClick={() => {
                            // dispatch(getResumeDetailById(currentChat.resume));
                            //для записи резюме чата
                            Cookies.set('resume_from_chat_for_employer', currentChat.resume, {
                                expires: 7,
                                secure: true,
                                sameSite: 'strict',
                            });
                            router.push(linkHrefEmployerChatResume);
                        }}
                        className={styles.link}
                    >
                        Резюме
                    </button>
                )}
            </div>
            <div className={styles.vacWrap}>
                <span className={styles.vac}>Вакансия</span>
                {/* <button
          className={styles.vacBtn}
          onClick={() => router.push(linkHrefApplicantAboutEmployersVacancies)}
        > */}
                {/* <button
          className={styles.vacBtn}
          onClick={async () => {
            localStorage.removeItem("selectedVacancyId");
            dispatch(setCurrentId(vacancyData.id));
            await dispatch(getVacancyForEmployer(vacancyData.id))
            router.push(linkHrefAccountVacancy);
            console.log("вакансия", vacancyData.id)
          }}
        > */}
                <button
                    className={styles.vacBtn}
                    onClick={async () => {
                        // localStorage.removeItem("selectedVacancyId");
                        localStorage.setItem('selectedVacancyId', vacancyData.id);
                        dispatch(setCurrentId(vacancyData.id));
                        await dispatch(getVacancyForEmployer(vacancyData.id));
                        dispatch(getEmployerDataForApplicant(currentChat.employer.uuid));
                        if (userMode === 'applicant') {
                            router.push(linkHrefApplicantAboutEmployersVacancies);
                        } else {
                            router.push(linkHrefAccountVacancy);
                        }
                        console.log('вакансия', vacancyData.id);
                    }}
                >
                    <span className={styles.vacName}>{vacancyData.position}</span>
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M9 5.5L15.3586 11.8586C15.4367 11.9367 15.4367 12.0633 15.3586 12.1414L9 18.5"
                            stroke="#404B5A"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default UserStatus;
