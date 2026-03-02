'use client'
import styles from './applicant.module.scss'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { accountApplicantLinkConstant } from '@constans'

export default function Layout({ children }: { children: React.ReactNode }) {
	const path = usePathname()
	return (
		<div style={{ margin: '0 5%', display: 'flex' }}>
			<aside style={{ width: '30%', paddingRight: '2%' }}>
				<div>
					<div className={styles.stepsList}>
						{accountApplicantLinkConstant.map((step, index) => (
							<Link
								key={index}
								className={`${styles.step} ${step.link === path ? styles.active : ''}`}
								href={step.link}
							>
								<h3 className={styles.stepTitle}>{step.title}</h3>
								<p className={styles.stepSubtitle}>{step.subtitle}</p>
							</Link>
						))}
					</div>
				</div>
			</aside>
			{children}
		</div>
	)
}
