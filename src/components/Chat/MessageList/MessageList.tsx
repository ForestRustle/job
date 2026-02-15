// export default MessageList;
import Message from '@/components/Chat/Message/Message';
import styles from './MessageList.module.scss';
import ReactionButtons from '@/components/UI/ReactionButtons/ReactionButtons';
import ReactionChatButton from '@/components/UI/ReactionChatButton/ReactionChatButton';
import ReactionChatStatus from '@/components/UI/ReactionChatStatus/ReactionChatStatus';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { patchReaction } from '@/store/API/reactionSlice';
import { reactionTexts } from '@/reactionsTexts';
import { getChat, getChatMessages } from '@/store/API/chatsSlice';

const MessageList = ({ messages, currentUserId }) => {
    const pathname = usePathname();
    const dispatch = useDispatch();
    const currentReaction = useSelector((state) => state.userChats.currentChat.reactions);
    const currentChat = useSelector((state) => state.userChats.currentChat);
    const chatBodyRef = useRef(null);

    useEffect(() => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
        }
    }, [messages]);

    const [reactionStatus, setReactionStatus] = useState({
        statusApplicant: '',
        statusEmployer: '',
        agree: false,
        disagree: false,
    });

    const [reactionStatusFirst, setReactionStatusFirst] = useState({
        statusApplicant: '',
        statusEmployer: '',
        agree: false,
        disagree: false,
    });

    const getReactionStatusChatFirst = () => {
        // отклик соискателя
        if (currentReaction.reaction_to_vacancy === 0) {
            setReactionStatusFirst((prev) => ({
                ...prev,
                statusApplicant: reactionTexts.applicant[0],
                statusEmployer: reactionTexts.employer[0],
                agree: false,
                disagree: false,
            }));
        }

        // отклик работодателя
        if (currentReaction.reaction_to_resume === 2 || currentReaction.reaction_to_resume === 0) {
            setReactionStatusFirst((prev) => ({
                ...prev,
                statusApplicant: reactionTexts.applicant[2],
                statusEmployer: reactionTexts.employer[2],
                agree: true,
                disagree: false,
            }));
        }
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
                disagree: true,
                agree: false,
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
        getReactionStatusChatFirst();
        getReactionStatusChat();
    }, [currentReaction]);

    const groupMessagesByDate = (messages) => {
        const groups = {};
        messages.forEach((message) => {
            const date = new Date(message.created_at).toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
            });
            if (!groups[date]) {
                groups[date] = [];
            }
            groups[date].push(message);
        });
        return groups;
    };

    const onClickReset = async (e) => {
        e.preventDefault();

        try {
            // Сначала обновляем реакцию
            if (pathname.includes('applicant')) {
                await dispatch(
                    patchReaction({
                        id: currentReaction.id,
                        data: { reaction_to_vacancy: 1 },
                    })
                ).unwrap();
            } else {
                await dispatch(
                    patchReaction({
                        id: currentReaction.id,
                        data: { reaction_to_resume: 1 },
                    })
                ).unwrap();
            }

            // Затем обновляем сообщения чата
            await dispatch(getChatMessages(currentChat.id)).unwrap();

            // И наконец обновляем сам чат
            await dispatch(getChat()).unwrap();
        } catch (error) {
            console.error('Ошибка при сбросе реакции:', error);
        }
    };

    const onClickAgree = async (e) => {
        e.preventDefault();

        try {
            // Сначала обновляем реакцию
            if (pathname.includes('applicant')) {
                await dispatch(
                    patchReaction({
                        id: currentReaction.id,
                        data: { reaction_to_vacancy: 2 },
                    })
                ).unwrap();
            } else {
                await dispatch(
                    patchReaction({
                        id: currentReaction.id,
                        data: { reaction_to_resume: 2 },
                    })
                ).unwrap();
            }

            // Затем обновляем сообщения чата
            await dispatch(getChatMessages(currentChat.id)).unwrap();

            // И наконец обновляем сам чат
            await dispatch(getChat()).unwrap();
        } catch (error) {
            console.error('Ошибка при обновлении реакции:', error);
        }
    };
    const groupedMessages = groupMessagesByDate(messages);
    return (
        <div className={styles.chatBody} ref={chatBodyRef}>
            {Object.entries(groupedMessages).map(([date, dateMessages], index) => (
                <div className={styles.dataBox} key={date}>
                    <div className={styles.messageDate}>{date}</div>
                    {index === 0 && (
                        <ReactionChatStatus
                            statusReaction={
                                pathname.includes('applicant')
                                    ? reactionStatusFirst.statusApplicant
                                    : reactionStatusFirst.statusEmployer
                            }
                            agree={reactionStatusFirst.agree}
                            disagree={reactionStatusFirst.disagree}
                        />
                    )}
                    {dateMessages.map((message) => (
                        <Message
                            key={message.id}
                            employer={currentChat.employer.company_name}
                            applicant={currentChat.applicant.first_name}
                            message={message}
                            isOwnMessage={message.receiver !== currentUserId}
                        />
                    ))}{' '}
                    {index === 0 &&
                        (pathname.includes('applicant')
                            ? currentReaction.reaction_to_vacancy === null
                            : currentReaction.reaction_to_resume === null) && (
                            <ReactionChatButton
                                onClickReset={onClickReset}
                                onClickAgree={onClickAgree}
                            />
                        )}{' '}
                    {/* {index === 0 && !reactionButtonApplicant && (
            <ReactionChatButton
              onClickReset={onClickReset}
              onClickAgree={onClickAgree}
            />
          )} */}
                </div>
            ))}
            <div className={styles.statusEnd}>
                {!(
                    currentReaction.reaction_to_resume === null ||
                    currentReaction.reaction_to_vacancy === null
                ) && (
                    <ReactionChatStatus
                        statusReaction={
                            pathname.includes('applicant')
                                ? reactionStatus.statusApplicant
                                : reactionStatus.statusEmployer
                        }
                        agree={reactionStatus.agree}
                        disagree={reactionStatus.disagree}
                    />
                )}
            </div>
        </div>
    );
};

export default MessageList;
