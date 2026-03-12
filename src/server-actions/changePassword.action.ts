'use server'
import axios, { AxiosError } from 'axios'
import { getToken } from './get-token.action'
import { ChangePasswordFormData } from '@inputConfigs'

export const changePassword = async (
	formData: ChangePasswordFormData,
): Promise<{
	success: boolean
}> => {
	const access = await getToken()
	if (!access) return null
	const host = 'https://api.test.job.akatosphere.ru'
	await axios
		.post<{ message: string } | { password: string }>(
			`${host}/change-password/`,
			{ password: formData.password, new_password: formData.new_password },
			{
				headers: { Authorization: `Bearer ${access}` },
			},
		)
		.catch((err: AxiosError) => {
			console.log(err.request)
		})
	return { success: true }
}
