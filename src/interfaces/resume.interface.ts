export interface IResumeResponse {
	count: number
	next: string
	previous: string
	results: IResults[]
}

export interface IResults {
	id: number
	job_title: string
	salary: number
	total_exp: string
	location: string
	updated_at: string
	status: string
	note: string
	invitations_count: number
	views_count: number
}
