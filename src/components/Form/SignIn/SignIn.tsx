'use client'
import { useForm } from 'react-hook-form'
import { signInFieldConfig, SignInFormData } from '@inputConfigs'
import { useFormControllers } from '@hooks'
import { Button, CloseButton } from '@components'
import styles from './SignIn.module.scss'
import { useRouter } from 'next/navigation'

export const SignIn = () => {
	const formMethods = useForm<SignInFormData>({ mode: 'onChange' })
	const controllers = useFormControllers(formMethods, signInFieldConfig)
	const router = useRouter()
	const onSubmit = (data: SignInFormData) => {
		console.log(data)
		router.push('/')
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
						{controllers.map(({ field, fieldState }, index) => (
							<label key={index}>
								{field.name === 'email' && 'Email:'}
								{field.name === 'password' && 'Пароль:'}
								<input
									{...field}
									placeholder={
										field.name === 'email'
											? 'Введите свой email'
											: 'Введите свой пароль'
									}
									type={field.name.includes('password') ? 'password' : 'text'}
								/>
								{fieldState.error && (
									<span style={{ color: 'red' }}>
										{fieldState.error.message}
									</span>
								)}
							</label>
						))}
						<Button message={'Войти'} type={'submit'} className={styles.btn} />
					</form>
				</div>
			</div>
		</div>
	)
}
