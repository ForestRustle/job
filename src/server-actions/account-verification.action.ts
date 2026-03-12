import { getHost } from './get-host.action'
import axios from 'axios'

export const accountVerification = async (data: {
	email: string
	otp: string
}): Promise<boolean> => {
	const host = await getHost()
	await axios.post(`${host}/registration/verify/`, data).catch(() => {
		return false
	})
	return true
}
