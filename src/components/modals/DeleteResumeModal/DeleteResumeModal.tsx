'use client'

import styles from './DeleteResume.module.scss'
import { Button } from '@components'
import { Dispatch, SetStateAction } from 'react'
import { deleteResume } from '@serverActions'

interface IProps {
	setIsModalOpen: Dispatch<
		SetStateAction<{ id: null | number; isOpen: boolean }>
	>
	isModalOpen: { id: null | number; isOpen: boolean }
	onSuccess: () => void
}

export const DeleteResumeModal: React.FC<IProps> = ({
	setIsModalOpen,
	isModalOpen,
	onSuccess,
}) => {
	const handleDeleteResume = async () => {
		try {
			await deleteResume(isModalOpen.id)
			onSuccess()
			setIsModalOpen({ ...isModalOpen, id: null, isOpen: false })
		} catch {
			setIsModalOpen({ ...isModalOpen, id: null, isOpen: false })
		}
	}
	return (
		<div className={styles.modal_overlay}>
			<div className={styles.modal_info}>
				<h2 className={styles.modal_title}>Удалить резюме?</h2>
				<div className={styles.modal_actions}>
					<Button
						className={`${styles.modal_dialog_button} ${styles.modal_next_btn}`}
						onClick={handleDeleteResume}
					>
						<span className={styles.first_letter}>Удалить резюме</span>
					</Button>
					<Button
						className={`${styles.modal_dialog_button} ${styles.modal_back_btn}`}
						onClick={() =>
							setIsModalOpen({ ...isModalOpen, id: null, isOpen: false })
						}
					>
						<span className={styles.first_letter}>Отмена</span>
					</Button>
				</div>
			</div>
		</div>
	)
}
