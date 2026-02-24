import styles from './page.module.scss'
import axios from 'axios'

export default async function Home() {
	const isMobile = await axios.get<{ isMobile: boolean }>(
		'http://localhost:3000/api/device',
	)
	console.log(isMobile.data)
	return <main className={styles.main}></main>
}
