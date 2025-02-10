// import Message from "@/components/Message/Message";
// import styles from "./MessageList.module.scss";

// const MessageList = ({ messages }) => {
//   return (
//     <div className={styles.chatBody}>
//       {messages.map((message, index) => (
//         <div key={index}>
//           {index === 0 || messages[index - 1].date !== message.date ? (
//             <div className={styles.messageDate}>{message.date}</div>
//           ) : null}
//           <Message message={message} />
//         </div>
//       ))}
//     </div>
//   );
// };

// export default MessageList;
import Message from '@/components/Message/Message';
import styles from './MessageList.module.scss';
import ReactionButtons from '../UI/ReactionButtons/ReactionButtons';
import ReactionChatButton from '../UI/ReactionChatButton/ReactionChatButton';
import ReactionChatStatus from '../UI/ReactionChatStatus/ReactionChatStatus';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { patchReaction } from '@/store/API/reactionSlice';

const MessageList = ({ messages, currentUserId }) => {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const currentReaction = useSelector(
    (state) => state.userChats.currentChat.reactions
  );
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
  const [reactionButton, setReactionButton] = useState(
    pathname.includes('applicant')
      ? currentReaction.reaction_to_vacancy !== null
      : currentReaction.reaction_to_resume !== null
  );

  const reactionTexts = {
    applicant: {
      0: 'Вы откликнулись',
      1: 'Вам отказали', //красное
      2: 'Вас пригласили', //зеленое
      3: 'Вы отказали', //красное
      4: 'Вы приняли приглашение', //зеленое
    },
    employer: {
      0: '',
      1: 'Вы отказали', //красное
      2: 'Вы пригласили', //зеленое
      3: 'Вам отказали', //красное
      4: 'Ваше приглашение принято', //зеленое
    },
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
      }));
    }
    //отклик соискателя, раб-ль отказал
    if (
      currentReaction.reaction_to_vacancy === 0 &&
      currentReaction.reaction_to_resume === 1
    ) {
      setReactionStatus((prev) => ({
        ...prev,
        statusApplicant: reactionTexts.applicant[1],
        statusEmployer: reactionTexts.employer[1],
        disagree: true,
      }));
    }
    //отклик соискателя,  раб-ль принял
    if (
      currentReaction.reaction_to_vacancy === 0 &&
      currentReaction.reaction_to_resume === 2
    ) {
      setReactionStatus((prev) => ({
        ...prev,
        statusApplicant: reactionTexts.applicant[2],
        statusEmployer: reactionTexts.employer[2],
        agree: true,
      }));
    }
    // отклик работодателя
    if (
      currentReaction.reaction_to_resume === 2 &&
      currentReaction.reaction_to_vacancy === null
    ) {
      setReactionStatus((prev) => ({
        ...prev,
        statusApplicant: reactionTexts.applicant[2],
        statusEmployer: reactionTexts.employer[2],
        agree: true,
      }));
    }
    // раб-ль пригласил, соискатель отказал
    if (
      currentReaction.reaction_to_vacancy === 1 &&
      currentReaction.reaction_to_resume === 2
    ) {
      setReactionStatus((prev) => ({
        ...prev,
        statusApplicant: reactionTexts.applicant[3],
        statusEmployer: reactionTexts.employer[3],
        disagree: true,
      }));
    }
    // раб-ль пригласил, соискатель принял
    if (
      currentReaction.reaction_to_vacancy === 2 &&
      currentReaction.reaction_to_resume === 2
    ) {
      setReactionStatus((prev) => ({
        ...prev,
        statusApplicant: reactionTexts.applicant[4],
        statusEmployer: reactionTexts.employer[4],
        agree: true,
      }));
    }
  };

  useEffect(() => {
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

  const onClickReset = (e) => {
    e.preventDefault();
    pathname.includes('applicant')
      ? dispatch(
          patchReaction({
            id: currentReaction.id,
            data: { reaction_to_vacancy: 1 },
          })
        )
      : dispatch(
          patchReaction({
            id: currentReaction.id,
            data: { reaction_to_resume: 1 },
          })
        );
  };

  const onClickAgree = (e) => {
    e.preventDefault();
    pathname.includes('applicant')
      ? dispatch(
          patchReaction({
            id: currentReaction.id,
            data: { reaction_to_vacancy: 2 },
          })
        )
      : dispatch(
          patchReaction({
            id: currentReaction.id,
            data: { reaction_to_resume: 2 },
          })
        );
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
                  ? reactionStatus.statusApplicant
                  : reactionStatus.statusEmployer
              }
              agree={reactionStatus.agree}
              disagree={reactionStatus.disagree}
            />
          )}
          {index === 0 && !reactionButton && (
            <ReactionChatButton
              onClickReset={onClickReset}
              onClickAgree={onClickAgree}
            />
          )}
          {dateMessages.map((message) => (
            <Message
              key={message.id}
              message={message}
              isOwnMessage={message.receiver !== currentUserId}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default MessageList;
