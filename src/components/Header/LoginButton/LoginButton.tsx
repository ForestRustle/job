'use client'
import { Button } from '@components/UI'
import styles from './LoginButton.module.scss'
import { useRouter } from 'next/navigation'

export const LoginButton = () => {
	const router = useRouter()
	return (
		<Button
			className={styles.btn}
			message={'Войти'}
			onClick={() => router.push('/signin')}
		/>
	)
}
