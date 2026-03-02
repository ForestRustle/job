import { ApplicantProfile } from '@components'
import axios from 'axios'
import { cookies } from 'next/headers'
import { REFRESH_TOKEN, SESSION } from '@constans'
import { IApplicant, ISession } from '@interfaces'

export default async function Page() {
	const cookie = await cookies()
	const refresh = cookie.get(REFRESH_TOKEN).value
	const _session = cookie.get(SESSION).value
	const session: ISession = JSON.parse(_session)
	const token = await axios.post<{ access: string }>(
		'https://api.test.job.akatosphere.ru/login/refresh/',
		{ refresh },
	)
	const user = await axios.get<IApplicant>(
		`https://api.test.job.akatosphere.ru/applicant/${session.id}`,
		{ headers: { Authorization: `Bearer ${token.data.access}` } },
	)
	return <ApplicantProfile user={user.data} />
}
