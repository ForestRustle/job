import type { NextPage } from 'next'
import {
	AccountButton,
	ChatAndFeedbackButtons,
	CopyrightFooter,
	LogoFooter,
	TermsAndPolicies,
} from '@components'
import styles from './Footer.module.scss'

export const Footer: NextPage = async () => {
	return (
		<footer className={styles.footer}>
			<div className={styles.footer_top}>
				<LogoFooter />
				<div className={styles.button_box}>
					<div className={styles.button_links}>
						<AccountButton />
						<ChatAndFeedbackButtons />
					</div>
					<div className={styles.button_contacts}>
						<a className={styles.contact} href='mailto:rabota@ktsf.ru'>
							rabota@ktsf.ru
						</a>
					</div>
				</div>
			</div>
			<div className={styles.line}></div>
			<div className={styles.footer_bottom}>
				<CopyrightFooter />
				<TermsAndPolicies />
			</div>
		</footer>
	)
}
