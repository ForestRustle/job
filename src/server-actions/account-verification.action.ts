import { getHost } from './get-host.action'
import axios from 'axios'

export const accountVerification = async (data: {
	email: string
	otp: string
}): Promise<boolean> => {
	const host = await getHost()
	const res = await axios
		.post(`${host}/registration/verify/`, data)
		.catch(err => {
			throw new Error(err)
		})
	if (res.data) return true
}
