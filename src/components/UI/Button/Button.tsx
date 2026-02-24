import { type NextPage } from 'next'

interface IProps {
	message: string
	type?: 'submit' | 'reset' | 'button'
	className?: string
	onClick?: () => void
}

export const Button: NextPage<IProps> = ({
	message,
	type = 'button',
	className,
	onClick,
}) => {
	return (
		<button type={type} className={className} onClick={onClick}>
			{message}
		</button>
	)
}
