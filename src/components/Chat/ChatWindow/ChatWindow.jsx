// "use client";
// import MessageList from "@/components/MessageList/MessageList";
// import MessageInput from "@/components/UI/MessageInput/MessageInput";
// import UserStatus from "@/components/UserStatus/UserStatus";
// import { useEffect, useState } from "react";
// import styles from "./ChatWindow.module.scss";
// import { useSelector } from "react-redux";

// const ChatWindow = () => {
//   const [messages, setMessages] = useState([]);

//   const handleSendMessage = (formData) => {
//     const message = formData.get("message");
//     const files = formData.getAll("file");

//     const userMessage = {
//       text: message,
//       time: new Date().toLocaleTimeString("ru-RU", {
//         hour: "2-digit",
//         minute: "2-digit",
//         hour12: false,
//       }),
//       sender: "me",
//       date: new Date().toLocaleDateString("ru-RU", {
//         day: "numeric",
//         month: "long",
//       }),
//       avatar: "/images/chats/user.svg",
//       files,
//     };

//     setMessages((prevMessages) => [...prevMessages, userMessage]);

//     setTimeout(() => {
//       const botMessage = {
//         text: "Это ответ от бота!",
//         time: new Date().toLocaleTimeString("ru-RU", {
//           hour: "2-digit",
//           minute: "2-digit",
//           hour12: false,
//         }),
//         sender: "other",
//         date: new Date().toLocaleDateString("ru-RU", {
//           day: "numeric",
//           month: "long",
//         }),
//         avatar: "/images/chats/company.svg",
//       };
//       setMessages((prevMessages) => [...prevMessages, botMessage]);
//     }, 1000);
//   };

//   return (
//     <div className={styles.chatContainer}>
//       <UserStatus />
//       <hr />
//       <MessageList messages={messages} />
//       <hr />
//       <MessageInput onSend={handleSendMessage} />
//     </div>
//   );
// };

// export default ChatWindow;

'use client';
import MessageList from '@/components/Chat/MessageList/MessageList';
import MessageInput from '@/components/UI/MessageInput/MessageInput';
import UserStatus from '@/components/UserStatus/UserStatus';
import { useEffect, useRef, useState } from 'react';
import styles from './ChatWindow.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import {
  postChatMessage,
  getChatMessages,
  getChat,
} from '@/store/API/chatsSlice';
import { useUserId } from '@/hooks/useUserId';
import { usePathname } from 'next/navigation';

const ChatWindow = ({ isMobile, isAsideVisible, onGoBack }) => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const currentUserId = useUserId('access_token');
  const messages = useSelector((state) => state.chatsAndMessages.chatMessages);
  const currentChat = useSelector((state) => state.userChats.currentChat);
  const [error, setError] = useState('');

  useEffect(() => {
    if (currentChat?.id) {
      dispatch(getChatMessages(currentChat.id));
    }
  }, [currentChat?.id, dispatch]);

  //!interval
  // setInterval(() => {
  //   dispatch(getChatMessages(currentChat.id));
  // }, 15000);

  const handleSendMessage = async (sendText) => {
    const messageText = sendText.get('text');
    const file = sendText.get('file');
    setError('');

    console.log('=== Отправка сообщения ===');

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
          setError(
            'Разрешены только файлы форматов PDF, PNG, JPG, DOC или DOCX'
          );
          return;
        }

        const apiFormData = new FormData();
        apiFormData.append('chat.resume', currentChat.resume.toString());
        apiFormData.append('chat.vacancy', currentChat.vacancy.toString());
        // Альтернативный вариант - отправить как один JSON-строку
        // const chatData = JSON.stringify({
        //   resume: currentChat.resume,
        //   vacancy: currentChat.vacancy
        // });
        // apiFormData.append('chat', chatData);

        apiFormData.append('text', messageText);
        apiFormData.append('receiver', receiverId);
        apiFormData.append('file', file);

        // Выведем содержимое FormData для проверки
        for (let pair of apiFormData.entries()) {
          console.log(pair[0] + ': ' + pair[1]);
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

        console.log('Отправляемые данные:', messageData);

        response = await dispatch(
          postChatMessage({
            data: messageData,
            formData: null,
            isFormData: false,
          })
        ).unwrap();
      }

      console.log('Успешная отправка:', response);
      dispatch(getChatMessages(currentChat.id));
      dispatch(getChat());
    } catch (error) {
      console.error('Ошибка отправки:', error);
      setError(
        error.non_field_errors?.[0] ||
          error.file?.[0] ||
          'Не удалось отправить сообщение'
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
      <UserStatus
        isMobile={isMobile}
        isAsideVisible={isAsideVisible}
        onGoBack={onGoBack}
      />
      <hr />
      {error && <div className={styles.errorMessage}>{error}</div>}
      <MessageList messages={messages} currentUserId={currentUserId} />
      <hr className={styles.hr} />
      <MessageInput onSend={handleSendMessage} />
    </div>
  );
};

export default ChatWindow;
