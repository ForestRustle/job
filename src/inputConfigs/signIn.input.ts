import { FieldConfig } from '@hooks'

export type SignInFormData = {
	email: string
	password: string
}

export const signInFieldConfig: FieldConfig<SignInFormData>[] = [
	{
		name: 'email',
		defaultValue: '',
		rules: {
			required: 'Поле обязательно',
			pattern: { value: /^\S+@\S+\.\S+$/, message: 'Введите корректный email' },
		},
	},
	{
		name: 'password',
		defaultValue: '',
		rules: {
			required: 'Поле обязательно',
			minLength: { value: 6, message: 'Минимальное количество 6 символов' },
		},
	},
]
