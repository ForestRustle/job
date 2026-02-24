'use client'
import styles from './Header.module.scss'
import { Button, HeaderLogo } from '@components'
import { useRouter } from 'next/navigation'

export const Header = () => {
	const router = useRouter()
	return (
		<>
			<header className={styles.header}>
				<div className={styles.header__box}>
					<HeaderLogo />
				</div>
				<Button
					className={styles.header__btn}
					message={'Войти'}
					onClick={() => router.push('/signin')}
				/>
			</header>
		</>
	)
}
