'use client'
import { useForm } from 'react-hook-form'
import {
	registerApplicantFieldConfig,
	RegisterApplicantFormData,
} from '@inputConfigs'
import { useFormControllers } from '@hooks'
import { Button, CloseButton } from '@components'
import styles from './RegisterApplicant.module.scss'
import { registrationApplicant } from '@serverActions'
import { useState } from 'react'
import { ModalMessageEmailSend } from '@components/Modals/ModalMessageEmailSend/ModalMessageEmailSend'

export const RegisterApplicant = () => {
	const formMethods = useForm<RegisterApplicantFormData>({ mode: 'onChange' })
	const controllers = useFormControllers(
		formMethods,
		registerApplicantFieldConfig(formMethods),
	)
	const [modalMessageSend, setModalMessageSend] = useState<{
		email: string
	} | null>(null)
	const onSubmit = async (data: RegisterApplicantFormData) => {
		const { password_repeat, ...register } = data
		const res = await registrationApplicant(register)
		if (res.data.email) {
			setModalMessageSend({ email: res.data.email })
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
						onSubmit={formMethods.handleSubmit(onSubmit)}
						className={styles.modal_content}
					>
						<div className={styles.box}>
							{controllers.map(({ field, fieldState }, index) => (
								<label className={styles.label} key={index}>
									{field.name === 'first_name' && 'Имя'}
									{field.name === 'last_name' && 'Фамилия'}
									{field.name === 'email' && 'Email:'}
									{field.name === 'password' && 'Пароль:'}
									{field.name === 'password_repeat' && 'Повтор пароля'}
									<div className={styles.container}>
										<input
											className={styles.input}
											{...field}
											type={
												field.name.includes('password') ? 'password' : 'text'
											}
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
							message={'Зарегистрироваться'}
							type={'submit'}
							className={styles.btn}
							disabled={!formMethods.formState.isValid}
						/>
					</form>
				</div>
			</div>
			{modalMessageSend && (
				<ModalMessageEmailSend email={modalMessageSend.email} />
			)}
		</div>
	)
}
