'use client';
import styles from './Message.module.scss';
import { useSelector } from 'react-redux';
import { getEmployerData, getApplicantData } from '@/store/API/accountUserSlice';
import { useCookie } from '@/hooks/useCookie';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { BASE_URL } from '@/store/API/path';
import { useUserId } from '@/hooks/useUserId';
import { parseText } from '@/hooks/useDivideIntoParagraphs';

const Message = ({ message, isOwnMessage, employer, applicant }) => {
    const pathname = usePathname();
    const firstMessagefromChat = useSelector((state) => state.chats.chatMessages[0].id);
    const coverLetterForEmpty = {
        employerMessage: `<p>Здравствуйте, ${applicant}!</p><p>Рассмотрели ваше резюме и видим потенциал. Готовы обсудить нашу вакансию? Свяжитесь с нами для уточнения деталей.</p><p>С уважением, ${employer}</p>`,
        applicantMessage: 'Отклик без сопроводительного письма',
    };

    const isNotReceiver = useUserId('access_token') !== message.receiver;
    const firstMessage = pathname.includes('applicant')
        ? isNotReceiver
            ? coverLetterForEmpty.applicantMessage
            : coverLetterForEmpty.employerMessage
        : isNotReceiver
          ? coverLetterForEmpty.employerMessage
          : coverLetterForEmpty.applicantMessage;

    const currentChat = useSelector((state) => state.userChats.currentChat);

    const employerData = useSelector((state) => state.accountUser.employer);
    const applicantData = useSelector((state) => state.accountUser.applicant);
    const userMode = useCookie('user_mode');
    const file = message.file;
    const getFileName = (fileUrl) => {
        return decodeURIComponent(fileUrl?.split('/').pop());
    };
    const avatarApplicant = currentChat.applicant.photo
        ? `${BASE_URL}${currentChat.applicant.photo}`
        : '/images/card/avatars_def/logo_def_company1.svg';
    const avatarEmployer = currentChat.employer.logo
        ? `${BASE_URL}${currentChat.employer.logo}`
        : '/images/card/avatars_def/logo_def_company2.svg';

    const getAvatar = () => {
        if (pathname.includes('applicant')) {
            return isOwnMessage ? avatarApplicant : avatarEmployer;
        }
        if (pathname.includes('employer')) {
            return isOwnMessage ? avatarEmployer : avatarApplicant;
        }
        return '';
    };

    const avatar = getAvatar();
    return !file && !message.text && message.id !== firstMessagefromChat ? null : (
        <div
            className={`${styles.message} ${isOwnMessage ? styles.myMessage : styles.otherMessage}`}
        >
            <div className={styles.avatarContainer}>
                <img src={avatar} alt="avatar" className={styles.avatar} />
            </div>

            <div className={styles.messageContent}>
                <div className={styles.messageText}>
                    {message.id === firstMessagefromChat && !message.text
                        ? parseText(firstMessage)
                        : parseText(message.text)}
                </div>
                {file && (
                    <div className={styles.attachedFiles}>
                        <img
                            src="/images/chats/attach.svg"
                            alt="Attached_file"
                            className={styles.icon}
                        />
                        <a href={file} target="_blank" className={styles.fileName}>
                            {getFileName(file)}
                        </a>
                    </div>
                )}

                <div className={styles.timeContainer}>
                    <span className={styles.messageTime}>
                        {new Date(message.created_at).toLocaleTimeString('ru-RU', {
                            hour: '2-digit',
                            minute: '2-digit',
                        })}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Message;
