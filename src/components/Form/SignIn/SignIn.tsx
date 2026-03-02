'use client'
import { useForm } from 'react-hook-form'
import { signInFieldConfig, SignInFormData } from '@inputConfigs'
import { useFormControllers } from '@hooks'
import { Button, CloseButton } from '@components'
import styles from './SignIn.module.scss'
import { login } from '@serverActions'

export const SignIn = () => {
	const formMethods = useForm<SignInFormData>({ mode: 'onChange' })
	const controllers = useFormControllers(formMethods, signInFieldConfig)
	const onSubmit = async (data: SignInFormData) => {
		const asd = await login(data).catch(err => console.log(err))
		console.log(asd)
	}

	return (
		<div className={styles.modal_overlay}>
			<div className={styles.modal_info}>
				<CloseButton />
				<div className={styles.modal_header}>
					<h1>Вход</h1>
				</div>
				<div className={styles.modal_wrap}>
					<form
						onSubmit={formMethods.handleSubmit(onSubmit)}
						className={styles.modal_content}
					>
						<div className={styles.box}>
							{controllers.map(({ field, fieldState }, index) => (
								<label className={styles.label} key={index}>
									{field.name === 'email' && 'Email:'}
									{field.name === 'password' && 'Пароль:'}
									<div className={styles.container}>
										<input
											className={styles.input}
											{...field}
											placeholder={
												field.name === 'email'
													? 'Введите свой email'
													: 'Введите свой пароль'
											}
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
						<Button message={'Войти'} type={'submit'} className={styles.btn} />
					</form>
				</div>
			</div>
		</div>
	)
}
