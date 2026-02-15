'use client';

import { setIdVacancyForReaction, setLetter } from '@/store/applicantCardSlice';
import usePreventScroll from '../../../hooks/usePreventScroll';
import styles from './SecondEmployerModal.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { postReaction } from '@/store/API/reactionSlice';
import { useState, useEffect } from 'react';
import { postChatMessage } from '@/store/API/chatsSlice';
import { errorMaxSymbols } from '@/error';

const SecondEmployerModal = ({ onClose, onPrev, onNext, message, setMessage }) => {
    const dispatch = useDispatch();
    usePreventScroll(true);
    const resumeId = useSelector((state) => state.resume.resume.id);
    const [error, setError] = useState('');
    // console.log(resumeId);
    const vacancyId = useSelector((state) => state.resumeCard.idVacancyForReaction);
    // console.log(vacancyId);
    const applicantId = useSelector((state) => state.resume.resume.applicant);
    const [letter, setLetter] = useState('');
    const userData = useSelector((state) => {
        return state.accountUser.employer;
    });
    // console.log(userData);
    const hendlePrev = () => {
        setIdVacancyForReaction(null);
        onPrev();
    };
    const validateMessage = (text) => {
        const textWithoutSpaces = text.replace(/\s/g, '');
        if (!text) return '';
        if (textWithoutSpaces.length > 1000) {
            setError(errorMaxSymbols(1000));
        } else {
            setError('');
        }
    };
    const hendleMessage = (e) => {
        const text = e.target.value;
        setMessage(text);
        setLetter(text);
        if (!error || text.replace(/\s/g, '').length <= 1000) {
            validateMessage(text);
        }
    };
    useEffect(() => {
        validateMessage(message);
    }, [message]);
    const handleSubmit = () => {
        if (error) return;
        // Комплектуем dataReaction для отправки реакции
        const dataReaction = {
            resume: resumeId,
            vacancy: vacancyId,
            letter: letter,
            reaction_to_resume: 0,
            reaction_to_vacancy: null,
        };
        console.log(dataReaction);
        dispatch(postReaction(dataReaction));

        // Комплектуем dataChat для создания чата
        let dataChat = {
            chat: {
                resume: resumeId,
                vacancy: vacancyId,
            },
            receiver: applicantId,
            text: letter,
            was_read: false,
        };
        dispatch(postChatMessage({ data: dataChat, formData: null, isFormData: null }));
        onNext();
    };

    const isMobile = window.innerWidth <= 580;

    return (
        <div className={styles.modal_overlay}>
            <div className={styles.modal}>
                <h2>Пригласите</h2>
                <p>
                    Добавьте сопроводительное сообщение, чтобы сделать приглашение более
                    привлекательным
                </p>
                <div className={styles.textarea_container}>
                    <textarea
                        value={message}
                        onChange={(e) => {
                            hendleMessage(e);
                        }}
                        placeholder=""
                        className={error ? styles.textarea_error : ''}
                    />
                    {error && <p className={styles.error_message}>{error}</p>}
                </div>
                <div className={styles.modal_buttons}>
                    <button
                        onClick={hendlePrev}
                        className={isMobile ? styles.button_mobile : styles.button}
                    >
                        Отмена
                    </button>
                    <button onClick={handleSubmit} className={styles.button}>
                        Пригласить
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SecondEmployerModal;
