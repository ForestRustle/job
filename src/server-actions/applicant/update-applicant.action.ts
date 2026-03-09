'use server'
import { getToken } from '../get-token.action'
import axios from 'axios'
import { IApplicant, JwtPayload } from '@interfaces'
import { decodeJwt } from 'jose'
import { getHost } from '../get-host.action'

export const getApplicantProfile = async (): Promise<{
	data: IApplicant
	status: number
	statusText: string
} | null> => {
	const access = await getToken()
	if (!access) return null
	const payload: JwtPayload = decodeJwt(access)
	const host = await getHost()
	const user = await axios.get<IApplicant>(
		`${host}/applicant/${payload.user_id}/`,
		{ headers: { Authorization: `Bearer ${access}` } },
	)
	const { data, status, statusText } = user
	return { data, status, statusText }
}
