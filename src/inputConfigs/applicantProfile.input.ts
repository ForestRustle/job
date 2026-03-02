import { FieldConfig } from '@hooks'

export type ApplicantProfileFormData = {
	first_name: string
	last_name: string
	email: string
	phone: string
}

export const applicantProfileField: FieldConfig<ApplicantProfileFormData>[] = [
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
			pattern: { value: /^\S+@\S+\.\S+$/, message: 'Введите корректный email' },
		},
	},
	{
		name: 'phone',
		defaultValue: '',
		rules: {
			required: 'Поле обязательно',
			pattern: {
				value: /^[0-9+()\- ]*$/,
				message: 'Допустимые символы: цифры, пробелы, +, -, ()',
			},
		},
	},
]
