import styles from './LoadingSpinner.module.scss'
export const LoadingSpinner = () => {
	return (
		<div className={styles.box}>
			<span className={styles.loader}></span>
		</div>
	)
}
