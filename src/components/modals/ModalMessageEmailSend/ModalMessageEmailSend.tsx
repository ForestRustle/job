'use client'

import styles from './ModalMessageEmailSend.module.scss'
import { Button } from '@components'
import { useRouter } from 'next/navigation'

interface IProps {
	email: string
}

export const ModalMessageEmailSend: React.FC<IProps> = ({ email }) => {
	const router = useRouter()

	return (
		<div className={styles.modal_overlay}>
			<div className={styles.modal_info}>
				{/*<h2 className={styles.modal_title}>Удалить резюме?</h2>*/}
				<div className={styles.modal_content}>
					Для завершения регистрации на email {email} отправлено письмо
				</div>
				<div className={styles.modal_actions}>
					<Button
						className={`${styles.modal_dialog_button} ${styles.modal_next_btn}`}
						onClick={() => router.push('/')}
					>
						<span className={styles.first_letter}>OK</span>
					</Button>
				</div>
			</div>
		</div>
	)
}
