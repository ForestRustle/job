'use server'

import axios from 'axios'
import { RegisterApplicantFormData } from '@inputConfigs'
import { getHost } from '@serverActions'

export const registrationApplicant = async (
	formData: Omit<RegisterApplicantFormData, 'password_repeat'>,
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
	}>(`${host}/registration/applicant/`, formData)
	const { data, status, statusText } = user
	return { data, status, statusText }
}
