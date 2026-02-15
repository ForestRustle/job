'use client';
import MessageList from '@/components/Chat/MessageList/MessageList';
import MessageInput from '@/components/UI/MessageInput/MessageInput';
import UserStatus from '@/components/UserStatus/UserStatus';
import { useEffect, useRef, useState } from 'react';
import styles from './ChatWindow.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { postChatMessage, getChatMessages, getChat } from '@/store/API/chatsSlice';
import { useUserId } from '@/hooks/useUserId';
import { usePathname } from 'next/navigation';

const ChatWindow = ({ isMobile, isAsideVisible, onGoBack }) => {
    const dispatch = useDispatch();
    const pathname = usePathname();
    const currentUserId = useUserId('access_token');
    const messages = useSelector((state) => state.chatsAndMessages.chatMessages);
    const currentChat = useSelector((state) => state.userChats.currentChat);
    const [error, setError] = useState('');
    const currentReaction = useSelector((state) => state.userChats.currentChat.reactions);
    const isDisabled =
        currentReaction?.reaction_to_resume === 1 || currentReaction?.reaction_to_vacancy === 1;

    useEffect(() => {
        if (currentChat?.id) {
            dispatch(getChatMessages(currentChat.id));
        }
    }, [currentChat?.id, dispatch]);

    const handleSendMessage = async (sendText) => {
        const messageText = sendText.get('text');
        console.log('sendText', sendText);
        const file = sendText.get('file');
        setError('');

        if (!file && !messageText) {
            return;
        }

        if (!currentChat.applicant || !currentChat.employer) {
            setError(`Ошибка: некорректное количество участников `);
            return;
        }

        const receiverId = pathname.includes('applicant')
            ? currentChat.employer.uuid
            : currentChat.applicant.uuid;

        try {
            let response;

            if (file) {
                if (file.size > 20 * 1024 * 1024) {
                    setError('Размер файла не должен превышать 20MB');
                    return;
                }

                const allowedTypes = [
                    'application/pdf',
                    'image/jpeg',
                    'image/jpg',
                    'image/png',
                    'image/x-png',
                    'application/msword',
                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                ];

                if (!allowedTypes.includes(file.type)) {
                    setError('Разрешены только файлы форматов PDF, PNG, JPG, DOC или DOCX');
                    return;
                }

                const apiFormData = new FormData();
                apiFormData.append('chat.resume', currentChat.resume.toString());
                apiFormData.append('chat.vacancy', currentChat.vacancy.toString());
                apiFormData.append('text', messageText);
                apiFormData.append('receiver', receiverId);
                apiFormData.append('file', file);
                // Выведем содержимое FormData для проверки
                for (let pair of apiFormData.entries()) {
                }

                response = await dispatch(
                    postChatMessage({
                        data: null,
                        formData: apiFormData,
                        isFormData: true,
                    })
                ).unwrap();
            } else {
                const messageData = {
                    chat: {
                        resume: Number(currentChat.resume),
                        vacancy: Number(currentChat.vacancy),
                    },
                    text: messageText,
                    receiver: receiverId,
                };
                response = await dispatch(
                    postChatMessage({
                        data: messageData,
                        formData: null,
                        isFormData: false,
                    })
                ).unwrap();
            }
            dispatch(getChatMessages(currentChat.id));
            dispatch(getChat());
        } catch (error) {
            console.error('Ошибка отправки:', error);
            setError(
                error.non_field_errors?.[0] || error.file?.[0] || 'Не удалось отправить сообщение'
            );
        }
    };

    if (!currentChat?.id) {
        return (
            <div className={styles.chatEmptyContainer}>
                <div className={styles.emptyState}>
                    Выберите чат, чтобы узнать детали отклика, приглашения или отказа
                </div>
                <hr />
            </div>
        );
    }

    return (
        <div className={styles.chatContainer}>
            <UserStatus isMobile={isMobile} isAsideVisible={isAsideVisible} onGoBack={onGoBack} />
            <hr />
            {error && <div className={styles.errorMessage}>{error}</div>}
            <MessageList messages={messages} currentUserId={currentUserId} />
            <hr className={styles.hr} />
            <MessageInput onSend={handleSendMessage} isDisabled={isDisabled} />
        </div>
    );
};

export default ChatWindow;
