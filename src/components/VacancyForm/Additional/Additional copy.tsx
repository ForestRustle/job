import styles from './Additional.module.scss';
import FormButton from '@/components/UI/Form/FormButton/FormButton';
import FormLanguages from '@/components/UI/Form/FormLanguages/FormLanguages';
import FormRadio from '@/components/UI/Form/FormRadio/FormRadio';
import { updatePage } from '@/store/vacancyDataSlice';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const Additional = () => {
    const dispatch = useDispatch();
    const vacancyData = useSelector((state) => state.vacancyData.page2);
    const languages = useSelector((state) => state.formData.languages);
    const [formData, setFormData] = useState({
        levelEducation: vacancyData.levelEducation || '',
        languages: vacancyData.languages || [],
    });
    const [isRadioSelected, setRadioSelected] = useState(false);
    const [errRadio, setErrRadio] = useState(false);
    // const lableRadio = document.getElementById("lableRadio");
    const levels = ['Среднее', 'Среднее специальное', 'Высшее', 'Не требуется'];
    useEffect(() => {
        formData.languages = languages;
    }, [languages]);
    const handleRadioChange = (response) => {
        const updatedValue = response.target.value;
        setFormData((prevFormData) => ({
            ...prevFormData,
            levelEducation: updatedValue,
        }));
        setRadioSelected(true);
    };

    const handleBack = () => {
        dispatch(updatePage({ pageIndex: 2, data: formData }));
        return true;
    };
    const hendlePublic = () => {
        if (isRadioSelected) {
            setErrRadio(false);
            // lableRadio.styles = "styles.label__title_err"
            dispatch(updatePage({ pageIndex: 2, data: formData }));
            return true;
        } else {
            setErrRadio(true);
            return false;
        }
    };

    return (
        <div className={styles.rightBlock}>
            <div className={styles.rightBlock__education}>
                <label
                    id="lableRadio"
                    className={errRadio ? styles.label__title_err : styles.label__title}
                >
                    Уровень образования кандидата
                </label>
                <div className={styles.wrap}>
                    {levels.map((level, index) => (
                        <FormRadio
                            key={`${index}`}
                            label={level}
                            idRadio={`education-${index}`}
                            nameRadio={`education-`}
                            selectedValue={
                                formData.levelEducation || vacancyData?.levelEducation || ''
                            }
                            onChange={handleRadioChange}
                            value={level}
                        />
                    ))}
                </div>
            </div>
            <div className={styles.rightBlock__languages}>
                <FormLanguages />
            </div>
            <div className={styles.rightBlock__buttons}>
                <FormButton onClickNext={() => hendlePublic()} onClickBack={handleBack} />
            </div>
        </div>
    );
};

export default Additional;
