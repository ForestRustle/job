import { UseFormReturn } from 'react-hook-form'
import { FieldConfig } from '@hooks'

export type ChangePasswordFormData = {
	password: string
	new_password: string
}

export const changePasswordFieldConfig = (
	formMethods: UseFormReturn<ChangePasswordFormData>,
): FieldConfig<ChangePasswordFormData>[] => {
	return [
		{
			name: 'password',
			defaultValue: '',
			rules: {
				required: 'Поле обязательно',
				minLength: { value: 8, message: 'Минимальное количество 8 символов' },
				validate: (value: string) => {
					const password = formMethods.getValues('new_password')
					return value === password ? 'Пароли совпадают' : true
				},
			},
		},
		{
			name: 'new_password',
			defaultValue: '',
			rules: {
				required: 'Поле обязательно',
				minLength: { value: 8, message: 'Минимальное количество 8 символов.' },
				validate: (value: string) => {
					const password = formMethods.getValues('password')
					return value === password ? 'Пароли совпадают' : true
				},
			},
		},
	]
}
