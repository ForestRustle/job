'use server'
import { ApplicantProfileFormData } from '@inputConfigs'
import axios from 'axios'
import { IApplicant, JwtPayload } from '@interfaces'
import { decodeJwt } from 'jose'
import { getToken } from './get-token.action'

export const updateProfileApplicant = async (
	data: ApplicantProfileFormData,
) => {
	const cleanData: Omit<IApplicant, 'resume_ids'> = {
		first_name: data.first_name,
		last_name: data.last_name,
		user: {
			phone: data.phone,
			email: data.email,
		},
	}
	const host = 'https://api.test.job.akatosphere.ru'
	const access = await getToken()
	const payload: JwtPayload = decodeJwt(access)
	const updateApplicantProfile = await axios.patch<
		Omit<IApplicant, 'resume_ids'>
	>(`${host}/applicant/${payload.user_id}/`, cleanData, {
		headers: { Authorization: `Bearer ${access}` },
	})
	const { data: applicantProfile } = updateApplicantProfile
	return applicantProfile
}
