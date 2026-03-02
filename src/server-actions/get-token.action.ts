'use server'
import { cookies } from 'next/headers'
import { ACCESS_TOKEN, REFRESH_TOKEN } from '@constans'
import axios from 'axios'

export const getToken = async (): Promise<string | null> => {
	const host = 'https://api.test.job.akatosphere.ru'
	const cookie = await cookies()
	let access = cookie.get(ACCESS_TOKEN)?.value
	const refresh = cookie.get(REFRESH_TOKEN)?.value
	if (!access && !refresh) return null
	if (!access) {
		const res = await axios
			.post<{ access: string }>(`${host}/login/refresh/`, { refresh })
			.catch(() => {
				return null
			})
		access = res.data.access
	}
	return access
}
