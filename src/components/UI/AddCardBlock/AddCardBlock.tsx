'use client';

import Link from 'next/link';
import { linkHrefCreateResume, linkHrefCreateVacancy } from '@/Links';
import styles from './AddCardBlock.module.scss';
import { cleanForm } from '@/store/API/vacanciesSlice';
import { useDispatch, useSelector } from 'react-redux';

const AddCardBlock = ({ title = 'Добавить новое резюме', href = linkHrefCreateResume }) => {
    const dispatch = useDispatch();
    const modeStep = useSelector((state) => state.companyVacancies.modeStep);
    const shouldRender =
        (href === linkHrefCreateVacancy &&
            (modeStep === 'активные' || modeStep === 'Все вакансии')) ||
        href === linkHrefCreateResume;
    return (
        <>
            {shouldRender && (
                <Link className={styles.addBlock__link} href={href}>
                    <div className={styles.addBlock}>
                        <p className={styles.addBlock__title}>{title}</p>
                        <img
                            src="/images/card/plus.png"
                            alt="add"
                            className={styles.addBlock__button}
                            onClick={() => dispatch(cleanForm())}
                        />
                    </div>
                </Link>
            )}
        </>
    );
};

export default AddCardBlock;
