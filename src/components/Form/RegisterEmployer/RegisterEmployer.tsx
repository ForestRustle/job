'use client'
import { useForm } from 'react-hook-form'
import {
	registerEmployerFieldConfig,
	RegisterEmployerFormData,
} from '@inputConfigs'
import { useFormControllers } from '@hooks'
import { Button, CloseButton } from '@components'
import styles from './RegisterEmployer.module.scss'
import { registrationEmployer } from '@serverActions'

export const RegisterEmployer = () => {
	const formMethods = useForm<RegisterEmployerFormData>({ mode: 'onChange' })
	const controllers = useFormControllers(
		formMethods,
		registerEmployerFieldConfig(formMethods),
	)
	const onSubmit = async (data: RegisterEmployerFormData) => {
		const { password_repeat, ...register } = data
		await registrationEmployer(register)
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
									{field.name === 'company_name' && 'Название компании'}
									{field.name === 'inn' && 'ИНН'}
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
							message={'Зарегестрироваться'}
							type={'submit'}
							className={styles.btn}
							disabled={!formMethods.formState.isValid}
						/>
					</form>
				</div>
			</div>
		</div>
	)
}
