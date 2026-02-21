import Link from 'next/link'
import styles from '../Header.module.scss'
import Image from 'next/image'
import LogoHeader from '@public/images/header/Logo_header.svg'

export const HeaderLogo = () => {
	return (
		<Link href={'/'}>
			<div className={styles.header__logowrap}>
				<Image className={styles.header__logo} src={LogoHeader} alt='Logo' />
			</div>
		</Link>
	)
}
