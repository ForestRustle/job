'use client'
import { Button } from '@components/UI'
import { useRouter } from 'next/navigation'
import styles from './MyResumeButton.module.scss'

export const MyResumeButton = () => {
	const router = useRouter()
	return (
		<Button
			message={'Мои резюме'}
			onClick={() => router.push('/account/applicant/resume')}
			className={styles.btn}
		/>
	)
}
