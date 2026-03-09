'use client'
import Link from 'next/link'
import { Button } from '@components'
import styles from './Icons.module.scss'
import Image from 'next/image'
import favorite from '@public/images/header/fav.svg'
import chat from '@public/images/header/chat.svg'
import account from '@public/images/header/account.svg'

export const Icons = () => {
	return (
		<div className={styles.iconbox}>
			<Link href={'/'} className={styles.link}>
				<div className={styles.iconWithText}>
					<Button className={`${styles.btnicon} ${styles.fav}`}>
						<Image
							className={styles.btn__item}
							src={favorite}
							alt='Favorites'
						/>
					</Button>
				</div>
			</Link>
			<Link href={'/'} className={`${styles.link}`}>
				<div className={styles.iconWithText}>
					<Button className={`${styles.btnicon}`}>
						<Image className={styles.btn__item} src={chat} alt='Chat' />
					</Button>
				</div>
			</Link>
			<Link href={'/account/applicant'} className={styles.link}>
				<div className={`${styles.iconWithText}`}>
					<Button className={`${styles.btnicon}`}>
						<Image
							className={`${styles.btn__item}`}
							src={account}
							alt='Account'
						/>
					</Button>
				</div>
			</Link>
		</div>
	)
}
