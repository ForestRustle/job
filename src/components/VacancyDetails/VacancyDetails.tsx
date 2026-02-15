import styles from '@/components/VacancyDetails/VacancyDetails.module.scss';
import { useState } from 'react';
import ResponseModalForAccount from '../Response/ResponseModalForAccount/ResponseModalForAccount';
import { format, schedule } from '@/helpers/formatAndScheduleCalculater';
import { useSelector } from 'react-redux';
import { parseText } from '@/hooks/useDivideIntoParagraphs';

const VacancyDetails = ({ vacancy }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const currentVacancy = useSelector((state) => state.vacancies.vacancy);
    //console.log(currentVacancy);
    if (!vacancy) return null;
    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const formatExperience = (from, to) => {
        if (from && to) {
            return `${from} - ${to} лет`;
        } else if (from) {
            return `от ${from} лет`;
        } else if (to) {
            return `до ${to} лет`;
        }
        return 'Опыт не указан';
    };

    return (
        <section className={styles.vacancyDetails}>
            <div className={styles.vacancyTitle}>
                <h2>{vacancy.position}</h2>
                <div className={styles.location_container}>
                    <img src="/images/vacancy/location.svg" alt="Location" />
                    <p className={styles.location}>{vacancy.city || 'Город не указан'}</p>
                </div>
                <div className={styles.experience_container}>
                    <img src="/images/vacancy/experience.svg" alt="Experience" />
                    <p className={styles.experience}>
                        {' '}
                        Опыт работы:{' '}
                        {formatExperience(vacancy.experience_from, vacancy.experience_to)}
                    </p>
                </div>

                <p className={styles.time}>
                    Опубликовано: {''}
                    {
                        vacancy.activated_at === null
                            ? new Date(vacancy.created_at).toLocaleDateString('ru-RU', {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric',
                              })
                            : new Date(vacancy.activated_at).toLocaleDateString('ru-RU', {
                                  day: 'numeric',
                                  month: 'long',
                                  year: 'numeric',
                              })
                        // "Дата не указана"
                    }
                </p>
            </div>
            <hr className={styles.linie} />
            <div className={styles.main_text}>
                {parseText(vacancy.description) || 'Описание отсутствует'}
            </div>

            <div className={styles.schedule_block}>
                <div className={styles.section_header}>
                    <h3>График и формат</h3>
                </div>

                <div className={styles.schedule_content}>
                    <div className={styles.schedule_item}>
                        <p className={styles.label}>График</p>
                        <p className={styles.value}>
                            {schedule(vacancy.work_schedule) || 'Не указан'}
                        </p>
                    </div>
                    <div className={styles.schedule_item}>
                        <p className={styles.label}>Формат</p>
                        <p className={styles.value}>{format(vacancy.work_format) || 'Не указан'}</p>
                    </div>
                </div>
            </div>

            {vacancy.qualification_requirements && (
                <>
                    <div className={styles.section_header}>
                        <h3>Требования</h3>
                    </div>
                    <div className={`${styles.section_text} ${styles.main_text}`}>
                        {parseText(vacancy.qualification_requirements)}
                    </div>
                </>
            )}

            {vacancy.responsibilities && (
                <>
                    <div className={styles.section_header}>
                        <h3>Обязанности</h3>
                    </div>
                    <div className={`${styles.section_text} ${styles.main_text}`}>
                        {parseText(vacancy.responsibilities)}
                    </div>
                    {/* <ul className={styles.ul_list}>
            {vacancy.responsibilities.split("\n").map((resp, index) => (
              <li key={index}>{parseText(resp.trim())}</li>
            ))}
          </ul> */}
                </>
            )}

            {vacancy.conditions && (
                <>
                    <div className={styles.section_header}>
                        <h3>Условия</h3>
                    </div>
                    <div className={`${styles.section_text} ${styles.main_text}`}>
                        {parseText(vacancy.conditions)}
                    </div>
                    {/* <ul className={styles.ul_list}>
            {vacancy.conditions.split("\n").map((cond, index) => (
              <li key={index}>{parseText(cond.trim())}</li>
            ))}
          </ul> */}
                </>
            )}
            {/* (не удалять) {isModalOpen && <ResponseModalForAccount onClose={handleCloseModal} />} */}
        </section>
    );
};

export default VacancyDetails;
