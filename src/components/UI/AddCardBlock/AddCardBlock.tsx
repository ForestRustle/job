'use client'
import Link from 'next/link'
import styles from './AddCardBlock.module.scss'
import Image from 'next/image'
import plus from '@public/images/card/plus.png'

interface IProps {
	title: string
	link: string
}
export const AddCardBlock: React.FC<IProps> = ({ title, link }) => {
	return (
		<>
			<Link className={styles.addBlock__link} href={link}>
				<div className={styles.addBlock}>
					<p className={styles.addBlock__title}>{title}</p>
					<Image src={plus} alt='add' className={styles.addBlock__button} />
				</div>
			</Link>
		</>
	)
}
