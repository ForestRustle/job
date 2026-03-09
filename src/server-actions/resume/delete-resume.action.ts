'use server'

import { getToken } from '../get-token.action'
import axios from 'axios'

export const deleteResume = async (
	id: number,
): Promise<{
	data
	status: number
	statusText: string
}> => {
	const access = await getToken()
	if (!access) return null
	const host = 'https://api.test.job.akatosphere.ru'
	const res = await axios.delete(`${host}/resume/${id}/`, {
		headers: { Authorization: `Bearer ${access}` },
	})
	const { data, status, statusText } = res
	return { data, status, statusText }
}
