'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { accountVerification } from '@serverActions'

export default function Page() {
	const router = useRouter()
	const searchParams = useSearchParams()
	const email = searchParams.get('email')
	const otp = searchParams.get('otp')
	if (!email || !otp) router.push('/')
	const [verification, setVerification] = useState<boolean>()
	useEffect(() => {
		accountVerification({ email, otp }).then(res => setVerification(res))
	}, [])
	return (
		<>
			{verification ? (
				<h1>Регистрация завершена</h1>
			) : (
				<h1>Ошибка верификации или код истёк</h1>
			)}
		</>
	)
}
