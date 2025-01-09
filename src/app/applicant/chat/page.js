// "use client";
// import ChatWindow from "@/components/Chat/ChatWindow/ChatWindow";
// import SearchAndMenu from "@/components/Chat/SearchAndMenu/SearchAndMenu";
// import Nav from "@/components/Nav/Nav";
// import styles from "./page.module.scss";
// import { addBackLink } from "@/helpers/addBackLinkToNavigationSlice";
// import { linkHrefApplicantAboutEmployer } from "@/Links";
// import { useSearchParams } from "next/navigation";
// import { useEffect } from "react";
// import { useDispatch } from "react-redux";
// import { getChat } from "@/store/API/chatsSlice";
// import { useSelector } from "react-redux";

// export default function ApplicantChat() {
//   const dispatch = useDispatch();
//   const chats = useSelector((state) => state.chatsAndMessages.chats);
//   const searchParams = useSearchParams();
//   const chatId = searchParams.get("chatId");

//   useEffect(() => {
//     dispatch(getChat());
//   }, [dispatch]);

//   return (
//     <main className={styles.main}>
//       <nav className={styles.nav}>
//         <Nav page="Чат и отклики" />
//       </nav>
//       <div className={styles.container}>
//         <div className={styles.container__aside}>
//           <SearchAndMenu />
//         </div>
//         <div className={styles.container__content}>
//           <ChatWindow
//             addBackLink={() =>
//               addBackLink(
//                 linkHrefApplicantAboutEmployer,
//                 "Чат и отклики",
//                 "О компании/Вакансии компании"
//               )
//             }
//           />
//         </div>
//       </div>
//     </main>
//   );
// }
'use client';
import ChatWindow from '@/components/Chat/ChatWindow/ChatWindow';
import SearchAndMenu from '@/components/Chat/SearchAndMenu/SearchAndMenu';
import Nav from '@/components/Nav/Nav';
import styles from './page.module.scss';
import { addBackLink } from '@/helpers/addBackLinkToNavigationSlice';
import { linkHrefApplicantAboutEmployer } from '@/Links';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getChat, getChatMessages } from '@/store/API/chatsSlice';

export default function ApplicantChat() {
  const dispatch = useDispatch();
  const chats = useSelector((state) => state.chatsAndMessages.chats);
  //! ошибка при деплое
  //!  ⨯ useSearchParams() should be wrapped in a suspense boundary at page "/applicant/chat". Read more: https://nextjs.org/docs/messages/missing-suspense-with-csr-bailout
  // использование useSearchParams в nextjs: https://nextjs.org/docs/app/api-reference/functions/use-search-params
  //! useSearchParams is a Client Component hook that lets you read the current URL's query string. - у нас в адресе нет id чата!

  // const searchParams = useSearchParams();
  // const chatId = searchParams.get('chatId');

  // useEffect(() => {
  //   dispatch(getChat());

  //   if (chatId) {
  //     dispatch(getChatMessages(chatId));
  //   }
  // }, [dispatch, chatId]);

  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <Nav page="Чат и отклики" />
      </nav>
      <div className={styles.container}>
        <div className={styles.container__aside}>
          <SearchAndMenu />
        </div>
        <div className={styles.container__content}>
          <ChatWindow
            addBackLink={() =>
              addBackLink(
                linkHrefApplicantAboutEmployer,
                'Чат и отклики',
                'О компании/Вакансии компании'
              )
            }
          />
        </div>
      </div>
    </main>
  );
}
