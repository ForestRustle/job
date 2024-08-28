'use client';
import styles from './FormAvatar.module.scss';
import { useState } from 'react';

const FormAvatar = ({ accept, nameFile }) => {
    const [imageUrl, setImageUrl] = useState(null);
    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();

        reader.onload = function (event) {
            document
                .getElementById('uploadedImage')
                .setAttribute('src', event.target.result);
            setImageUrl(event.target.result);
        };

        reader.readAsDataURL(file);
    };
    const handleDeleteImage = () => {
        setImageUrl(null);
        document
            .getElementById('uploadedImage')
            .setAttribute('src', '/images/form/add_a_photo.svg');
        document.getElementById('uploadedImage').style.opacity = '1';
    };
    return (
        <div className={styles.box}>
            <div
                className={
                    imageUrl
                        ? `${styles.boxImage} ${styles.upload}`
                        : `${styles.boxImage}`
                }
                onClick={() => document.getElementById('fileInput').click()}
            >
                <input
                    className={styles.inputFile}
                    type="file"
                    id="fileInput"
                    name={nameFile}
                    accept={accept}
                    maxsize="6291456"
                    onChange={handleImageUpload}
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
            {imageUrl ? (
                <button
                    onClick={handleDeleteImage}
                    className={styles.deleteButton}
                >
                    Удалить фото
                </button>
            ) : null}
        </div>
    );
};

export default FormAvatar;
