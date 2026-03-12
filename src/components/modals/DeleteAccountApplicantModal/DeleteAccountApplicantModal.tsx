'use client'

import styles from './DeleteAccountApplicant.module.scss'
import { Button } from '@components'
import { Dispatch, SetStateAction } from 'react'
import { deleteAccount } from '@serverActions'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { deleteAccountField, DeleteAccountFormData } from '@inputConfigs'
import { useFormControllers } from '@hooks'

interface IProps {
	setIsModalOpen: Dispatch<SetStateAction<boolean>>
}

export const DeleteAccountApplicantModal: React.FC<IProps> = ({
	setIsModalOpen,
}) => {
	const router = useRouter()
	const formMethods = useForm<DeleteAccountFormData>({
		mode: 'onChange',
	})
	const controllers = useFormControllers(formMethods, deleteAccountField)
	const handleDeleteAccount = async (data: DeleteAccountFormData) => {
		try {
			const res = await deleteAccount(data, 'applicant')
			if (res.success) router.push('/')
		} catch {
			router.push('/')
		}
	}
	return (
		<div className={styles.modal_overlay}>
			<div className={styles.modal_info}>
				<h2 className={styles.modal_title}>Удалить аккаунт?</h2>
				<div className={styles.modal_content}>
					<form onSubmit={formMethods.handleSubmit(handleDeleteAccount)}>
						<div>
							{controllers.map(({ field, fieldState }, index) => (
								<label className={styles.label} key={index}>
									{field.name === 'password' && 'Текущий пароль:'}
									<div className={styles.container}>
										<input
											className={styles.input}
											{...field}
											type={'password'}
										/>
										{fieldState.error && (
											<span style={{ color: 'red' }}>
												{fieldState.error.message}
											</span>
										)}
									</div>
								</label>
							))}
						</div>
						<Button
							className={`${styles.modal_dialog_button} ${styles.modal_next_btn}`}
							type={'submit'}
						>
							<span className={styles.first_letter}>Удалить аккаунт</span>
						</Button>
					</form>
				</div>
				<div className={styles.modal_actions}>
					<Button
						className={`${styles.modal_dialog_button} ${styles.modal_back_btn}`}
						onClick={() => setIsModalOpen(false)}
					>
						<span className={styles.first_letter}>Отмена</span>
					</Button>
				</div>
			</div>
		</div>
	)
}
