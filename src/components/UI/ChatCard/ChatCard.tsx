'use client';

import styles from './ChatCard.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import {
    setAllChats,
    setCurrentChat,
    setCurrentChatsList,
    setInputValue,
} from '@/store/chatsSlice';
import ChatSkeleton from '@/components/UI/ChatSkeleton/ChatSkeleton';
import { getVacanciesList } from '@/store/API/vacanciesSlice';
import { useUserId } from '@/hooks/useUserId';
import { getApplicantData } from '@/store/API/accountUserSlice';
import { getResumeList } from '@/store/API/resumeSlice';
import {
    deleteChatMessage,
    getAllMessagesFromChat,
    getChat,
    getChatMessages,
    patchChatMessage,
} from '@/store/API/chatsSlice';
import { getReactionList } from '@/store/API/reactionSlice';
import { BASE_URL } from '../../../store/API/path';
import { useCookie } from '@/hooks/useCookie';
import { usePathname } from 'next/navigation';
import ReactionChatStatus from '../ReactionChatStatus/ReactionChatStatus';
import { reactionTexts } from '@/reactionsTexts';
import { parseText } from '@/hooks/useDivideIntoParagraphs';

const ChatCard = (props) => {
    const dispatch = useDispatch();
    const pathname = usePathname();
    const chat = props.chat;
    const currentReaction = chat.reactions;
    const isApplicant = pathname.includes('applicant');
    // console.log(chat);
    const id = chat.id;
    const onOptionClick = props.onOptionClick;
    const currentChat = useSelector((state) => state.userChats.currentChat);
    const currentChatsList = useSelector((state) => state.userChats.currentChatsList);
    const avatarApplicant = chat.applicant.photo
        ? `${BASE_URL}${chat.applicant.photo}`
        : '/images/card/avatars_def/logo_def_company1.svg';
    const avatarEmployer = chat.employer.logo
        ? `${BASE_URL}${chat.employer.logo}`
        : '/images/card/avatars_def/logo_def_company2.svg';
    const [lastMessageTime, setLastMessageTime] = useState('');
    const [reactionStatus, setReactionStatus] = useState({
        statusApplicant: '',
        statusEmployer: '',
        agree: false,
        disagree: false,
    });
    const reactionList = useSelector((state) => state.registration.reactionList);
    // console.log(reactionList);
    let dataChat = {};

    useEffect(() => {
        const messageDate = new Date(chat.last_message.created_at);
        const now = new Date();

        // Проверка на сегодня
        if (messageDate.toDateString() === now.toDateString()) {
            const hours = messageDate.getHours().toString().padStart(2, '0');
            const minutes = messageDate.getMinutes().toString().padStart(2, '0');
            setLastMessageTime(`${hours}:${minutes}`);
        }
        // Проверка на вчера
        else if (
            messageDate.toDateString() === new Date(now.setDate(now.getDate() - 1)).toDateString()
        ) {
            setLastMessageTime('вчера');
        }
        // В противном случае формат ДД.ММ
        else {
            const day = messageDate.getDate().toString().padStart(2, '0');
            const month = (messageDate.getMonth() + 1).toString().padStart(2, '0'); // Месяцы начинаются с 0
            setLastMessageTime(`${day}.${month}`);
        }
    }, [chat.last_message.created_at]);

    // async function getDataChat(id) {
    //   // const chatMessages = getAllMessagesFromChat(id);
    //   // const currentReaction = reactionList.filter(el => )
    //   try {
    //     const response = await fetch(`${BASE_URL}/chat/${id}/messages/`, {
    //       headers: {
    //         'Content-Type': 'application/json',
    //         Authorization: `Bearer ${useCookie('access_token')}`,
    //       },
    //     });
    //     console.log('Response status:', response.status);

    //     if (!response.ok) {
    //       const errorText = await response.text();
    //       const errorObject = JSON.parse(errorText);
    //       console.log('Error response:', errorObject);
    //     }

    //     const responseJson = await response.json();
    //     console.log(response, responseJson);
    //     dataChat.messages = responseJson;
    //     // return responseJson;
    //   } catch (error) {
    //     console.error('Get data error:', error);
    //   }
    // }
    // const id = chat.id;
    // const firstMemberId = chat.members[0];
    // const secondMemberId = chat.members[1];
    // const reactionsFirstMember = dispatch(getReactionById(firstMemberId));
    // const reactionsSecondMember = getReactionById(secondMemberId);
    // console.log(reactionsFirstMember, reactionsSecondMember);
    // const chatMessages = getAllMessagesFromChat(id);
    // console.log(chatMessages);

    //   const messages = getAllMessagesFromChat(id);

    //   const isLoading = useSelector(state => state.chats.isLoading);
    //   useEffect(() => {
    //    //  dispatch(getChat());
    //     // dispatch(getChatMessages(16));
    //     // dispatch(deleteChatMessage(16, 24));
    //     // getAllMessagesFromChat(id);
    //   }, []);

    //   const inputValue = useSelector((state) => state.userChats.inputValue);
    const chatMessages = useSelector((state) => state.chats.chatMessages);

    //   const firstMemberId = chat.members[0];
    //   const secondMemberId = chat.members[1];
    // const reactionsFirstMember = dispatch((firstMemberId));
    // const reactionsSecondMember = dispatch((secondMemberId);
    // console.log(reactionsFirstMember, reactionsSecondMember);
    //   const chatMessages = getAllMessagesFromChat(id);
    // useEffect(() => {
    //   console.log(chatMessages);
    // },[dispatch]);
    const hendleSelectChat = (id) => {
        const newCurrentChat = currentChatsList.find((el) => el.id === id);
        dispatch(setCurrentChat(newCurrentChat));
        dispatch(
            patchChatMessage({
                data: { was_read: true },
                chat_id: chat.id,
                message_id: chat.last_message.id,
            })
        );
        if (onOptionClick) onOptionClick();
    };
    const getReactionStatusChat = () => {
        // отклик соискателя
        if (
            currentReaction.reaction_to_resume === null &&
            currentReaction.reaction_to_vacancy === 0
        ) {
            setReactionStatus((prev) => ({
                ...prev,
                statusApplicant: reactionTexts.applicant[0],
                statusEmployer: reactionTexts.employer[0],
                agree: false,
                disagree: false,
            }));
        }
        //отклик соискателя, раб-ль отказал
        if (currentReaction.reaction_to_vacancy === 0 && currentReaction.reaction_to_resume === 1) {
            setReactionStatus((prev) => ({
                ...prev,
                statusApplicant: reactionTexts.applicant[1],
                statusEmployer: reactionTexts.employer[1],
                disagree: true,
                agree: false,
            }));
        }
        //отклик соискателя,  раб-ль принял
        if (currentReaction.reaction_to_vacancy === 0 && currentReaction.reaction_to_resume === 2) {
            setReactionStatus((prev) => ({
                ...prev,
                statusApplicant: reactionTexts.applicant[2],
                statusEmployer: reactionTexts.employer[2],
                agree: true,
                disagree: false,
            }));
        }
        // отклик работодателя
        if (
            (currentReaction.reaction_to_resume === 2 ||
                currentReaction.reaction_to_resume === 0) &&
            currentReaction.reaction_to_vacancy === null
        ) {
            setReactionStatus((prev) => ({
                ...prev,
                statusApplicant: reactionTexts.applicant[2],
                statusEmployer: reactionTexts.employer[2],
                agree: true,
                disagree: false,
            }));
        }
        // раб-ль пригласил, соискатель отказал
        if (
            currentReaction.reaction_to_vacancy === 1 &&
            (currentReaction.reaction_to_resume === 2 || currentReaction.reaction_to_resume === 0)
        ) {
            setReactionStatus((prev) => ({
                ...prev,
                statusApplicant: reactionTexts.applicant[3],
                statusEmployer: reactionTexts.employer[3],
                agree: false,
                disagree: false,
            }));
        }
        // раб-ль пригласил, соискатель принял
        if (
            currentReaction.reaction_to_vacancy === 2 &&
            (currentReaction.reaction_to_resume === 2 || currentReaction.reaction_to_resume === 0)
        ) {
            setReactionStatus((prev) => ({
                ...prev,
                statusApplicant: reactionTexts.applicant[4],
                statusEmployer: reactionTexts.employer[4],
                agree: true,
                disagree: false,
            }));
        }
    };

    useEffect(() => {
        getReactionStatusChat();
    }, [currentReaction]);

    const cutText = (text) => {
        const isMobile = window.innerWidth <= 580;
        const maxLength = isMobile ? 15 : 27;

        if (text.length > maxLength) {
            return text.slice(0, maxLength - 3) + '...';
        }
        return text;
    };

    return (
        <div
            className={`${styles.chat} ${id === currentChat.id && styles.chat_active}`}
            onClick={() => hendleSelectChat(id)}
        >
            <img
                className={styles.chat__avatar}
                src={isApplicant ? avatarEmployer : avatarApplicant}
                alt="avatar"
            />
            <div className={styles.chat__avatar__span}></div>
            <div className={styles.chat__content}>
                <div className={styles.chat__content__title}>
                    <h3 className={styles.chat__content__title__header}>
                        {isApplicant
                            ? cutText(chat.employer.company_name)
                            : `${chat.applicant.first_name} ${cutText(chat.applicant.last_name)}`}
                    </h3>
                    <p className={styles.chat__content__title__time}>{lastMessageTime}</p>
                </div>
                <div className={styles.chat__content__middle}>
                    <p className={styles.chat__content__middle__message}>
                        {!chat.last_message.text ? 'Файл' : parseText(chat.last_message.text)}
                    </p>
                    {!chat.last_message.was_read && (
                        <p className={styles.chat__content__middle__net}></p>
                    )}
                </div>
                <div className={styles.chat__content__status}>
                    <ReactionChatStatus
                        statusReaction={
                            pathname.includes('applicant')
                                ? reactionStatus.statusApplicant
                                : reactionStatus.statusEmployer
                        }
                        agree={reactionStatus.agree}
                        disagree={reactionStatus.disagree}
                        left={true}
                    />
                </div>
            </div>
        </div>
    );
};

export default ChatCard;
