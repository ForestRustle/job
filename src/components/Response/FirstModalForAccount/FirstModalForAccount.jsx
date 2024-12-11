import { useState } from "react";
import usePreventScroll from "../../../hooks/usePreventScroll";
import styles from "./FirstModalForAccount.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { postReaction } from "@/store/API/reactionSlice";
import { getChat } from "@/store/API/chatsSlice";
import { useUserId } from "@/hooks/useUserId";

const FirstModalForAccount = ({ onSubmit, onClose }) => {
  const dispatch = useDispatch();
  usePreventScroll(true);
  const [coverLetter, setCoverLetter] = useState("");
  // const vacansyId = useSelector(state => state.favPage.idForReaction);
  // console.log(vacansyId);
  const chat = useSelector(state => state.chats.chat);
  // console.log(chat);

  const handleSubmit = () => {
    const data ={
  //   resume: resumeId
  //   vacancy: vacansyId
  //   letter:  coverLetter,
  //   reaction_to_resume: 0,
  //   reaction_to_vacancy: integer,
    }
    // dispatch(postReaction());
    // dispatch(getChat());
    // let id = chat[0].id;
    // let data ={
    //   chat: id,
    //   receiver: ,
    //   text: coverLetter,
    // }
    onSubmit(coverLetter);
  };

  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal}>
        <h2>Сопроводительное письмо</h2>
        <p>
          Приложите сопроводительное письмо, чтобы сделать отклик более
          привлекательным
        </p>
        <textarea
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          placeholder=""
        />
        <div className={styles.modal_buttons}>
          <button onClick={onClose}>Вернуться в поиск</button>
          <button onClick={handleSubmit}>Откликнуться</button>
        </div>
      </div>
    </div>
  );
};

export default FirstModalForAccount;
