import { getToken } from '../get-token.action'
import axios from 'axios'
import { IResumeResponse } from '@interfaces'

export const getResume = async (): Promise<{
	data: IResumeResponse
	status: number
	statusText: string
}> => {
	const access = await getToken()
	if (!access) return null
	const host = 'https://api.test.job.akatosphere.ru'
	const res = await axios.get<IResumeResponse>(`${host}/resume/`, {
		headers: { Authorization: `Bearer ${access}` },
	})
	const { data, status, statusText } = res
	return { data, status, statusText }
}
