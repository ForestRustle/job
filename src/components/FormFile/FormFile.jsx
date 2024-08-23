import styles from './FormFile.module.scss';

const FormFile = ({ id, accept, nameFile }) => {
    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();

        reader.onload = function (event) {
            document
                .getElementById('uploadedImage')
                .setAttribute('src', event.target.result);
        };

        reader.readAsDataURL(file);
    };

    const handleImageHover = () => {
        document.getElementById('uploadedImage').style.opacity = '0.5';
    };

    const handleImageClick = () => {
        document.getElementById('uploadedImage').style.opacity = '0.8';
    };

    return (
        <div>
            <div
                className={styles.boxImage}
                onClick={() => document.getElementById('fileInput').click()}
                onMouseEnter={handleImageHover}
                onMouseLeave={() =>
                    (document.getElementById('uploadedImage').style.opacity =
                        '1')
                }
                onMouseDown={handleImageClick}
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
                <img
                    id="uploadedImage"
                    className={styles.image}
                    alt="Add a photo"
                    src="/images/form/add_a_photo.svg"
                />
            </div>
        </div>
    );
};

export default FormFile;
