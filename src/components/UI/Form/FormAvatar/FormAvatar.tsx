'use client';
import { errorFileFormat } from '@/error';
import styles from './FormAvatar.module.scss';
import { useState, useRef } from 'react';

const FormAvatar = ({ accept, nameFile, onImageChange, employerAvatar, storeImage }) => {
    const [imageUrl, setImageUrl] = useState(storeImage || null);
    const [imageError, setImageError] = useState(false);
    const fileInputRef = useRef(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];

        const reader = new FileReader();

        reader.onloadend = function () {
            const base64Image = reader.result;
            setImageUrl(base64Image);

            onImageChange({ file, preview: base64Image });
        };

        reader.readAsDataURL(file);
    };

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/bmp'];
    const handleDeleteImage = (e) => {
        e.preventDefault();
        setImageUrl(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }

        onImageChange(null);
    };

    return (
        <>
            {employerAvatar ? (
                <div className={styles.box}>
                    <div className={styles.wrap_img}>
                        <div
                            className={
                                imageUrl
                                    ? `${styles.boxImage} ${styles.upload} ${styles.circle}`
                                    : `${styles.boxImage} ${styles.circle}`
                            }
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <input
                                ref={fileInputRef}
                                className={styles.inputFile}
                                type="file"
                                id="fileInput"
                                name={nameFile}
                                accept={accept}
                                maxsize={6 * 1024 * 1024}
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file.size > 6 * 1024 * 1024) {
                                        // alert('Файл должен быть не более 6МБ');
                                        setImageError(true);
                                        return;
                                    } else if (!validTypes.includes(file.type)) {
                                        alert(errorFileFormat);
                                        return;
                                    } else {
                                        setImageError(false);
                                        handleImageUpload(e);
                                    }
                                }}
                            />
                            {imageUrl ? (
                                <img
                                    id="uploadedImage"
                                    className={styles.image}
                                    alt="Uploaded"
                                    src={imageUrl}
                                />
                            ) : (
                                <img
                                    id="uploadedImage"
                                    className={styles.imageHidden}
                                    alt="Uploaded"
                                    src={imageUrl}
                                />
                            )}
                        </div>
                        {imageUrl && (
                            <div
                                className={`${styles.boxImageReact} ${styles.circle}`}
                                onClick={() => fileInputRef.current?.click()}
                            ></div>
                        )}
                        {imageError && (
                            <div
                                className={`${styles.boxImageReact} ${styles.errorImage} ${styles.circle}`}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                Фото больше 6 МБ
                            </div>
                        )}
                    </div>
                    {!imageUrl && !imageError && (
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                fileInputRef.current?.click();
                            }}
                            className={styles.deleteButton}
                        >
                            Добавить лого
                        </button>
                    )}
                    {imageUrl ? (
                        <button onClick={handleDeleteImage} className={styles.deleteButton}>
                            Удалить лого
                        </button>
                    ) : (
                        imageError && (
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    fileInputRef.current?.click();
                                }}
                                className={styles.deleteButton}
                            >
                                Заменить
                            </button>
                        )
                    )}
                </div>
            ) : (
                <div className={styles.box}>
                    <div className={styles.wrap_img}>
                        <div
                            className={
                                imageUrl
                                    ? `${styles.boxImage} ${styles.upload}`
                                    : `${styles.boxImage}`
                            }
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <input
                                ref={fileInputRef}
                                className={styles.inputFile}
                                type="file"
                                id="fileInput"
                                name={nameFile}
                                accept={accept}
                                maxsize={6 * 1024 * 1024}
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file.size > 6 * 1024 * 1024) {
                                        // alert('Файл должен быть не более 6МБ');
                                        setImageError(true);
                                        return;
                                    } else {
                                        setImageError(false);
                                        handleImageUpload(e);
                                    }
                                }}
                            />
                            {imageUrl ? (
                                <img
                                    id="uploadedImage"
                                    className={styles.image}
                                    alt="Uploaded"
                                    src={imageUrl}
                                />
                            ) : (
                                <img
                                    id="uploadedImage"
                                    className={styles.imageHidden}
                                    alt="Uploaded"
                                    src={imageUrl}
                                />
                            )}
                        </div>
                        {imageUrl && (
                            <div
                                className={`${styles.boxImageReact}`}
                                onClick={() => fileInputRef.current?.click()}
                            ></div>
                        )}
                        {imageError && (
                            <div
                                className={`${styles.boxImageReact} ${styles.errorImage}`}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                Фото больше 6 МБ
                            </div>
                        )}
                    </div>
                    {imageUrl ? (
                        <button onClick={handleDeleteImage} className={styles.deleteButton}>
                            Удалить фото
                        </button>
                    ) : (
                        imageError && (
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    fileInputRef.current?.click();
                                }}
                                className={styles.deleteButton}
                            >
                                Заменить
                            </button>
                        )
                    )}
                </div>
            )}
        </>
    );
};

export default FormAvatar;
