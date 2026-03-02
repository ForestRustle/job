'use client'
import styles from './ApplicantProfile.module.scss'
import { useForm } from 'react-hook-form'
import { applicantProfileField, ApplicantProfileFormData } from '@inputConfigs'
import { useFormControllers } from '@hooks'
import { IApplicant } from '@interfaces'
import { Button } from '@components'
import { updateProfileApplicant } from '@serverActions'

interface IProps {
	user: IApplicant
}
export const ApplicantProfile: React.FC<IProps> = ({ user }) => {
	const formMethods = useForm<ApplicantProfileFormData>({
		mode: 'onChange',
		defaultValues: {
			email: user.user.email,
			first_name: user.first_name,
			last_name: user.last_name,
			phone: user.user.phone,
		},
	})
	const controllers = useFormControllers(formMethods, applicantProfileField)
	const onSubmit = async (data: ApplicantProfileFormData) => {
		await updateProfileApplicant(data).catch(err => console.log(123))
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
							{field.name === 'email' && 'Email:'}
							{field.name === 'first_name' && 'Имя:'}
							{field.name === 'last_name' && 'Фамилия:'}
							{field.name === 'phone' && 'Телефон:'}
							<div className={styles.container}>
								<input
									className={styles.input}
									{...field}
									disabled={field.name === 'email'}
									placeholder={
										field.name === 'email'
											? 'Введите свой email'
											: field.name === 'first_name'
												? 'Введите имя'
												: field.name === 'last_name'
													? 'Введите своё имя'
													: 'Введите свой телефон'
									}
									type={'text'}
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
					type={'submit'}
					message={'Сохранить'}
					className={styles.btn}
					disabled={!formMethods.formState.isDirty}
				/>
			</form>
		</>
	)
}
