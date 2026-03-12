'use client'
import styles from './CloseButton.module.scss'
import Image from 'next/image'
import Close from '@public/images/modals/close.svg'
import React from 'react'
import { useRouter } from 'next/navigation'

export const CloseButton = () => {
	const router = useRouter()
	return (
		<Image
			onClick={() => router.push('/')}
			className={styles.close_button}
			src={Close}
			alt='Close'
		/>
	)
}
