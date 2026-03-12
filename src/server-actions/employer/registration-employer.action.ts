'use server'

import axios from 'axios'
import { RegisterEmployerFormData } from '@inputConfigs'
import { getHost } from '@serverActions'

export const registrationEmployer = async (
	formData: Omit<RegisterEmployerFormData, 'password_repeat'>,
): Promise<{
	data: { email: string; first_name: string; last_name: string }
	status: number
	statusText: string
} | null> => {
	const host = await getHost()
	const user = await axios.post<{
		email: string
		first_name: string
		last_name: string
	}>(`${host}/registration/employer/`, formData)
	const { data, status, statusText } = user
	return { data, status, statusText }
}
