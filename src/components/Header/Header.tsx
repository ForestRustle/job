import styles from './Header.module.scss'
import { HeaderLogo } from '@components'

export const Header = ({ children }: { children?: React.ReactNode }) => {
	return (
		<>
			<header className={styles.header}>
				<div className={styles.header__box}>
					<HeaderLogo />
				</div>
				{children}
			</header>
		</>
	)
}
