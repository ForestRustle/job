'use client'
import styles from './ChangePassword.module.scss'
import { useForm } from 'react-hook-form'
import {
	changePasswordFieldConfig,
	ChangePasswordFormData,
} from '@inputConfigs'
import { useFormControllers } from '@hooks'
import { Button } from '@components'
import { changePassword } from '@serverActions'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export const ChangePassword = () => {
	const router = useRouter()
	const formMethods = useForm<ChangePasswordFormData>({
		mode: 'onChange',
	})
	const { watch, trigger } = formMethods
	const password = watch('password')
	const newPassword = watch('new_password')
	useEffect(() => {
		trigger(['password', 'new_password'])
	}, [trigger, password, newPassword])
	const controllers = useFormControllers(
		formMethods,
		changePasswordFieldConfig(formMethods),
	)
	const onSubmit = async (data: ChangePasswordFormData) => {
		const res = await changePassword(data).catch(err => {
			throw new Error(err)
		})
		if (res.success) {
			router.push('/')
		}
	}
	return (
		<>
			<form
				onSubmit={formMethods.handleSubmit(onSubmit)}
				className={styles.form}
			>
				<div>
					{controllers.map(({ field, fieldState }, index) => (
						<label className={styles.label} key={index}>
							{field.name === 'password' && 'Текущий пароль:'}
							{field.name === 'new_password' && 'Новый пароль:'}
							<div className={styles.container}>
								<input className={styles.input} {...field} type={'password'} />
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
					type={'submit'}
					message={'Сохранить'}
					className={styles.btn}
					disabled={!formMethods.formState.isValid}
				/>
			</form>
		</>
	)
}
