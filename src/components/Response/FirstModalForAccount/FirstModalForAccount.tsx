import { useEffect, useState } from 'react';
import usePreventScroll from '../../../hooks/usePreventScroll';
import styles from './FirstModalForAccount.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { postReaction } from '@/store/API/reactionSlice';
import { postChatMessage } from '@/store/API/chatsSlice';
import { setIdForReaction } from '@/store/favPageSlice';
import { getMyResumes } from '@/store/API/resumeSlice';
import { errorMaxSymbols } from '@/error';

const FirstModalForAccount = ({ onSubmit, onClose }) => {
    const dispatch = useDispatch();
    dispatch(getMyResumes());
    usePreventScroll(true);
    const [coverLetter, setCoverLetter] = useState('');
    const [error, setError] = useState('');
    const vacansyId = useSelector((state) => state.favPage.idForReaction);
    const employerId = useSelector((state) => state.vacancies.vacancy.employer.user);

    const userData = useSelector((state) => {
        return state.accountUser.applicant;
    });

    const isMobile = window.innerWidth <= 580;

    const handleCancel = () => {
        dispatch(setIdForReaction(null));
        onClose();
    };
    const handleSubmit = () => {
        capitalizeFirst();
        if (userData.resume_ids.length) {
            // Комплектуем dataReaction для отправки реакции
            const dataReaction = {
                resume: userData.resume_ids[0],
                vacancy: vacansyId,
                letter: coverLetter,
                reaction_to_resume: null,
                reaction_to_vacancy: 0,
            };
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
            dispatch(postChatMessage({ data: dataChat, formData: null, isFormData: null }));
            onSubmit(coverLetter);
        } else {
            setError('Отсутствует резюме');
        }
    };

    const validateCoverLetter = (text) => {
        const allowed = /^[a-zA-Zа-яА-ЯёЁ]$/u;
        for (let char of text) {
            if (/\p{L}/u.test(char)) {
                if (!allowed.test(char)) {
                    return false;
                }
            }
        }
        return true;
    };

    useEffect(() => {
        coverLetter.trim().length > 1000 ? setError(errorMaxSymbols(1000)) : setError('');
    }, [coverLetter]);

    const capitalizeFirst = () => {
        const text = coverLetter.trim();
        text ? setCoverLetter(text.charAt(0).toUpperCase() + text.slice(1)) : null;
    };

    const handleBlur = () => capitalizeFirst();
    const handleCoverLetterChange = (e) => {
        const text = e.target.value;
        validateCoverLetter(text) ? setCoverLetter(text) : null;
        coverLetter.trim().length > 1000 ? setError(errorMaxSymbols(1000)) : setError('');
    };

    return (
        <div className={styles.modal_overlay}>
            <div className={styles.modal}>
                <h2>Сопроводительное письмо</h2>
                <p>Приложите сопроводительное письмо, чтобы сделать отклик более привлекательным</p>
                <div className={styles.textarea_container}>
                    <textarea
                        value={coverLetter}
                        onChange={handleCoverLetterChange}
                        onBlur={handleBlur}
                        placeholder=""
                        className={error ? styles.textarea_error : ''}
                    />
                    {error && <p className={styles.letter_error}>{error || ' '}</p>}
                </div>
                <div className={styles.modal_buttons}>
                    <button onClick={handleCancel} className={isMobile ? styles.button_mobile : ''}>
                        {isMobile ? 'Вернуться в поиск' : 'Отмена'}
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
