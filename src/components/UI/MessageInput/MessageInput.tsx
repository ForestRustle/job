import { useEffect, useRef, useState } from 'react';
import styles from './MessageInput.module.scss';
import { useSelector } from 'react-redux';
import { normalizeMessageText } from '@/helpers/normalizeText';

const MessageInput = ({ onSend, isDisabled }) => {
    const [message, setMessage] = useState('');
    const [file, setFile] = useState(null);
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);
    const textareaRef = useRef(null);

    const allowedTypes = [
        'application/pdf',
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/x-png',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    const currentChat = useSelector((state) => state.userChats.currentChat);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setError('');

        if (selectedFile) {
            if (selectedFile.size > 20 * 1024 * 1024) {
                setError('Размер файла не должен превышать 20MB');
                return;
            }

            if (!allowedTypes.includes(selectedFile.type)) {
                setError('Разрешены только файлы форматов PDF, PNG, JPG, DOC или DOCX');
                return;
            }

            setFile(selectedFile);
        }
    };

    const handleRemoveFile = () => {
        setFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSend = () => {
        if (message.trim() || file) {
            const formData = new FormData();
            const normalizedMessage = normalizeMessageText(message);
            console.log('normalizedMessage', normalizedMessage);
            formData.append('text', normalizedMessage);
            if (file) {
                formData.append('file', file);
            }
            console.log('formData', formData.get('text'));
            onSend(formData);
            setMessage('');
            setFile(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        }
    };

    const handleTextareaChange = (e) => {
        setMessage(e.target.value);
        e.target.style.height = 'auto';
        e.target.style.height = `${e.target.scrollHeight}px`;
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className={styles.containerForInput}>
            {error && <div className={styles.errorMessage}>{error}</div>}
            <div className={styles.inputWrapper}>
                <div>
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className={styles.attachButton}
                        disabled={isDisabled}
                    >
                        <img
                            src="/images/chats/attach.svg"
                            alt="Прикрепить файл"
                            className={`${styles.icon} ${styles.tooltipicon}`}
                        />
                        <div className={`${styles.tooltiptext}`}>
                            Можно прикрепить файл размером не более 10 МБ в pdf, word или jpg
                        </div>
                    </button>
                    <input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        className={styles.fileInput}
                        tabIndex={-1}
                    />
                </div>

                <div>
                    {' '}
                    <textarea
                        ref={textareaRef}
                        value={message}
                        onChange={handleTextareaChange}
                        onKeyDown={handleKeyPress}
                        placeholder={isDisabled ? 'Чат заблокирован' : 'Введите сообщение'}
                        className={styles.textInput}
                        rows={1}
                        disabled={isDisabled}
                    />
                    {file && (
                        <div className={styles.fileInfo}>
                            <div className={styles.fileNameBox}>
                                <span className={styles.fileName}>{file.name}</span>
                            </div>
                            <button
                                type="button"
                                onClick={handleRemoveFile}
                                className={styles.removeFileButton}
                            >
                                x
                            </button>
                        </div>
                    )}{' '}
                </div>
                <button
                    type="button"
                    onClick={handleSend}
                    className={styles.sendButton}
                    disabled={isDisabled}
                >
                    <img
                        src="/images/chats/sendMessage.svg"
                        alt="Отправить"
                        className={styles.icon_send}
                    />
                </button>
            </div>
        </div>
    );
};

export default MessageInput;
