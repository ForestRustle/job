import { FieldConfig } from '@hooks'

export type DeleteAccountFormData = {
	password: string
}

export const deleteAccountField: FieldConfig<DeleteAccountFormData>[] = [
	{
		name: 'password',
		defaultValue: '',
		rules: {
			required: 'Поле обязательно',
			minLength: { value: 8, message: 'Минимальное количество 8 символов' },
		},
	},
]
