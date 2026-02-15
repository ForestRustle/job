'use client';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import styles from './Footer.module.scss';
import { useRouter } from 'next/navigation';
import {
    linkHrefApplicantAccount,
    linkHrefApplicantChat,
    linkHrefEmployerAccount,
    linkHrefEmployerChat,
    linkHrefResumes,
    linkHrefVacancies,
} from '@/Links';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import { showModalLog } from '@/store/modalSlice';
import { useCookie } from '@/hooks/useCookie';
import { switchToFalseKeys } from '@/store/API/autorizationAndRegistrationSlice';
import { disableAutorization } from '@/store/authorizationSlice';
import { switchToApplicant, switchToEmployer } from '@/store/modeSlice';
import { clearFilterData } from '@/store/filterSlice';
import Cookies from 'js-cookie';
import { setPage } from '@/store/pageSliceAccount';

const Footer = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const mode = useSelector(({ mode }) => mode);
    const { isMobile } = useResponsiveLayout();
    // Получение текущего года
    const currentYear = new Date().getFullYear();
    const handleChangeMode = (selectedItem) => {
        if (selectedItem === 'applicant') {
            // Очищаем фильтр при смене на соискателя
            dispatch(clearFilterData());
            dispatch(disableAutorization);
            dispatch(switchToApplicant);
            router.push('/vacancies');
            Cookies.remove('access_token');
            Cookies.remove('refresh_token');
            Cookies.remove('user_mode');
            dispatch(switchToFalseKeys());
        }
        if (selectedItem === 'employer') {
            // Очищаем фильтр при смене на работодателя
            dispatch(clearFilterData());
            dispatch(disableAutorization);
            dispatch(switchToEmployer);
            router.push('/resumes');
            Cookies.remove('access_token');
            Cookies.remove('refresh_token');
            Cookies.remove('user_mode');
            dispatch(switchToFalseKeys());
            dispatch(showModalLog());
        }
    };
    const clickAccount = () => {
        if (useCookie('access_token')) {
            useCookie('user_mode') === 'applicant'
                ? router.push(linkHrefApplicantAccount)
                : router.push(linkHrefEmployerAccount);
        } else {
            dispatch(showModalLog);
            return;
        }
    };
    const clickChat = () => {
        if (useCookie('access_token')) {
            useCookie('user_mode') === 'applicant'
                ? router.push(linkHrefApplicantChat)
                : router.push(linkHrefEmployerChat);
            dispatch(setPage(1));
        } else {
            dispatch(showModalLog);
            return;
        }
    };
    const clickFeedback = () => {
        if (useCookie('access_token')) {
            if (useCookie('user_mode') === 'applicant') {
                router.push(linkHrefApplicantAccount);
                dispatch(setPage(3));
            } else {
                router.push(linkHrefEmployerAccount);
                dispatch(setPage(4));
            }
        } else {
            dispatch(showModalLog);
            return;
        }
    };
    return (
        <footer className={styles.footer}>
            <div className={styles.footer_top}>
                <button
                    className={styles.footer_logo}
                    onClick={() =>
                        useCookie('user_mode') === 'applicant'
                            ? router.push(linkHrefVacancies)
                            : useCookie('user_mode') === 'employer'
                              ? router.push(linkHrefResumes)
                              : router.push(linkHrefVacancies)
                    }
                >
                    <svg
                        width="83"
                        height="32"
                        viewBox="0 0 83 32"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M20.9178 2.33783C19.3508 3.24974 17.8668 3.76479 15.1497 7.73635C12.4208 6.99514 11.6643 6.99368 11.2824 6.89008C11.8492 6.12022 12.501 5.41689 13.2255 4.79344C14.5847 3.68623 16.1811 2.90825 17.8901 2.52021C18.9353 2.28384 19.9091 2.19482 20.7822 2.39472C16.9281 1.28145 12.641 1.76586 9.00544 3.74727C5.44573 5.6849 2.73733 9.10493 1.59303 13.0852C0.448736 17.0656 1.02307 21.5084 3.02158 25.0875C5.08131 28.6811 8.79262 31.2316 12.7882 32.3156C12.7882 32.3156 11.3975 29.8878 11.7022 24.2295C12.0331 18.1015 12.899 15.4489 14.0987 12.3732C16.1205 7.18191 17.3056 6.09927 18.4237 4.73067C19.1526 3.8325 19.9904 3.02871 20.9178 2.33783ZM2.59447 13.2953C3.29134 10.5712 4.75924 8.10636 6.82181 6.19703C8.36989 6.81567 8.40633 6.95722 9.98794 7.4533C8.64823 9.49864 7.61998 11.7321 6.93696 14.0803C4.96032 13.6076 4.54925 13.628 2.59447 13.2953ZM11.8144 16.2675C11.141 18.7479 11.1089 20.382 10.9034 23.4022C8.99961 22.8843 10.5637 23.3118 8.64248 22.8566L7.12355 22.4437C6.98653 20.0304 7.29556 17.6725 7.80576 15.3045M10.7838 24.5987C10.8392 26.6647 11.2386 29.6324 12.3713 31.592C11.0972 31.1849 9.97482 29.9476 9.26346 28.7045C8.56376 27.3913 7.96027 26.7099 7.21393 24.0588C7.18623 23.9129 7.17457 23.7189 7.14687 23.5788C9.05209 24.0895 8.95442 24.0355 10.7838 24.5987ZM12.6089 8.22949C14.4966 8.81311 12.7445 8.31852 14.6497 8.83648C13.4048 11.171 12.8654 13.1524 12.2649 15.3643C8.64102 14.3794 9.81009 14.7267 8.01275 14.305C8.63376 12.0007 9.56554 9.7918 10.7824 7.73927L12.6089 8.23679V8.22949ZM9.3378 4.23899C11.0283 3.23582 12.8903 2.55555 14.829 2.23278C16.4838 1.97354 18.1713 2.00761 19.8143 2.33345C18.5359 2.18754 15.7983 2.42829 14.329 3.20888C12.9237 4.01428 12.1672 4.79489 11.1075 6.02487C10.9938 6.18829 10.6468 6.4553 10.5244 6.68437C8.84947 6.29626 8.55939 6.39254 6.83347 6.19265C7.59994 5.45816 8.43903 4.80358 9.3378 4.23899ZM2.56241 13.4179C4.4166 14.1197 4.76062 14.3459 6.64397 14.9251C5.99804 17.2736 5.69606 19.7034 5.74748 22.1387C4.31748 21.8163 4.33643 21.9534 2.8729 21.755C2.56423 20.8933 2.36443 19.9963 2.27815 19.0849C1.97844 17.1977 2.07475 15.2687 2.56095 13.4208L2.56241 13.4179ZM2.84082 21.8805C4.32768 22.483 4.24168 22.591 5.75623 23.0696C5.79559 23.411 6.0259 23.7991 6.06526 24.1435C7.26349 27.7502 8.08709 28.0581 9.04334 29.6383C6.15468 27.8324 3.9658 25.0966 2.83646 21.8805H2.84082Z"
                            fill="#F5F6FD"
                        />
                        <path
                            d="M11.8144 16.2675C11.141 18.7479 11.1089 20.382 10.9034 23.4022C8.99961 22.8843 10.5637 23.3118 8.64248 22.8566L7.12355 22.4437C6.98653 20.0304 7.29556 17.6725 7.80576 15.3045M20.9178 2.33783C19.3508 3.24974 17.8668 3.76479 15.1497 7.73635C12.4208 6.99514 11.6643 6.99368 11.2824 6.89008C11.8492 6.12022 12.501 5.41689 13.2255 4.79344C14.5847 3.68623 16.1811 2.90825 17.8901 2.52021C18.9353 2.28384 19.9091 2.19482 20.7822 2.39472C16.9281 1.28145 12.6409 1.76586 9.00544 3.74727C5.44573 5.6849 2.73733 9.10493 1.59303 13.0852C0.448736 17.0656 1.02307 21.5084 3.02158 25.0875C5.08131 28.6811 8.79262 31.2316 12.7882 32.3156C12.7882 32.3156 11.3975 29.8878 11.7022 24.2295C12.0331 18.1015 12.899 15.4489 14.0987 12.3732C16.1205 7.18191 17.3056 6.09927 18.4237 4.73067C19.1526 3.8325 19.9904 3.02871 20.9178 2.33783ZM2.59447 13.2953C3.29134 10.5712 4.75924 8.10636 6.82181 6.19703C8.36989 6.81567 8.40633 6.95722 9.98794 7.4533C8.64823 9.49864 7.61998 11.7321 6.93696 14.0803C4.96032 13.6076 4.54925 13.628 2.59447 13.2953ZM10.7838 24.5987C10.8392 26.6647 11.2386 29.6324 12.3713 31.592C11.0972 31.1849 9.97482 29.9476 9.26346 28.7045C8.56376 27.3913 7.96027 26.7099 7.21393 24.0588C7.18623 23.9129 7.17457 23.7189 7.14687 23.5788C9.05209 24.0895 8.95442 24.0355 10.7838 24.5987ZM12.6089 8.22949C14.4966 8.81311 12.7445 8.31852 14.6497 8.83648C13.4048 11.171 12.8654 13.1524 12.2649 15.3643C8.64102 14.3794 9.81009 14.7267 8.01275 14.305C8.63376 12.0007 9.56554 9.7918 10.7824 7.73927L12.6089 8.23679V8.22949ZM9.3378 4.23899C11.0284 3.23582 12.8903 2.55555 14.829 2.23278C16.4838 1.97354 18.1713 2.00761 19.8143 2.33345C18.5359 2.18754 15.7983 2.42829 14.329 3.20888C12.9237 4.01428 12.1672 4.79489 11.1075 6.02487C10.9938 6.18829 10.6468 6.4553 10.5244 6.68437C8.84947 6.29626 8.55939 6.39254 6.83347 6.19265C7.59994 5.45816 8.43904 4.80358 9.3378 4.23899ZM2.56241 13.4179C4.4166 14.1197 4.76062 14.3459 6.64397 14.9251C5.99804 17.2736 5.69606 19.7034 5.74748 22.1387C4.31748 21.8163 4.33643 21.9534 2.8729 21.755C2.56423 20.8933 2.36443 19.9963 2.27815 19.0849C1.97844 17.1977 2.07475 15.2687 2.56095 13.4208L2.56241 13.4179ZM2.84082 21.8805C4.32768 22.483 4.24168 22.591 5.75623 23.0696C5.79559 23.411 6.0259 23.7991 6.06526 24.1435C7.26349 27.7502 8.08709 28.0581 9.04334 29.6383C6.15468 27.8324 3.9658 25.0966 2.83646 21.8805H2.84082Z"
                            stroke="#F5F6FD"
                            strokeWidth="0.42"
                            strokeMiterlimit="10"
                        />
                        <path
                            d="M21.2539 21.0898L24.3982 18.5C24.4169 18.4883 24.438 18.4807 24.4599 18.4779C24.4819 18.475 24.5042 18.4769 24.5253 18.4834C24.5465 18.4899 24.566 18.5009 24.5825 18.5155C24.599 18.5302 24.6122 18.5483 24.6212 18.5686C25.1941 19.8569 26.8778 23.6308 27.5396 25.1176C27.7218 25.5262 27.8041 25.9765 27.1904 26.1662C26.5986 26.3486 24.0744 26.6222 23.6984 26.5157C23.3631 26.4209 23.1136 26.145 22.9999 25.8167C22.5408 24.4992 21.5309 21.7726 21.2539 21.0898Z"
                            fill="#F5F6FD"
                        />
                        <path
                            d="M9.23189 22.0081L7.83833 25.6105C7.72609 25.9796 8.28585 26.4407 8.67068 26.4377C9.28146 26.4377 10.6255 26.4377 11.2843 26.445C11.4799 26.4463 11.671 26.3869 11.8315 26.2751C11.992 26.1633 12.114 26.0045 12.1808 25.8206L16.9912 10.5997L20.223 17.93C20.223 17.93 17.6603 17.8847 16.9738 17.93C16.2872 17.9752 14.1808 21.2756 14.1808 21.2756C14.1808 21.2756 13.9986 21.6871 14.2726 21.8257C14.5044 21.9409 17.0131 21.9088 17.7944 21.8972C18.0083 21.893 18.2175 21.8343 18.4023 21.7264C18.7011 21.5499 19.9037 20.4498 19.9037 20.4498L23.3045 17.6046C23.3045 17.6046 24.0509 16.9363 23.9139 16.6153C23.7768 16.2944 20.1778 6.75505 20.1778 6.75505C20.1778 6.75505 19.9766 6.43115 18.5743 6.42969C17.1399 6.42969 15.1691 6.42969 14.7114 6.75652C14.2537 7.08334 9.51032 20.8714 9.51032 20.8714L9.23189 22.0081Z"
                            fill="#F5F6FD"
                        />
                        <path
                            d="M21.4783 21.0259L24.6225 18.4375C24.6413 18.4258 24.6624 18.4182 24.6843 18.4154C24.7062 18.4125 24.7285 18.4144 24.7497 18.4209C24.7708 18.4274 24.7903 18.4384 24.8069 18.453C24.8234 18.4677 24.8366 18.4858 24.8456 18.5061C25.4184 19.7944 26.8295 23.6843 27.4913 25.1711C27.6735 25.5796 27.5146 25.94 26.9009 26.1297C26.2872 26.3193 24.2887 26.4477 23.9112 26.3412C23.5774 26.2464 23.2581 26.1136 23.1444 25.7839C22.6896 24.4736 21.7552 21.7116 21.4783 21.0259Z"
                            fill="#F5F6FD"
                        />
                        <path
                            d="M9.12059 21.8713L7.72703 25.4738C7.61479 25.8429 8.17308 26.304 8.55792 26.3011C9.17015 26.3011 10.5127 26.3011 11.173 26.3084C11.3686 26.3096 11.5597 26.2502 11.7202 26.1384C11.8807 26.0266 12.0027 25.8678 12.0695 25.6839L16.8799 10.463L20.1117 17.7933C20.1117 17.7933 17.549 17.748 16.8624 17.7933C16.1759 17.8385 14.0549 21.1389 14.0549 21.1389C14.0549 21.1389 13.8727 21.5503 14.1467 21.6875C14.3785 21.8042 16.8872 21.7721 17.6686 21.759C17.8824 21.756 18.0918 21.6977 18.2764 21.5898C18.568 21.4132 19.7778 20.3131 19.7778 20.3131L23.1787 17.4679C23.1787 17.4679 23.925 16.7997 23.788 16.4787C23.651 16.1577 20.0519 6.61837 20.0519 6.61837C20.0519 6.61837 19.8507 6.29443 18.4484 6.29297C17.014 6.29297 15.0432 6.29297 14.5855 6.6198C14.1278 6.94663 9.39027 20.7348 9.39027 20.7348L9.12059 21.8713Z"
                            fill="#F5F6FD"
                        />
                        <path
                            d="M21.3545 20.7534L24.4988 18.1651C24.5174 18.1531 24.5384 18.1452 24.5603 18.1421C24.5822 18.139 24.6045 18.1407 24.6257 18.1471C24.6469 18.1535 24.6665 18.1644 24.6831 18.1791C24.6997 18.1938 24.7129 18.2119 24.7218 18.2322C25.2932 19.522 26.7057 23.4104 27.3675 24.8986C27.5497 25.3071 27.3908 25.6675 26.7844 25.8572C26.178 26.0469 24.1722 26.1753 23.7947 26.0688C23.4609 25.9739 23.1416 25.8412 23.0279 25.5114C22.5658 24.1953 21.6358 21.4377 21.3545 20.7534Z"
                            fill="#F5F6FD"
                            stroke="#F5F6FD"
                            strokeWidth="0.42"
                            strokeMiterlimit="10"
                        />
                        <path
                            d="M7.59606 25.2022C7.48528 25.5699 8.04358 26.0324 8.42842 26.0295C9.03919 26.0295 10.3832 26.0295 11.0435 26.0295C11.2388 26.0314 11.4299 25.9725 11.5903 25.8609C11.7506 25.7492 11.8723 25.5904 11.9386 25.4065L16.749 10.1842L19.9807 17.5159C19.9807 17.5159 17.4181 17.4707 16.7315 17.5159C16.0449 17.5612 13.9385 20.8601 13.9385 20.8601C13.9385 20.8601 13.7549 21.273 14.0304 21.4102C14.2621 21.5269 16.7708 21.4948 17.5522 21.4816C17.7656 21.4789 17.9746 21.4206 18.1586 21.3124C18.4589 21.1359 19.66 20.0357 19.66 20.0357L23.0623 17.1906C23.0623 17.1906 23.8086 16.5209 23.6716 16.2013C23.5346 15.8818 19.9355 6.34099 19.9355 6.34099C19.9355 6.34099 19.7329 6.01562 18.332 6.01562C16.8962 6.01562 14.9269 6.01562 14.4691 6.34245C14.0114 6.66928 9.36718 20.4793 9.36718 20.4793L7.59606 25.2022Z"
                            fill="#F5F6FD"
                            stroke="#F5F6FD"
                            strokeWidth="0.42"
                            strokeMiterlimit="10"
                        />
                        <path
                            d="M22.7581 30.3598C13.0746 34.0249 3.13596 27.2957 3.18552 17.0035C3.14179 6.7128 13.474 -0.213374 23.156 3.44886C25.2158 4.20028 26.6633 5.11805 28.1399 6.6486C28.1839 6.69473 28.2394 6.72823 28.3006 6.74567C28.3619 6.76312 28.4267 6.76387 28.4883 6.74781H28.497C28.5569 6.73205 28.6117 6.70103 28.6561 6.65779C28.7004 6.61456 28.7328 6.56059 28.7502 6.50109C28.7675 6.4416 28.7691 6.3786 28.7549 6.31828C28.7407 6.25797 28.7111 6.20237 28.6691 6.15688C24.4505 1.64547 17.7232 -0.398662 11.3224 2.03942C4.05868 4.71826 -0.279438 12.6424 1.33715 20.2266C3.33858 30.227 14.3107 35.8064 23.5438 31.5678C26.9723 30.0519 29.7303 27.2622 31.3498 23.9253C31.3728 23.8784 31.3842 23.8266 31.383 23.7743C31.3818 23.7221 31.368 23.6709 31.3428 23.625C31.3177 23.5792 31.2818 23.5402 31.2384 23.5112C31.1949 23.4822 31.1451 23.4641 31.0932 23.4584H31.0845C31.0194 23.4518 30.9539 23.4651 30.8966 23.4967C30.8394 23.5282 30.793 23.5764 30.7638 23.635C29.0991 26.9047 26.2755 29.0743 22.7581 30.3598Z"
                            fill="#F5F6FD"
                            stroke="#F5F6FD"
                            strokeWidth="0.42"
                            strokeMiterlimit="10"
                        />
                        <path
                            d="M28.56 20.4V13.4H32.68L33.7 14.42V17.98L32.68 19H29.72V20.4H28.56ZM32.54 14.4H29.72V18H32.54V14.4ZM34.6612 18V15.8L38.4812 15.7V14.4H34.8612V13.4H38.6412L39.6412 14.4V19H35.6612L34.6612 18ZM35.8212 16.64V18.02H38.4812V16.44L35.8212 16.64ZM41.9173 18H44.7373V14.9H41.9173V18ZM41.7573 19L40.7573 18V12.98L41.7373 12H45.7173V12.98H41.9173V13.96H45.0773L45.8973 14.78V18L44.8973 19H41.7573ZM46.8984 18.02V14.38L47.8784 13.4H50.9184L51.8984 14.38V18.02L50.9184 19H47.8784L46.8984 18.02ZM48.0584 18.02H50.7384V14.38H48.0584V18.02ZM55.7745 19H54.6145V14.42H52.5945V13.4H57.7945V14.42H55.7745V19ZM58.4502 18V15.8L62.2702 15.7V14.4H58.6502V13.4H62.4302L63.4302 14.4V19H59.4502L58.4502 18ZM59.6102 16.64V18.02H62.2702V16.44L59.6102 16.64Z"
                            fill="#F5F6FD"
                        />
                    </svg>
                </button>
                <div className={styles.button_box}>
                    <div className={styles.button_links}>
                        <div className={styles.link_wrap}>
                            {mode ? (
                                <button
                                    className={styles.link}
                                    onClick={() => handleChangeMode('employer')}
                                >
                                    Работодателям
                                </button>
                            ) : (
                                <button
                                    className={styles.link}
                                    onClick={() => handleChangeMode('applicant')}
                                >
                                    Соискателям
                                </button>
                            )}
                        </div>
                        <div className={styles.link_wrap}>
                            <button className={styles.link} onClick={clickAccount}>
                                Личный кабинет
                            </button>
                        </div>
                        <div className={styles.link_wrap}>
                            <button className={styles.link} onClick={clickChat}>
                                Чаты
                            </button>
                        </div>
                        <div className={styles.link_wrap}>
                            <button className={styles.link} onClick={clickFeedback}>
                                Обратная связь
                            </button>
                        </div>
                    </div>
                    <div className={styles.button_contacts}>
                        <a className={styles.contact} href="mailto:rabota@ktsf.ru">
                            rabota@ktsf.ru
                        </a>
                    </div>
                </div>
            </div>
            <div className={styles.line}></div>
            <div className={styles.footer_bottom}>
                <div className={styles.copy_right}>
                    <div>
                        &copy;<span> Акатосфера Работа {currentYear}</span>
                        <div className={styles.copy_right_text}>
                            <a
                                className={styles.copy_right_link}
                                href="https://salfa.ru/"
                                target="blank"
                            >
                                Веб-студия Сарафан:{' '}
                            </a>
                            создание сайтов, разработка приложений и ИИ
                        </div>
                    </div>
                </div>
                <div className={styles.rights}>
                    <Link
                        className={styles.right_agree}
                        href="/agreement"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Пользовательское соглашение
                    </Link>
                    <Link
                        className={styles.right_cookie}
                        href="/cookies"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Использование Cookies
                    </Link>
                    <Link
                        className={styles.right_privacy}
                        href="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Политика конфиденциальности
                    </Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
// const Footer = () => {
//   const mode = useSelector(({ mode }) => mode);

//   // Получение текущего года
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className={styles.footer}>
//       <div className={styles.footerContent}>
//         {/* Logo */}
//         <div className={styles.logoColumn}>
//           <Link href="/">
//             <div className={styles.footer__logowrap}>
//               <Image
//                 className={styles.footer__logo}
//                 src="/images/footer/Logo.png"
//                 alt="Logo"
//                 width={76}
//                 height={32}
//               />
//             </div>
//           </Link>
//         </div>

//         {/* Links: Личный кабинет, Чаты */}
//         <div className={styles.linksColumn}>
//           <Link href="/profile">Личный кабинет</Link>
//           <Link href="/chats">Чаты</Link>
//         </div>

//         {/* Links: Соискателям/Работодателям and Обратная связь */}
//         <div className={styles.secondaryLinksColumn}>
//           {mode ? (
//             <Link href="/vacancies">Работодателям</Link>
//           ) : (
//             <Link href="/resumes">Соискателям</Link>
//           )}
//           <Link href="/feedback">Обратная связь</Link>
//         </div>

//         {/* Contact information */}
//         <div className={styles.contactColumn}>
//           <a href="tel:+79169999999">+7 (916) 999 99 99</a>
//           <a href="mailto:rabota@gmail.com">rabota@gmail.com</a>
//         </div>
//       </div>

//       <div className={styles.footerBottom}>
//         {/* Dynamic year */}
//         <span className={styles.copyright}>
//           {" "}
//           <div className={styles.copyrightIcon}> &copy;</div> company{" "}
//           {currentYear}
//         </span>

//         {/* Legal links */}
//         <div className={styles.legalLinks}>
//           <Link href="/agreement" target="_blank" rel="noopener noreferrer">
//             Пользовательское соглашение
//           </Link>
//           <Link href="/cookies" target="_blank" rel="noopener noreferrer">
//             Использование Cookies
//           </Link>
//           <Link href="/privacy" target="_blank" rel="noopener noreferrer">
//             Политика конфиденциальности
//           </Link>
//         </div>
//       </div>
//     </footer>
//   );
// };
