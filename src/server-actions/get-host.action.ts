'use server'

import { headers } from 'next/headers'

export const getHost = async () => {
	const headersList = await headers()
	const host = headersList.get('host') || headersList.get('x-forwarded-host')
	return host.includes('localhost')
		? 'https://api.test.job.akatosphere.ru'
		: `https://${host}`
}
