import { FieldConfig } from '@hooks'
import { UseFormReturn } from 'react-hook-form'

export type RegisterEmployerFormData = {
	company_name: string
	inn: number
	email: string
	password: string
	password_repeat: string
}

export const registerEmployerFieldConfig = (
	formMethods: UseFormReturn<RegisterEmployerFormData>,
): FieldConfig<RegisterEmployerFormData>[] => {
	return [
		{
			name: 'company_name',
			defaultValue: '',
			rules: { required: 'Поле обязательно' },
		},
		{
			name: 'inn',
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
