"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "./Sorter.module.scss";
import useResponsiveLayout from "@/hooks/useResponsiveLayout";
import SorterForMobile from "@/components/UI/Filter/SorterForMobile/SorterForMobile";

// Импорты из новых файлов
import {
	getDeclension,
	showExperience,
	selectedOptions,
	formatSalary,
} from "@/utils/sorterUtils";

import {
	scheduleOptions,
	formatOptions,
	educationOptions,
	vacancySortingOptions,
	resumeSortingOptions,
	vacancyFilters,
	resumeFilters,
} from "@/constants/sorterConstants";

// Импорт хуков
import { useSorter } from "@/hooks/useSorter";
import { useFilterSync } from "@/hooks/useFilterSync";

const Sorter = (props) => {
	// Использование хука для основной логики
	const {
		forVacancy,
		forResume,
		filterData,
		vacancies,
		resumes,
		sortOption,
		selectedFilters,
		setSelectedFilters,
		showFilter,
		setShowFilter,
		showSortMenu,
		setShowSortMenu,
		handleSort,
		toggleFilter,
		toggleSortMenu,
		clearFilters,
	} = useSorter();

	// Использование хука для синхронизации UI
	const { filterRefs, sortMenuRef } = useFilterSync(
		showFilter,
		setShowFilter,
		showSortMenu,
		setShowSortMenu
	);

	const [count, setCount] = useState(
		forVacancy ? vacancies.length : resumes.length
	);

	// Обновление счетчика при изменении данных
	useEffect(() => {
		if (forVacancy) {
			setCount(vacancies.length);
		}
		if (forResume) {
			setCount(resumes.length);
		}
	}, [vacancies, resumes, forVacancy, forResume]);

	// Настройки фильтров в зависимости от типа страницы
	const filters = forResume ? resumeFilters : vacancyFilters;

	// Обновление списка фильтров в Ref при изменении количества фильтров
	useEffect(() => {
		if (filterRefs.current.length !== filters.length) {
			filterRefs.current = filters.map(() => React.createRef());
		}
	}, [filters, filterRefs]);

	// Получение подписи для фильтра
	const getFilterLabel = (filter) => {
		switch (filter) {
			case "Зарплата":
				return selectedFilters.salaryFrom
					? `от ${selectedFilters.salaryFrom}`
					: filter;
			case "Опыт":
				if (selectedFilters.experienceFrom || selectedFilters.experienceTo) {
					return showExperience(
						selectedFilters.experienceFrom,
						selectedFilters.experienceTo,
						false
					);
				}
				return filter;
			case "Формат":
			case "График":
			case "Образование":
				return filter;
			default:
				return filter;
		}
	};

	// Проверка активности фильтра
	const isFilterActive = (filter) => {
		switch (filter) {
			case "Зарплата":
				return !!selectedFilters.salaryFrom;
			case "Опыт":
				return (
					!!selectedFilters.experienceFrom || !!selectedFilters.experienceTo
				);
			case "Формат":
				return (
					Array.isArray(selectedFilters.format) &&
					selectedFilters.format.length > 0
				);
			case "График":
				return (
					Array.isArray(selectedFilters.schedule) &&
					selectedFilters.schedule.length > 0
				);
			case "Образование":
				return (
					Array.isArray(selectedFilters.education) &&
					selectedFilters.education.length > 0
				);
			default:
				return false;
		}
	};

	// Обработчики изменений
	const handleSalaryChange = (e) => {
		let value = e.target.value.replace(/\D/g, "");

		if (value.length > 6) {
			value = value.slice(0, 6);
		}

		const formattedValue = formatSalary(value);

		setSelectedFilters((prev) => ({
			...prev,
			salaryFrom: formattedValue,
		}));
	};

	const getSortLabel = () => {
		return "Сортировка";
	};

	// Применение фильтра
	const applyFilter = (filter, value) => {
		setSelectedFilters((prev) => ({ ...prev, [filter]: value }));
		setShowFilter(null);

		if (filter === "education") {
			const selected = selectedOptions(educationOptions, value);
			// Диспатч будет обработан в хуке useSorter
		}
	};

	const { isMobile } = useResponsiveLayout();

	// Рендер мобильной версии
	if (isMobile) {
		return (
			<SorterForMobile
				{...props}
				count={count}
				sortOption={sortOption}
				handleSort={handleSort}
			/>
		);
	}

	// Рендер десктопной версии
	return (
		<div className={styles.sorter}>
			<div className={styles.sorterContent}>
				<div className={styles.leftSection}>
					<div className={styles.count}>
						Найдено {getDeclension(count, forVacancy)}
					</div>
				</div>

				<div className={styles.divider}></div>

				<div className={styles.centerSection}>
					<div className={styles.filterOptions}>
						{filters.map((filter, index) => (
							<div
								key={filter}
								className={styles.filterItem}
								ref={filterRefs.current[index]}
							>
								<button
									onClick={() => toggleFilter(filter)}
									className={`${styles.filterButton} ${
										isFilterActive(filter) ? styles.active : ""
									}`}
								>
									{getFilterLabel(filter)}
								</button>
								{showFilter === filter && (
									<>
										<div
											className={styles.dropdown}
											onClick={(e) => e.stopPropagation()}
										>
											{filter === "Зарплата" && (
												<div className={styles.salaryFilter}>
													<label className={styles.inputContainer}>
														{selectedFilters.salaryFrom ? "от" : "от, ₽"}
														<input
															type='text'
															value={selectedFilters.salaryFrom || ""}
															onChange={handleSalaryChange}
															placeholder=''
														/>
													</label>
													<button
														onClick={() => {
															applyFilter(
																"Зарплата",
																selectedFilters.salaryFrom
															);
														}}
														className={styles.applyButtonSal}
													>
														Применить
													</button>
												</div>
											)}
											{filter === "Опыт" && (
												<div className={styles.experienceFilter}>
													<div className={styles.inputsContainer}>
														<label className={styles.labelContentExp}>
															<span className={styles.spanLabelExp}>
																{selectedFilters.experienceFrom
																	? "от"
																	: "от, лет"}
															</span>
															<input
																type='text'
																placeholder=''
																value={selectedFilters.experienceFrom ?? ""}
																onChange={(e) => {
																	const value = e.target.value;
																	if (
																		value === "" ||
																		(/^\d{1,2}$/.test(value) &&
																			+value >= 0 &&
																			+value <= 99)
																	) {
																		setSelectedFilters((prev) => ({
																			...prev,
																			experienceFrom: value,
																		}));
																	}
																}}
																maxLength={2}
															/>
														</label>
														<label className={styles.labelContentExp}>
															<span className={styles.spanLabelExp}>
																{selectedFilters.experienceTo
																	? "до"
																	: "до, лет"}
															</span>
															<input
																type='text'
																placeholder=''
																value={selectedFilters.experienceTo ?? ""}
																onChange={(e) => {
																	const value = e.target.value;
																	if (
																		value === "" ||
																		(/^\d{1,2}$/.test(value) &&
																			+value >= 0 &&
																			+value <= 99)
																	) {
																		setSelectedFilters((prev) => ({
																			...prev,
																			experienceTo: value,
																		}));
																	}
																}}
																maxLength={2}
															/>
														</label>
													</div>
													<button
														onClick={() => {
															applyFilter(
																"experienceFrom",
																selectedFilters.experienceFrom !== ""
																	? parseInt(selectedFilters.experienceFrom, 10)
																	: null
															);
															applyFilter(
																"experienceTo",
																selectedFilters.experienceTo !== ""
																	? parseInt(selectedFilters.experienceTo, 10)
																	: null
															);
														}}
														className={styles.applyButtonExp}
													>
														Применить
													</button>
												</div>
											)}
										</div>
										<div
											className={styles.dropdown + " " + styles.dropdownSelect}
											onClick={(e) => e.stopPropagation()}
										>
											{filter === "Формат" && (
												<div className={styles.checkboxFilter}>
													{formatOptions.map((option) => (
														<label
															key={option}
															className={styles.checkboxLabel}
														>
															<input
																type='checkbox'
																checked={
																	selectedFilters.format?.includes(option) ||
																	false
																}
																onChange={() => {
																	setSelectedFilters((prev) => ({
																		...prev,
																		format: prev.format?.includes(option)
																			? prev.format.filter(
																					(opt) => opt !== option
																				)
																			: [...(prev.format || []), option],
																	}));
																}}
															/>
															<span className={styles.checkboxText}>
																{option}
															</span>
														</label>
													))}
												</div>
											)}
											{filter === "График" && (
												<div className={styles.checkboxFilter}>
													{scheduleOptions.map((option) => (
														<label
															key={option}
															className={styles.checkboxLabel}
														>
															<input
																type='checkbox'
																checked={
																	selectedFilters.schedule?.includes(option) ||
																	false
																}
																onChange={() => {
																	setSelectedFilters((prev) => ({
																		...prev,
																		schedule: prev.schedule?.includes(option)
																			? prev.schedule.filter(
																					(opt) => opt !== option
																				)
																			: [...(prev.schedule || []), option],
																	}));
																}}
															/>
															<span className={styles.checkboxText}>
																{option}
															</span>
														</label>
													))}
												</div>
											)}
											{filter === "Образование" && (
												<div className={styles.checkboxFilter}>
													{educationOptions.map((option) => (
														<label
															key={option}
															className={styles.checkboxLabel}
														>
															<input
																type='checkbox'
																checked={
																	selectedFilters.education?.includes(option) ||
																	false
																}
																onChange={() => {
																	const newEducation =
																		selectedFilters.education?.includes(option)
																			? selectedFilters.education.filter(
																					(opt) => opt !== option
																				)
																			: [
																					...(selectedFilters.education || []),
																					option,
																				];

																	setSelectedFilters((prev) => ({
																		...prev,
																		education: newEducation,
																	}));

																	const selected = selectedOptions(
																		educationOptions,
																		newEducation
																	);
																	// Диспатч будет обработан в хуке useSorter
																}}
															/>
															<span className={styles.checkboxText}>
																{option}
															</span>
														</label>
													))}
												</div>
											)}
										</div>
									</>
								)}
							</div>
						))}

						{Object.keys(selectedFilters).some((key) =>
							Array.isArray(selectedFilters[key])
								? selectedFilters[key].length > 0
								: !!selectedFilters[key]
						) && (
							<button onClick={clearFilters} className={styles.clearFilters}>
								Сбросить фильтры
							</button>
						)}
					</div>
				</div>

				<div className={styles.rightSection} ref={sortMenuRef}>
					<div className={styles.sortButtonContainer}>
						<button onClick={toggleSortMenu} className={styles.sortButton}>
							{getSortLabel()}
							<img
								src='/images/sorter/swap_vert.png'
								alt='Sort Icon'
								className={styles.sortIcon}
							/>
						</button>

						{showSortMenu && (
							<div className={styles.sortMenu}>
								{(forResume ? resumeSortingOptions : vacancySortingOptions).map((option) => (
									<label className={styles.sortOption} key={option.value}>
										<input
											type='radio'
											value={option.value}
											checked={sortOption === option.value}
											onChange={() => handleSort(option.value)}
										/>
										{option.label}
									</label>
								))}
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Sorter;
