import styles from "./AddVacancy.module.scss";
import Link from "next/link";
import {linkHrefCreateVacancy} from "@/Links";
import {cleanForm} from "@/store/API/vacanciesSlice";
import React from "react";
import {useDispatch, useSelector} from "react-redux";

export const AddVacancy = () => {
    const dispatch = useDispatch()
    const modeStep = useSelector(state=>state.companyVacancies.modeStep)
    return (
        <div
        className={
            modeStep === "Все вакансии" || modeStep === "Активные"
                ? styles.container__content__addBlock
                : styles.container__hidden
        }
    >
        <p className={styles.addBlock__title}>Добавить новую вакансию</p>
        <Link className={styles.addBlock__button} href={linkHrefCreateVacancy}>
            <img
                src="/images/card/plus.png"
                alt="add vacancy"
                className={styles.addBlock__button}
                onClick={() => dispatch(cleanForm())}
            />
        </Link>
    </div>)
}