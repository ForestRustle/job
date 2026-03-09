import { FieldConfig } from '@hooks'
import { UseFormReturn } from 'react-hook-form'

export type RegisterApplicantFormData = {
	first_name: string
	last_name: string
	email: string
	password: string
	password_repeat: string
}

export const registerApplicantFieldConfig = (
	formMethods: UseFormReturn<RegisterApplicantFormData>,
): FieldConfig<RegisterApplicantFormData>[] => {
	return [
		{
			name: 'first_name',
			defaultValue: '',
			rules: { required: 'Поле обязательно' },
		},
		{
			name: 'last_name',
			defaultValue: '',
			rules: { required: 'Поле обязательно' },
		},
		{
			name: 'email',
			defaultValue: '',
			rules: {
				required: 'Поле обязательно',
				pattern: {
					value: /^\S+@\S+\.\S+$/,
					message: 'Введите корректный email',
				},
			},
		},
		{
			name: 'password',
			defaultValue: '',
			rules: {
				required: 'Поле обязательно',
				minLength: { value: 8, message: 'Минимальное количество 8 символов' },
			},
		},
		{
			name: 'password_repeat',
			defaultValue: '',
			rules: {
				required: 'Поле обязательно',
				validate: (value: string) =>
					value === formMethods.getValues('password') || 'Пароли не совпадают.',
			},
		},
	]
}
