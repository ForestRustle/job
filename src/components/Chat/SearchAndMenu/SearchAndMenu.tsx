'use client';

import styles from './SearchAndMenu.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import {
    setAllChats,
    setCurrentChat,
    setCurrentChatsList,
    setInputValue,
} from '@/store/chatsSlice';
import ChatSkeleton from '@/components/UI/ChatSkeleton/ChatSkeleton';
import { useUserId } from '@/hooks/useUserId';
import { getApplicantData } from '@/store/API/accountUserSlice';
import {
    deleteChatMessage,
    getAllMessagesFromChat,
    getChat,
    getChatMessages,
} from '@/store/API/chatsSlice';
import { getReactionById, getReactionList } from '@/store/API/reactionSlice';
import ChatCard from '@/components/UI/ChatCard/ChatCard';
import useResponsiveLayout from '@/hooks/useResponsiveLayout';
import BackButton from '@/components/UI/BackButton/BackButton';
import { usePathname } from 'next/navigation';
import { linkHrefResumes, linkHrefVacancies } from '@/Links';

const SearchAndMenu = ({ onOptionClick }) => {
    const { isMobile, isAsideVisible } = useResponsiveLayout();
    const pathname = usePathname();
    const dispatch = useDispatch();
    // usePreventScroll();
    // Создаём стэйт загрузки для отображения/скрытия скелетонов
    const [isLoad, setIsLoad] = useState(true);
    // const isLoading = useSelector((state) => state.chats.isLoading);
    const dataChatsFromBack = useSelector((state) => state.chats.chats);
    // console.log(dataChatsFromBack);

    useEffect(() => {
        dispatch(getChat());
        dispatch(getReactionList());
        // dispatch(getChatMessages(16));
        // dispatch(deleteChatMessage(16, 24));
        // getAllMessagesFromChat(id);
    }, []);

    // назначаем нужное количество отображаемых скелетонов
    const n = 5;
    const chatsData = dataChatsFromBack.length > 0 ? dataChatsFromBack : [];

    useEffect(() => {
        dispatch(setCurrentChatsList(dataChatsFromBack));
        dispatch(setAllChats(dataChatsFromBack));
        setIsLoad(false);
    }, [dataChatsFromBack]);

    const currentChatsList = useSelector((state) => state.userChats.currentChatsList);
    const [chatList, setChatList] = useState(currentChatsList);

    useEffect(() => {
        setChatList(currentChatsList);
    }, [currentChatsList]);

    const currentChat = useSelector((state) => state.userChats.currentChat);
    const inputValue = useSelector((state) => state.userChats.inputValue);

    const handleSearch = (e, inputValue) => {
        e.preventDefault();
        if (pathname.includes('employer')) {
            setChatList(
                currentChatsList.filter(
                    (el) =>
                        el.applicant?.first_name
                            ?.toLowerCase()
                            .includes(inputValue.toLowerCase()) ||
                        el.applicant?.last_name?.toLowerCase().includes(inputValue.toLowerCase())
                )
            );
        } else {
            setChatList(
                currentChatsList.filter((el) =>
                    el.employer?.company_name?.toLowerCase().includes(inputValue.toLowerCase())
                )
            );
        }

        // dispatch(setCurrentChatsList(newChatsList));
        // dispatch(setAllChats(newChatsList));
    };

    //!interval
    // setInterval(() => {
    //   dispatch(getChat());
    // }, 60000);

    return (
        <div className={styles.container}>
            {isMobile && (
                <div className={styles.backButton}>
                    <BackButton
                        isMobile={isMobile}
                        isAsideVisible={isAsideVisible}
                        linkToBack={
                            pathname.includes('apllicant') ? linkHrefVacancies : linkHrefResumes
                        }
                        nameLink="Чат и отклики"
                    />
                </div>
            )}
            {!isMobile ? (
                <form className={styles.container__input}>
                    {/* type="search" || type="text"*/}
                    <input
                        className={styles.input}
                        placeholder="Поиск"
                        value={inputValue}
                        type="text"
                        onChange={(e) => dispatch(setInputValue(e.target.value))}
                    />

                    <button
                        className={styles.btn}
                        type="submit"
                        onClick={(e) => handleSearch(e, inputValue)}
                    >
                        <img
                            className={styles.filter__img}
                            src="/images/header/search.svg"
                            alt="Search"
                        />
                    </button>
                </form>
            ) : (
                <form
                    className={styles.searchFormWrapper}
                    onSubmit={(e) => handleSearch(e, inputValue)}
                >
                    <button
                        type="submit"
                        className={styles.searchButton}
                        onClick={(e) => handleSearch(e, inputValue)}
                    >
                        <img
                            src={
                                inputValue.length > 0
                                    ? '/images/search/searchBtn-mobile_active.svg'
                                    : '/images/search/searchBtn-mobile.svg'
                            }
                            alt="Search"
                        />
                    </button>

                    {inputValue.length > 0 ? (
                        <button
                            className={styles.cleanInput}
                            onClick={(e) => {
                                e.preventDefault();
                                dispatch(setInputValue(''));
                            }}
                        >
                            <img src={'/images/search/delete.svg'} alt="clean" />
                        </button>
                    ) : null}
                    <input
                        type="text"
                        placeholder="Поиск"
                        className={styles.inputSearch}
                        value={inputValue}
                        onChange={(e) => dispatch(setInputValue(e.target.value))}
                    />
                </form>
            )}
            <div className={styles.container__chats}>
                {chatList.length === 0 ? (
                    isLoad ? (
                        [...Array(n)].map((item, index) => <ChatSkeleton key={index} />)
                    ) : (
                        <p className={styles.container__chats__message}>
                            У Вас нет начатых диалогов
                        </p>
                    )
                ) : (
                    chatList.map((chat) => {
                        // const id = chat.id;
                        // const firstMemberId = chat.members[0];
                        // const secondMemberId = chat.members[1];
                        // const reactionsFirstMember = dispatch(getReactionById(firstMemberId));
                        // const reactionsSecondMember = getReactionById(secondMemberId);
                        // console.log(reactionsFirstMember, reactionsSecondMember);
                        // const chatMessages = getAllMessagesFromChat(id);
                        // console.log(chatMessages);
                        return <ChatCard chat={chat} key={chat.id} onOptionClick={onOptionClick} />;
                    })
                )}
            </div>
        </div>
    );
};

export default SearchAndMenu;
