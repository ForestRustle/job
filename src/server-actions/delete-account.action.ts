'use server'
import { getToken } from './get-token.action'
import axios from 'axios'
import { JwtPayload } from '@interfaces'
import { decodeJwt } from 'jose'
import { signOut } from './sign-out.action'
import { getHost } from './index'

export const deleteAccount = async (
	data: {
		password: string
	},
	type: 'applicant' | 'employer',
): Promise<{
	success: boolean
}> => {
	const access = await getToken()
	if (!access) return null
	const payload: JwtPayload = decodeJwt(access)
	const host = await getHost()
	await axios.delete(`${host}/${type}/${payload.user_id}/delete/`, {
		headers: { Authorization: `Bearer ${access}` },
		data: { password: data.password, is_confirm: true },
	})
	return await signOut()
}
