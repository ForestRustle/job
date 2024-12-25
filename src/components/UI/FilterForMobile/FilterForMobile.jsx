"use client";
import Link from "next/link";
import { linkHrefVacanciesFilter, linkHrefResumesFilter } from "@/Links";
import styles from "./FilterForMobile.module.scss";
import { useState } from "react";
import { regexLetterNumberSymbol } from "@/regex";
import FilterProfession from "../Filter/FilterProfession/FilterProfession";

const FilterForMobile = ({ forVacancy, forResume }) => {
  const [searchValue, setSearchValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSearchChange = (e) => {
    let value = e.target.value;
    const trimmedValue = value.trim();

    if (trimmedValue === "") {
      value = trimmedValue;
    }

    if (value.length > 0) {
      value = value.replace(/\s{2,}/g, " ");
      value = value[0].toUpperCase() + value.slice(1);
    }

    if (!regexLetterNumberSymbol.test(value)) {
      value = value.slice(0, -1);
    }

    setSearchValue(value);
    setShowSuggestions(true);
  };

  const handleProfessionSelect = (profession) => {
    setSearchValue(profession);
    setShowSuggestions(false);
  };

  return (
    <div className={styles.filterMobile}>
      <div className={styles.filterInitial}>
        <div className={styles.searchWrapper}>
          <input
            type="text"
            name="profession"
            placeholder="Введите название"
            className={styles.searchInput}
            value={searchValue}
            onChange={handleSearchChange}
          />
          {showSuggestions && searchValue && (
            <div className={styles.dropdownWrapper}>
              <FilterProfession
                currentProfession={searchValue}
                onSelect={handleProfessionSelect}
              />
            </div>
          )}
          <Link
            href={forVacancy ? linkHrefVacanciesFilter : linkHrefResumesFilter}
            className={styles.searchButton}
          >
            <img src="/images/header/searchButton.svg" alt="Search" />
          </Link>
        </div>
        <Link
          href={forVacancy ? "/vacancies/filter" : "/resumes/filter"}
          className={styles.filterButton}
        >
          <img src="/images/header/filter.svg" alt="Filter" />
        </Link>
      </div>
    </div>
  );
};

export default FilterForMobile;
