import { useEffect, useState } from "react";
import usePreventScroll from "../../../hooks/usePreventScroll";
import styles from "./FirstModalForAccount.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { postReaction } from "@/store/API/reactionSlice";
import { postChatMessage } from "@/store/API/chatsSlice";
import { useUserId } from "@/hooks/useUserId";
import { setIdForReaction } from "@/store/favPageSlice";
import { errorMaxSymbols } from "@/error";
import ErrorMessage from "@/components/UI/ErrorMessage/ErrorMessage";

const FirstModalForAccount = ({ onSubmit, onClose }) => {
  const dispatch = useDispatch();
  usePreventScroll(true);
  const [coverLetter, setCoverLetter] = useState("");
<<<<<<< HEAD
  const chat = useSelector(state => state.chats.chat);
=======
  const [error, setError] = useState("");
  const vacansyId = useSelector((state) => state.favPage.idForReaction);
  const reaction = useSelector((state) => state.reaction.reaction);
  const employerId = useSelector(
    (state) => state.vacancies.vacancy.employer.user
  );
  console.log(employerId);
  // console.log(reaction);
  // console.log(vacansyId);
  const userData = useSelector((state) => {
    return state.accountUser.applicant;
  });
  //console.log(userData.resume_ids[0]);
  const chat = useSelector((state) => state.chats.chat);
  // console.log(chat);
  const isMobile = window.innerWidth <= 580;
>>>>>>> origin/test

  const handleCancel = () => {
    console.log("handleCancel вызывается");
    dispatch(setIdForReaction(null));
    onClose();
  };
  const handleSubmit = () => {
    // Комплектуем dataReaction для отправки реакции
    const dataReaction = {
      resume: userData.resume_ids[0],
      vacancy: vacansyId,
      letter: coverLetter,
      reaction_to_resume: null,
      reaction_to_vacancy: 0,
    };
    //console.log(dataReaction);
    dispatch(postReaction(dataReaction));
    // Комплектуем data для создания чата
    let dataChat = {
      // chat: id, // не обязательный параметр
      chat: {
        resume: userData.resume_ids[0],
        vacancy: vacansyId,
      },
      receiver: employerId,
      text: coverLetter,
      was_read: false,
    };
    console.log(dataChat);
    dispatch(
      postChatMessage({ data: dataChat, formData: null, isFormData: null })
    );
    onSubmit(coverLetter);
  };

  const validateCoverLetter = (text) => {
    const textWithoutSpaces = text.replace(/\s/g, "");
    if (!text) return "";
    if (textWithoutSpaces.length > 1000) {
      setError(errorMaxSymbols(1000));
    } else {
      setError("");
    }
  };

  const handleCoverLetterChange = (e) => {
    const text = e.target.value;
    setCoverLetter(text);
    if (!error || text.replace(/\s/g, "").length <= 1000) {
      validateCoverLetter(text);
    }
  };

  useEffect(() => {
    validateCoverLetter(coverLetter);
  }, [coverLetter]);

  return (
    <div className={styles.modal_overlay}>
      <div className={styles.modal}>
        <h2>Сопроводительное письмо</h2>
        <p>
          Приложите сопроводительное письмо, чтобы сделать отклик более
          привлекательным
        </p>
        <div className={styles.textarea_container}>
          <textarea
            value={coverLetter}
            onChange={handleCoverLetterChange}
            placeholder=""
            className={error ? styles.textarea_error : ""}
          />
          {error && <p className={styles.letter_error}>{error || " "}</p>}
        </div>
        <div className={styles.modal_buttons}>
          <button
            onClick={handleCancel}
            className={isMobile ? styles.button_mobile : ""}
          >
            {isMobile ? "Вернуться в поиск" : "Отмена"}
          </button>
          <button onClick={handleSubmit} disabled={!!error}>
            Откликнуться
          </button>
        </div>
      </div>
    </div>
  );
};

export default FirstModalForAccount;
