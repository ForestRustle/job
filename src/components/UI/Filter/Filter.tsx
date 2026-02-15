'use client';
import styles from './Filter.module.scss';
import { useState, useEffect, useRef } from 'react';
import FilterProfession from './FilterProfession/FilterProfession';
import FilterRegion from './FilterRegion/FilterRegion';
import FilterSchedule from './FilterSchedule/FilterSchedule';
import FilterExperience from './FilterExperience/FilterExperience';
import { regexCity, regexLetterNumberSymbol } from '@/regex';
import { useSelector, useDispatch } from 'react-redux';
import { schedule } from '@/helpers/formatAndScheduleCalculater';
import { commitFilter, applyFiltersAndSearch } from '@/store/filterSlice';
import Link from 'next/link';
import { linkHrefResumesFilter, linkHrefVacanciesFilter } from '@/Links';
import { useRouter } from 'next/navigation';
const Filter = ({ isBig, forResume, forVacancy }) => {
    const dispatch = useDispatch();
    const router = useRouter();
    const filterData = useSelector((state) => state.filter.filterParams);
    const isSearchDisabled = useSelector((state) => state.filter.isSearchDisabled);
    const filterRef = useRef(null);
    const [activeForm, setActiveForm] = useState(false);
    const [activeInput, setActiveInput] = useState({
        first: false,
        second: false,
        third: false,
    });
    const [activeWindow, setActiveWindow] = useState({
        first: false,
        second: false,
        third: false,
    });
    const infoLabel = {
        labelFieldFirst: forVacancy ? 'Профессия' : forResume ? 'Должность сотрудника' : '',
        labelFieldSecond: 'Город или регион',
        labelFieldThird: forVacancy ? 'График работы' : forResume ? 'Опыт сотрудника' : '',
    };
    const [formData, setFormData] = useState({
        profession: filterData.profession || '',
        city: filterData.city || '',
        schedule: filterData.schedule || [],
        experience: {
            experience_from: filterData.experience?.experience_from || '',
            experience_to: filterData.experience?.experience_to || '',
            no_experience: filterData.experience?.no_experience || false,
        },
    });

    const showExperience = (from, to, no_experience) => {
        no_experience ? 'Без опыта' : '';
        if (from.length === 0 && to.length === 0 && no_experience.length === 0) {
            return ``;
        }
        // до ...
        if (to.length > 0 && from.length === 0 && Number(to) === 1) {
            return `До ${to} года`;
        }
        if (to.length > 0 && from.length === 0 && Number(to) > 1) {
            return `До ${to} лет`;
        }
        // от ....
        if (to.length === 0 && from.length > 0 && Number(from) === 1) {
            return `От ${from} года`;
        }
        if (to.length === 0 && from.length > 0 && Number(from) > 1) {
            return `От ${from} лет`;
        }
        // от ... до ...
        if (to.length > 0 && from.length > 0) {
            return `От ${from} до ${to} лет`;
        }
        if (no_experience) {
            return 'Без опыта';
        } else {
            return '';
        }
    };

    const handleClickOutside = (e) => {
        if (filterRef.current && !filterRef.current.contains(e.target)) {
            setActiveWindow({ first: false, second: false, third: false });
            setActiveForm(false);
            setActiveInput({ first: false, second: false, third: false });
        }
    };

    useEffect(() => {
        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, []);

    const handleInputChange = (e, nameField) => {
        let value = e.target.value;
        const name = e.target.name;

        const trimmedValue = value.trim();
        if (trimmedValue === '') {
            value = trimmedValue;
        }

        const type = e.target.type;

        if (type === 'text') {
            if (value.length > 0) {
                value = value.replace(/\s{2,}/g, ' ');
                value = value[0].toUpperCase() + value.slice(1);
            }
        }

        if (name === 'city' && !regexCity.test(value)) {
            value = value.slice(0, -1);
        }

        if (name === 'profession' && !regexLetterNumberSymbol.test(value)) {
            value = value.slice(0, -1);
        }

        setFormData((prev) => ({ ...prev, [nameField]: value }));
        setActiveWindow({
            first: nameField === 'profession' && value.length > 0,
            second: nameField === 'city' && value.length > 0,
            third: nameField === 'experience' || nameField === 'schedule',
        });
    };

    const onFocusFirst = () => {
        setActiveForm(true);
        setActiveInput((prev) => ({ ...prev, first: true }));
        setActiveWindow({
            first: true,
            second: false,
            third: false,
        });
    };

    const onFocusSecond = () => {
        setActiveForm(true);
        setActiveInput((prev) => ({ ...prev, second: true }));
        setActiveWindow({
            first: false,
            second: true,
            third: false,
        });
    };
    const onFocusThird = () => {
        setActiveForm(true);
        setActiveInput((prev) => ({ ...prev, third: true }));
        setActiveWindow({
            first: false,
            second: false,
            third: true,
        });
    };
    const handleProfessionSelect = (profession) => {
        setFormData((prev) => ({ ...prev, profession: profession }));
        setActiveWindow((prev) => ({ ...prev, first: false }));
    };

    const handleRegionSelect = (city) => {
        setFormData((prev) => ({ ...prev, city: city }));
        setActiveWindow((prev) => ({ ...prev, second: false }));
    };

    const handleScheduleSelect = (schedule) => {
        setFormData((prev) => ({
            ...prev,
            schedule: schedule,
        }));
    };

    const handleExperienceSelect = (experience) => {
        setFormData((prev) => ({
            ...prev,
            experience: experience,
        }));
    };

    const handleSubmit = () => {
        // Сначала коммитим данные в Redux store
        dispatch(commitFilter({ formData, forVacancy }));
        // Затем применяем фильтры и выполняем поиск с актуальным состоянием
        dispatch(
            applyFiltersAndSearch({
                forVacancy,
                router,
                linkHrefVacanciesFilter,
                linkHrefResumesFilter,
            })
        );
    };
    // Синхронизация formData с Redux store при изменении filterData
    useEffect(() => {
        setFormData({
            profession: filterData.profession || '',
            city: filterData.city || '',
            schedule: filterData.schedule || [],
            experience: {
                experience_from: filterData.experience?.experience_from || '',
                experience_to: filterData.experience?.experience_to || '',
                no_experience: filterData.experience?.no_experience || false,
            },
        });
    }, [filterData.profession, filterData.city, filterData.schedule, filterData.experience]);

    return (
        <div className={`${styles.filter_wrap} ${!isBig && styles.windows_min}`} ref={filterRef}>
            {isBig ? (
                <div className={`${styles.filterSearch} ${activeForm && styles.form_active}`}>
                    <form className={`${styles.filter__form}`}>
                        <div
                            className={`${styles.filter__wrap} ${
                                activeInput.first && styles.wrap_active
                            }  `}
                        >
                            <label className={styles.filter__label} htmlFor="firstField">
                                {infoLabel.labelFieldFirst}
                            </label>
                            <input
                                id="firstField"
                                name="profession"
                                onChange={(e) => handleInputChange(e, 'profession')}
                                type="text"
                                className={styles.filter__input}
                                maxLength={100}
                                value={formData.profession}
                                placeholder="Введите название"
                                onBlur={() => {
                                    setActiveForm(false);
                                    setActiveInput((prev) => ({ ...prev, first: false }));
                                }}
                                onFocus={onFocusFirst}
                            />
                        </div>
                        <div className={styles.line}></div>

                        <div
                            className={`${styles.filter__wrap} ${
                                activeInput.second && styles.wrap_active
                            }  `}
                        >
                            <label className={styles.filter__label} htmlFor="secondField">
                                {infoLabel.labelFieldSecond}
                            </label>
                            <input
                                id="secondField"
                                name="city"
                                onChange={(e) => handleInputChange(e, 'city')}
                                type="text"
                                className={styles.filter__input}
                                maxLength={50}
                                value={forVacancy ? formData.city : formData.city}
                                placeholder="Введите название"
                                onBlur={() => {
                                    setActiveForm(false);
                                    setActiveInput((prev) => ({ ...prev, second: false }));
                                }}
                                onFocus={onFocusSecond}
                            />
                        </div>
                        <div className={styles.line}></div>
                        <div
                            className={`${styles.filter__wrap} ${
                                activeInput.third && styles.wrap_active
                            }  `}
                        >
                            <label className={styles.filter__label} htmlFor="thirdField">
                                {infoLabel.labelFieldThird}
                            </label>
                            <input
                                id="thirdField"
                                name={forVacancy ? 'schedule' : 'experience'}
                                onChange={(e) =>
                                    handleInputChange(e, forVacancy ? 'schedule' : 'experience')
                                }
                                type="text"
                                className={styles.filter__input}
                                placeholder="Выберите"
                                value={
                                    forVacancy
                                        ? schedule(formData.schedule)
                                        : showExperience(
                                              formData.experience.experience_from,
                                              formData.experience.experience_to,
                                              formData.experience.no_experience
                                          )
                                }
                                onBlur={() => {
                                    setActiveForm(false);
                                    setActiveInput((prev) => ({ ...prev, third: false }));
                                }}
                                onFocus={onFocusThird}
                                readOnly={true}
                            />
                        </div>
                    </form>
                    <Link
                        href={forVacancy ? linkHrefVacanciesFilter : linkHrefResumesFilter}
                        className={`${styles.filter__search} ${isSearchDisabled ? styles.disabled : ''}`}
                        onClick={(e) => {
                            e.preventDefault();
                            if (isSearchDisabled) {
                                return;
                            }
                            handleSubmit(e);
                        }}
                    >
                        <img
                            className={styles.filter__img}
                            src="/images/header/search.svg"
                            alt="Search"
                        />
                    </Link>
                </div>
            ) : (
                <div className={`${styles.filter}  ${activeForm && styles.active}`}>
                    <form className={styles.filter__box}>
                        <div className={styles.filter__item}>
                            <input
                                id="firstField"
                                name="profession"
                                onChange={(e) => handleInputChange(e, 'profession')}
                                type="text"
                                className={styles.filter__input}
                                maxLength={100}
                                value={formData.profession}
                                placeholder="Введите название"
                                onBlur={() => {
                                    setActiveForm(false);
                                    setActiveInput((prev) => ({ ...prev, first: false }));
                                }}
                                onFocus={onFocusFirst}
                            />
                        </div>
                        <div className={styles.line}></div>
                        <div className={styles.filter__item}>
                            <input
                                id="secondField"
                                name="city"
                                onChange={(e) => handleInputChange(e, 'city')}
                                type="text"
                                className={styles.filter__input}
                                maxLength={50}
                                value={forVacancy ? formData.city : formData.city}
                                placeholder="Введите название"
                                onBlur={() => {
                                    setActiveForm(false);
                                    setActiveInput((prev) => ({ ...prev, second: false }));
                                }}
                                onFocus={onFocusSecond}
                            />
                        </div>
                        <div className={styles.line}></div>
                        <div className={styles.filter__item}>
                            <input
                                id="thirdField"
                                name={forVacancy ? 'schedule' : 'experience'}
                                onChange={(e) =>
                                    handleInputChange(e, forVacancy ? 'schedule' : 'experience')
                                }
                                type="text"
                                className={styles.filter__input}
                                placeholder="Выберите"
                                value={
                                    forVacancy
                                        ? schedule(formData.schedule)
                                        : showExperience(
                                              formData.experience.experience_from,
                                              formData.experience.experience_to,
                                              formData.experience.no_experience
                                          )
                                }
                                onBlur={() => {
                                    setActiveForm(false);
                                    setActiveInput((prev) => ({ ...prev, third: false }));
                                }}
                                onFocus={onFocusThird}
                                readOnly={true}
                            />
                        </div>
                    </form>
                    <button
                        className={styles.filter__search}
                        onClick={handleSubmit}
                        disabled={isSearchDisabled}
                    >
                        <img
                            className={styles.filter__img}
                            src="/images/header/search.svg"
                            alt="Search"
                        />
                    </button>
                </div>
            )}
            <div className={`${styles.windows} ${!isBig && styles.windows_min}`}>
                {activeWindow.first ? (
                    <div className={styles.first_window}>
                        <FilterProfession
                            currentProfession={
                                forVacancy ? formData.profession : formData.profession
                            }
                            onSelect={handleProfessionSelect}
                        />
                    </div>
                ) : null}
                {activeWindow.second ? (
                    <div className={`${styles.second_window} ${!isBig && styles.second_min}`}>
                        <FilterRegion
                            currentRegion={forVacancy ? formData.city : formData.city}
                            onSelect={handleRegionSelect}
                        />
                    </div>
                ) : null}
                {activeWindow.third ? (
                    <div className={`${styles.third_window} ${!isBig && styles.third_min}`}>
                        {forVacancy ? (
                            <FilterSchedule
                                currentSchedule={formData.schedule}
                                onSelect={handleScheduleSelect}
                            />
                        ) : (
                            <FilterExperience
                                currentExperience={formData.experience}
                                onSelect={handleExperienceSelect}
                            />
                        )}
                    </div>
                ) : null}
            </div>
        </div>
    );
};

export default Filter;
