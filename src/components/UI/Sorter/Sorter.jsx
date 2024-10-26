'use client';
import { useState } from 'react';
import styles from './Sorter.module.scss';

// Функция для правильного склонения слова "вакансия" и "резюме"
const getDeclension = (count, isVacancy) => {
  if (isVacancy) {
    if (count % 10 === 1 && count % 100 !== 11) return `${count} вакансия`;
    if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) return `${count} вакансии`;
    return `${count} вакансий`;
  } else {
    return `${count} резюме`;
  }
};

const Sorter = ({ forResume = false, forVacancy = false, count = 0 }) => {
  const filters = forResume
    ? ["Зарплата", "График", "Формат", "Образование"]
    : ["Зарплата", "Опыт", "Формат"];

  const sortingOptions = [
    { label: "По дате", value: "date" },
    { label: "По убыванию зарплаты", value: "salaryDesc" },
    { label: "По возрастанию зарплаты", value: "salaryAsc" },
    ...(forVacancy
      ? [
          { label: "По убыванию опыта", value: "experienceDesc" },
          { label: "По возрастанию опыта", value: "experienceAsc" },
        ]
      : []),
  ];

  const [selectedFilters, setSelectedFilters] = useState({});
  const [sortOption, setSortOption] = useState("");
  const [showFilter, setShowFilter] = useState(null);
  const [showSortMenu, setShowSortMenu] = useState(false);

  const toggleFilter = (filter) => {
    setShowFilter(showFilter === filter ? null : filter);
  };

  const toggleSortMenu = () => {
    setShowSortMenu(!showSortMenu);
  };

  const applyFilter = (filter, value) => {
    setSelectedFilters((prev) => ({ ...prev, [filter]: value }));
    setShowFilter(null);
  };

  const clearFilters = () => {
    setSelectedFilters({});
    setSortOption("");
  };

  return (
    <div className={styles.sorter}>
      <div className={styles.sorterContent}>
        {/* Левая часть - счётчик */}
        <div className={styles.leftSection}>
          <div className={styles.count}>
            Найдено {getDeclension(count, forVacancy)}
          </div>
        </div>

        {/* Разделительная линия */}
        <div className={styles.divider}></div>

        {/* Центральная часть - фильтры */}
        <div className={styles.centerSection}>
          {/* Фильтры */}
          <div className={styles.filterOptions}>
            {filters.map((filter) => (
              <div key={filter} className={styles.filterItem}>
                <button onClick={() => toggleFilter(filter)}>
                  {filter}
                </button>
                {showFilter === filter && (
                  <div className={styles.dropdown}>
                    {/* Условия для фильтров */}
                    {filter === "Зарплата" && (
                      <div className={styles.salaryFilter}>
                        <label>
                          От:
                          <input
                            type="number"
                            placeholder="₽"
                            onChange={(e) =>
                              setSelectedFilters((prev) => ({
                                ...prev,
                                salaryFrom: e.target.value,
                              }))
                            }
                          />
                        </label>
                        <button onClick={() => applyFilter("Зарплата", selectedFilters.salaryFrom)}>
                          Применить
                        </button>
                      </div>
                    )}
                    {filter === "Опыт" && (
                      <div className={styles.experienceFilter}>
                        <label>
                          От:
                          <input
                            type="number"
                            placeholder="лет"
                            onChange={(e) =>
                              setSelectedFilters((prev) => ({
                                ...prev,
                                experienceFrom: e.target.value,
                              }))
                            }
                          />
                        </label>
                        <label>
                          До:
                          <input
                            type="number"
                            placeholder="лет"
                            onChange={(e) =>
                              setSelectedFilters((prev) => ({
                                ...prev,
                                experienceTo: e.target.value,
                              }))
                            }
                          />
                        </label>
                        <button onClick={() => applyFilter("Опыт", { from: selectedFilters.experienceFrom, to: selectedFilters.experienceTo })}>
                          Применить
                        </button>
                      </div>
                    )}
                    {filter === "Формат" && (
                      <div className={styles.checkboxFilter}>
                        {["Полная занятость", "Частичная занятость", "Стажировка", "Проектная работа"].map((option) => (
                          <label key={option}>
                            <input
                              type="checkbox"
                              checked={selectedFilters.format?.includes(option) || false}
                              onChange={() =>
                                setSelectedFilters((prev) => ({
                                  ...prev,
                                  format: prev.format?.includes(option)
                                    ? prev.format.filter((opt) => opt !== option)
                                    : [...(prev.format || []), option],
                                }))
                              }
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Кнопка для сброса фильтров */}
          {Object.keys(selectedFilters).some((key) => selectedFilters[key]?.length > 0) && (
            <button onClick={clearFilters} className={styles.clearFilters}>
              Сбросить фильтры
            </button>
          )}
        </div>

        {/* Правая часть - сортировка */}
        <div className={styles.rightSection}>
          <div className={styles.sortButtonContainer}>
            <button onClick={toggleSortMenu} className={styles.sortButton}>
              <img src="/images/sorter/swap_vert.png" alt="Sort Icon" className={styles.sortIcon} /> Сортировка
            </button>
            {showSortMenu && (
              <div className={styles.sortMenu}>
                {sortingOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSortOption(option.value)}
                    className={styles.sortOption}
                  >
                    {option.label}
                  </button>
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