'use client'
import styles from './ResumeCard.module.scss'
import Link from 'next/link'
import { use, useState } from 'react'
import Image from 'next/image'
import trash from '@public/images/card/trash.svg'
import experience from '@public/images/card/experience.svg'
import location from '@public/images/card/location.svg'
import redact from '@public/images/card/redact.svg'
import { IResumeResponse } from '@interfaces'
import { DeleteResumeModal } from '@components/index'
import { getResume } from '@serverActions'

interface IProps {
	resume: Promise<IResume>
}
interface IResume {
	data: IResumeResponse
	status: number
	statusText: string
}

export const ResumeCard: React.FC<IProps> = ({ resume }) => {
	const res = use(resume)
	const [data, setData] = useState<IResume>(res)
	const [isModalOpen, setIsModalOpen] = useState<{
		id: null | number
		isOpen: boolean
	}>({ id: null, isOpen: false })

	const refresh = async () => {
		const resume = await getResume()
		setData(resume)
	}

	return (
		<div style={{ display: 'flex', justifyContent: 'space-between' }}>
			{data &&
				data.data.results.map(item => (
					<div
						className={`${styles.card} ${item.status === 'active' ? styles.card_active : ''}`}
						key={item.id}
					>
						<div className={styles.card__header}>
							<h2
								className={`${styles.card__title} ${
									item.status !== 'active' ? styles.card__archive : ''
								}`}
							>
								{item.job_title}
							</h2>
							<div className={styles.card__actions}>
								{item.status === 'active' && (
									<Link className={'123'} href={'/public'}>
										<Image
											src={redact}
											alt='redact'
											className={styles.card__options__icons__img}
										/>
									</Link>
								)}
								<Image
									src={trash}
									alt='delete'
									className={styles.card__options__icons__img}
									onClick={() =>
										setIsModalOpen({
											...isModalOpen,
											isOpen: true,
											id: item.id,
										})
									}
								/>
							</div>
						</div>
						<div className={styles.card__content}>
							<div className={styles.data}>
								<Image
									className={styles.data__img}
									src={location}
									alt='location'
								/>
								<p className={styles.data__title}>
									{item.location}
									{/*{item.remote_is_available ? 'Можно удалённо' : `${item.city}`}*/}
									{/* ${item.address} */}
								</p>
							</div>
							<div className={styles.data}>
								<Image
									className={styles.data__img}
									src={experience}
									alt='experience'
								/>
								<p className={styles.data__title}>
									{item.total_exp ? item.total_exp : 'Нет опыта'}
								</p>
							</div>
						</div>
						<div className={styles.card__options}></div>
					</div>
				))}
			{isModalOpen.isOpen && (
				<DeleteResumeModal
					setIsModalOpen={setIsModalOpen}
					isModalOpen={isModalOpen}
					onSuccess={refresh}
				/>
			)}
		</div>
	)
}
