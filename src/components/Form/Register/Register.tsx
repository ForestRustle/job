'use client'
import { useForm } from 'react-hook-form'
import { Button, CloseButton } from '@components'
import styles from './Register.module.scss'
import { useRouter } from 'next/navigation'

type FormValues = {
	choice: 'applicant' | 'employer' | undefined
}

export const Register = () => {
	const { handleSubmit, register } = useForm<FormValues>({ mode: 'onSubmit' })
	const router = useRouter()

	const onSubmit = async (data: FormValues) => {
		if (data.choice === 'applicant') {
			router.push('/register/applicant')
		}
		if (data.choice === 'employer') {
			router.push('/register/employer')
		}
	}

	return (
		<div className={styles.modal_overlay}>
			<div className={styles.modal_info}>
				<div className={styles.close_button}>
					<CloseButton />
				</div>

				<div className={styles.modal_header}>
					<h1>Регистрация</h1>
				</div>
				<div className={styles.modal_wrap}>
					<form
						onSubmit={handleSubmit(onSubmit)}
						className={styles.modal_content}
					>
						<div className={styles.box}>
							<div>
								<label className={styles.label}>
									<input
										type='radio'
										value={'applicant'}
										{...register('choice', {
											required: 'Выберите один из вариантов',
										})}
									/>
									Я ищу работу
								</label>
							</div>
							<div>
								<label className={styles.label}>
									<input
										type='radio'
										value={'employer'}
										{...register('choice', {
											required: 'Выберите один из вариантов',
										})}
									/>
									Я ищу сотрудников
								</label>
							</div>
						</div>
						<Button
							message={'Продолжить'}
							type={'submit'}
							className={styles.btn}
						/>
					</form>
				</div>
			</div>
		</div>
	)
}
