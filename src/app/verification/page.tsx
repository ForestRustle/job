'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { accountVerification } from '@serverActions'
import { LoadingSpinner } from '@components'

export default function Page() {
	const router = useRouter()
	const searchParams = useSearchParams()
	const email = searchParams.get('email')
	const otp = searchParams.get('otp')
	if (!email || !otp) router.push('/')
	const [verification, setVerification] = useState<boolean | null>(null)
	useEffect(() => {
		accountVerification({ email, otp })
			.then(res => setVerification(res))
			.catch(() => setVerification(false))
	}, [])
	return (
		<>
			{verification === null && <LoadingSpinner />}
			{verification === true && (
				<h1 style={{ textAlign: 'center' }}>Регистрация завершена</h1>
			)}
			{verification === false && (
				<h1 style={{ textAlign: 'center' }}>
					Ошибка верификации или код истёк
				</h1>
			)}
		</>
	)
}
