import { type NextPage } from 'next'

interface IProps {
	children?: React.ReactNode
	type?: 'submit' | 'reset' | 'button'
	className?: string
	onClick?: () => void
	message?: string
	disabled?: boolean
}

export const Button: NextPage<IProps> = ({
	children,
	type = 'button',
	className,
	onClick,
	message,
	disabled,
}) => {
	return (
		<button
			type={type}
			className={className}
			onClick={onClick}
			disabled={disabled}
		>
			{children}
			{message}
		</button>
	)
}
